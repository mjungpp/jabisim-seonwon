import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { build, defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import subsetFont from 'subset-font'
import {
  SEO_ROUTES,
  SITE_URL,
  OG_IMAGE_URL,
  ORGANIZATION_JSON_LD,
  getCanonicalUrl,
  type SeoRouteMeta,
} from './seoRoutes'

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function applyRouteSeoMeta(templateHtml: string, route: SeoRouteMeta): string {
  const canonicalUrl = getCanonicalUrl(route.path)
  const title = escapeHtml(route.title)
  const description = escapeHtml(route.description)
  const canonical = escapeHtml(canonicalUrl)
  const ogImage = escapeHtml(OG_IMAGE_URL)

  let html = templateHtml
    .replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${title}</title>`)
    .replace(
      /<meta\s+[^>]*name="description"[^>]*>/i,
      () => `<meta name="description" content="${description}" />`
    )
    .replace(
      /<meta\s+[^>]*property="og:title"[^>]*>/i,
      () => `<meta property="og:title" content="${title}" />`
    )
    .replace(
      /<meta\s+[^>]*property="og:description"[^>]*>/i,
      () => `<meta property="og:description" content="${description}" />`
    )
    .replace(
      /<meta\s+[^>]*property="og:url"[^>]*>/i,
      () => `<meta property="og:url" content="${canonical}" />`
    )
    .replace(
      /<meta\s+[^>]*property="og:image"[^>]*>/i,
      () => `<meta property="og:image" content="${ogImage}" />`
    )
    .replace(
      /<meta\s+[^>]*name="twitter:title"[^>]*>/i,
      () => `<meta name="twitter:title" content="${title}" />`
    )
    .replace(
      /<meta\s+[^>]*name="twitter:description"[^>]*>/i,
      () => `<meta name="twitter:description" content="${description}" />`
    )
    .replace(
      /<meta\s+[^>]*name="twitter:image"[^>]*>/i,
      () => `<meta name="twitter:image" content="${ogImage}" />`
    )
    .replace(
      /<link\s+[^>]*rel="canonical"[^>]*>/i,
      () => `<link rel="canonical" href="${canonical}" />`
    )

  if (!html.includes('application/ld+json')) {
    const jsonLdTag = `    <script type="application/ld+json">${JSON.stringify(ORGANIZATION_JSON_LD)}</script>\n  </head>`
    html = html.replace(/<\/head>/i, () => jsonLdTag)
  }

  return html
}

const EMPTY_ROOT = '<div id="root"></div>'

// 앱을 Node에서 실행할 수 있게 한 번 더 빌드해서, 페이지 본문을 HTML 문자열로 만드는 함수를 가져온다
async function loadRenderer(base: string) {
  const tempDir = path.resolve(process.cwd(), 'node_modules/.prerender')
  await build({
    configFile: false,
    base,
    logLevel: 'warn',
    plugins: [react()],
    ssr: { noExternal: true },
    build: {
      ssr: 'entry-server.tsx',
      outDir: tempDir,
      emptyOutDir: true,
      copyPublicDir: false,
      rollupOptions: { output: { entryFileNames: 'entry-server.mjs' } },
    },
  })
  const entryUrl = pathToFileURL(path.join(tempDir, 'entry-server.mjs')).href
  const { render } = (await import(`${entryUrl}?t=${Date.now()}`)) as {
    render: (url: string) => string
  }
  return render
}

function injectBody(html: string, body: string, routePath: string): string {
  if (!html.includes(EMPTY_ROOT)) {
    throw new Error(`index.html에 ${EMPTY_ROOT} 가 없어 본문을 넣을 수 없습니다`)
  }
  if (!body.includes('<h1')) {
    throw new Error(`${routePath} 페이지의 본문이 만들어지지 않았습니다`)
  }
  return html.replace(EMPTY_ROOT, () => `<div id="root">${body}</div>`)
}

function listFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const filePath = path.join(dir, entry.name)
    return entry.isDirectory() ? listFiles(filePath) : [filePath]
  })
}

// 빌드 결과에 쓰인 글자만 남겨 폰트를 줄이고, HTML에서 미리 불러오게 한다
async function subsetFonts(outDir: string, base: string) {
  const files = listFiles(outDir)
  const htmlFiles = files.filter((file) => file.endsWith('.html'))
  const fontFiles = files.filter((file) => file.endsWith('.woff2'))
  const text = [...htmlFiles, ...files.filter((file) => file.endsWith('.js'))]
    .map((file) => fs.readFileSync(file, 'utf-8'))
    .join('')

  const ascii = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i))
  const used = new Set([...ascii, ...text.replace(/[\u0000-\u001f]/g, '')])

  const available = new Set(fs.readFileSync('fonts/characters.txt', 'utf-8'))
  const missing = [...used].filter(
    (char) => /[\p{L}\p{N}]/u.test(char) && !available.has(char)
  )
  if (missing.length > 0) {
    console.warn(`[fonts] 폰트에 없어 기본 글꼴로 보이는 글자: ${missing.join(' ')}`)
  }

  for (const file of fontFiles) {
    const original = fs.readFileSync(file)
    const subset = await subsetFont(original, [...used].join(''), {
      targetFormat: 'woff2',
    })
    fs.writeFileSync(file, subset)
    console.log(
      `[fonts] ${path.basename(file)}: ${Math.round(original.length / 1024)}KB → ${Math.round(subset.length / 1024)}KB`
    )
  }

  const preloads = fontFiles
    .map((file) => {
      const href = base + path.relative(outDir, file).split(path.sep).join('/')
      return `    <link rel="preload" href="${href}" as="font" type="font/woff2" crossorigin />\n`
    })
    .join('')
  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf-8')
    fs.writeFileSync(file, html.replace('</title>\n', () => `</title>\n${preloads}`))
  }
}

function buildSitemapXml(lastmod: string): string {
  const urls = SEO_ROUTES.map((route) => {
    const loc = getCanonicalUrl(route.path)
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${route.changefreq}</changefreq>`,
      `    <priority>${route.priority}</priority>`,
      '  </url>',
    ].join('\n')
  }).join('\n')

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
    '',
  ].join('\n')
}

