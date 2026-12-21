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
      }
    }
  }
}

const KakaoRoughMap: React.FC<{ className?: string }> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const el = containerRef.current
    const Lander = window.daum?.roughmap?.Lander
    if (!el) return
    if (!Lander) {
      setFailed(true)
      return
    }
    el.innerHTML = ''
    const width = Math.round(el.parentElement?.clientWidth || el.clientWidth || 640)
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
  }, [])

  if (failed) return null

  return (
    <div className={`overflow-hidden rounded-xl border border-main-border bg-main-bgAlt ${className}`}>
      <div
        ref={containerRef}
        id={`daumRoughmapContainer${ROUGHMAP.timestamp}`}
        className="root_daum_roughmap root_daum_roughmap_landing"
      />
    </div>
  )
}

export default KakaoRoughMap
