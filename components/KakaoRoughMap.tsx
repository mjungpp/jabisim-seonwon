import React, { useEffect, useRef, useState } from 'react'

// 카카오맵 "약도 만들기"로 생성한 자비심선원 약도.
// 로더 스크립트(roughmapLoader.js)는 document.write를 쓰기 때문에 index.html에서 동기로 불러오고,
// 여기서는 컨테이너 크기에 맞춰 Lander를 렌더링만 한다.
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
    const timer = window.setTimeout(() => {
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
