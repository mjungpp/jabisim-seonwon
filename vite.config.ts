import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import {
  SEO_ROUTES,
  SITE_URL,
  OG_IMAGE_URL,
  ORGANIZATION_JSON_LD,
  type SeoRouteMeta,
} from './seoRoutes'

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function getCanonicalUrl(routePath: string): string {
  const cleanPath = routePath.replace(/^\/+|\/+$/g, '')
  return cleanPath ? `${SITE_URL}/${cleanPath}/` : `${SITE_URL}/`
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
      () => `<meta data-rh="true" name="description" content="${description}" />`
    )
    .replace(
      /<meta\s+[^>]*property="og:title"[^>]*>/i,
      () => `<meta data-rh="true" property="og:title" content="${title}" />`
    )
    .replace(
      /<meta\s+[^>]*property="og:description"[^>]*>/i,
      () => `<meta data-rh="true" property="og:description" content="${description}" />`
    )
    .replace(
      /<meta\s+[^>]*property="og:url"[^>]*>/i,
      () => `<meta data-rh="true" property="og:url" content="${canonical}" />`
    )
    .replace(
      /<meta\s+[^>]*property="og:image"[^>]*>/i,
      () => `<meta data-rh="true" property="og:image" content="${ogImage}" />`
    )
    .replace(
      /<meta\s+[^>]*name="twitter:title"[^>]*>/i,
      () => `<meta data-rh="true" name="twitter:title" content="${title}" />`
    )
    .replace(
      /<meta\s+[^>]*name="twitter:description"[^>]*>/i,
      () => `<meta data-rh="true" name="twitter:description" content="${description}" />`
    )
    .replace(
      /<meta\s+[^>]*name="twitter:image"[^>]*>/i,
      () => `<meta data-rh="true" name="twitter:image" content="${ogImage}" />`
    )
    .replace(
      /<link\s+[^>]*rel="canonical"[^>]*>/i,
      () => `<link data-rh="true" rel="canonical" href="${canonical}" />`
    )

  if (!html.includes('application/ld+json')) {
    const jsonLdTag = `    <script data-rh="true" type="application/ld+json">${JSON.stringify(ORGANIZATION_JSON_LD)}</script>\n  </head>`
    html = html.replace(/<\/head>/i, () => jsonLdTag)
  }

  return html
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

  return {
    name: 'static-seo-pages',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir || 'dist'
    },
    closeBundle() {
      const resolvedOutDir = path.resolve(process.cwd(), outDir)
      const indexPath = path.join(resolvedOutDir, 'index.html')
      if (!fs.existsSync(indexPath)) return

      const baseHtml = fs.readFileSync(indexPath, 'utf-8')
      let rootHtml = baseHtml

      for (const route of SEO_ROUTES) {
        const routeHtml = applyRouteSeoMeta(baseHtml, route)
        const cleanPath = route.path.replace(/^\/+|\/+$/g, '')

        if (!cleanPath) {
          rootHtml = routeHtml
          fs.writeFileSync(indexPath, routeHtml, 'utf-8')
        } else {
          const routeDir = path.join(resolvedOutDir, cleanPath)
          fs.mkdirSync(routeDir, { recursive: true })
          fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml, 'utf-8')
        }
      }

      // GitHub Pages fallback for unknown paths or legacy URLs
      fs.writeFileSync(path.join(resolvedOutDir, '404.html'), rootHtml, 'utf-8')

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