function staticSeoPagesPlugin(): Plugin {
  let outDir = 'dist'
  let base = '/'

  return {
    name: 'static-seo-pages',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir || 'dist'
      base = config.base
    },
    async closeBundle() {
      const resolvedOutDir = path.resolve(process.cwd(), outDir)
      const indexPath = path.join(resolvedOutDir, 'index.html')
      if (!fs.existsSync(indexPath)) return

      const baseHtml = fs.readFileSync(indexPath, 'utf-8')
      const render = await loadRenderer(base)

      for (const route of SEO_ROUTES) {
        const cleanPath = route.path.replace(/^\/+|\/+$/g, '')
        const routeHtml = injectBody(
          applyRouteSeoMeta(baseHtml, route),
          render(cleanPath ? `${base}${cleanPath}/` : base),
          route.path
        )

        if (!cleanPath) {
          fs.writeFileSync(indexPath, routeHtml, 'utf-8')
        } else {
          const routeDir = path.join(resolvedOutDir, cleanPath)
          fs.mkdirSync(routeDir, { recursive: true })
          fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml, 'utf-8')
        }
      }

      // GitHub Pages fallback for unknown paths. 본문 없이 두면 브라우저에서 홈으로 이동한다
      fs.writeFileSync(
        path.join(resolvedOutDir, '404.html'),
        applyRouteSeoMeta(baseHtml, SEO_ROUTES[0]),
        'utf-8'
      )

      await subsetFonts(resolvedOutDir, base)

      // Fresh sitemap.xml & robots.txt in build output
      const today = new Date().toISOString().slice(0, 10)
      fs.writeFileSync(
        path.join(resolvedOutDir, 'sitemap.xml'),
        buildSitemapXml(today),
        'utf-8'
      )
      fs.writeFileSync(
        path.join(resolvedOutDir, 'robots.txt'),
        `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
        'utf-8'
      )
    },
  }
}

export default defineConfig({
  plugins: [react(), staticSeoPagesPlugin()],
  base: '/',
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
  build: {
    target: 'es2015',
    rollupOptions: {
      output: {
        format: 'es',
        manualChunks: undefined,
      },
    },
  },
})
