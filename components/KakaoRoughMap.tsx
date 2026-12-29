import React, { useEffect, useRef, useState } from 'react'

// 카카오맵 "약도 만들기"로 생성한 자비심선원 약도.
// 스크립트는 이 컴포넌트가 화면에 나올 때만 불러오고, 컨테이너 크기에 맞춰 Lander를 렌더링한다.
const ROUGHMAP = {
  timestamp: '1797861934915',
  key: '74p2jfzwro4',
}

declare global {
  interface Window {
    daum?: {
      roughmap?: {
        Lander?: new (options: Record<string, string>) => { render: () => void }
        onDataLoad?: ((data: string) => void) & { __wrappedSafe?: boolean }
        instances?: Record<string, { root?: HTMLElement | null }>
      }
    }
  }
}

const LOADER_URL =
  'https://t1.kakaocdn.net/kakaomapweb/roughmap/loader/prod/roughmapLoader.js'

// crossorigin 속성을 붙이면 CORS로 차단되어 약도가 사라지므로 추가하지 말 것
const loadScript = (src: string) =>
  new Promise<void>((resolve, reject) => {
    const script = document.createElement('script')
    script.charset = 'UTF-8'
    script.src = src
    script.onload = () => resolve()
    script.onerror = () => reject(new Error(`Failed to load ${src}`))
    document.head.appendChild(script)
  })

let landerPromise: Promise<void> | null = null

// 카카오 로더는 본체 스크립트(roughmapLander.js) 태그를 document.write로 넣는데,
// 페이지가 열린 뒤에는 document.write가 동작하지 않는다.
// 로더가 실행되는 동안만 그 내용을 가로채 본체 주소를 알아낸 뒤 직접 불러온다.
const loadLander = () => {
  if (window.daum?.roughmap?.Lander) return Promise.resolve()

  landerPromise ??= (async () => {
    let written = ''
    const originalWrite = document.write
    document.write = (...html: string[]) => {
      written += html.join('')
    }
    try {
      await loadScript(LOADER_URL)
    } finally {
      document.write = originalWrite
    }
    const src = written.match(/src="([^"]+)"/)?.[1]
    if (!src) throw new Error('Kakao roughmap lander URL not found')
    await loadScript(src)
  })().catch((error) => {
    landerPromise = null // 다음에 들어왔을 때 다시 시도
    throw error
  })

  return landerPromise
}

const ensureSafeOnDataLoad = () => {
  const roughmap = window.daum?.roughmap
  const original = roughmap?.onDataLoad
  if (!roughmap || !original || original.__wrappedSafe) return

  const safeHandler = ((data: string) => {
    const container = document.getElementById(
      `daumRoughmapContainer${ROUGHMAP.timestamp}`
    )
    if (!container || !document.body.contains(container)) {
      return
    }
    // Prevent duplicate maps if an earlier JSONP callback already rendered
    container.innerHTML = ''
    try {
      original(data)
    } catch {
      // Ignore third-party cleanup race errors (e.g. already-removed JSONP script node)
    }
  }) as ((data: string) => void) & { __wrappedSafe?: boolean }

  safeHandler.__wrappedSafe = true
  roughmap.onDataLoad = safeHandler
}

const KakaoRoughMap: React.FC<{ className?: string }> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false

    // Defer by a macrotask so React StrictMode's mount -> unmount -> remount
    // cancels the first pass and never initializes two Kakao roughmap instances.
    const timer = window.setTimeout(async () => {
      if (cancelled) return

      try {
        await loadLander()
      } catch {
        if (!cancelled) setFailed(true)
        return
      }
      if (cancelled) return

      const el = containerRef.current
      const Lander = window.daum?.roughmap?.Lander
      if (!el || !document.body.contains(el)) return
      if (!Lander) {
        setFailed(true)
        return
      }

      ensureSafeOnDataLoad()
      el.innerHTML = ''

      const width = Math.round(
        el.parentElement?.clientWidth || el.clientWidth || 640
      )
      const height = Math.round(Math.min(420, Math.max(260, width * 0.5)))

      try {
        new Lander({
          timestamp: ROUGHMAP.timestamp,
          key: ROUGHMAP.key,
          mapWidth: String(width),
          mapHeight: String(height),
        }).render()
      } catch {
        setFailed(true)
      }
    }, 0)

    return () => {
      cancelled = true
      window.clearTimeout(timer)
      if (containerRef.current) {
        containerRef.current.innerHTML = ''
      }
    }
  }, [])

  if (failed) return null

  return (
    <div
      className={`overflow-hidden rounded-xl border border-main-border bg-main-bgAlt ${className}`}
    >
      <div
        ref={containerRef}
        id={`daumRoughmapContainer${ROUGHMAP.timestamp}`}
        className="root_daum_roughmap root_daum_roughmap_landing"
      />
    </div>
  )
}

export default KakaoRoughMap
