import React, { useState } from 'react'
import SeoHead from '../components/SeoHead'
import { CONTACT_INFO } from '../constants'
import { motion, useReducedMotion } from 'framer-motion'
import { Check, Copy, ExternalLink } from 'lucide-react'
import KakaoRoughMap from '../components/KakaoRoughMap'

const Location: React.FC = () => {
  const [isCopied, setIsCopied] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.address)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  return (
    <>
      <SeoHead
        title="오시는 길 | 자비심선원"
        description="경기도 오산시 오산로 368번길 25. 오산대역 1번 출구 도보 10분. 주차 가능."
      />

      <article className="bg-main-bg text-main-text font-sans break-keep">
        {/* Editorial Page Header */}
        <header className="max-w-5xl mx-auto px-6 md:px-10 pt-14 md:pt-20 pb-10 md:pb-12 border-b border-main-border">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-xs font-medium tracking-[0.26em] text-main-pointDeep mb-4">
              방문 위치
            </p>
            <h1
              className="font-serif font-semibold text-main-text tracking-tight leading-tight"
              style={{ fontSize: 'clamp(2rem, 4.2vw, 3rem)' }}
            >
              오시는 길
            </h1>
          </motion.div>
        </header>

        {/* Address Specimen Band */}
        <section className="bg-main-section/70 border-b border-main-border">
          <div className="max-w-5xl mx-auto px-6 md:px-10 py-12 md:py-14">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
              <div>
                <p className="text-xs font-medium tracking-[0.2em] text-main-pointDeep mb-2.5">
                  주소
                </p>
                <p className="font-serif text-xl md:text-[1.4rem] font-semibold text-main-text leading-snug">
                  {CONTACT_INFO.address}
                </p>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="mt-4 inline-flex items-center gap-2 min-h-[40px] px-4 py-1.5 rounded-lg border border-main-point/65 bg-main-bg text-sm font-medium text-main-text hover:bg-main-bgAlt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep transition-colors duration-150 whitespace-nowrap"
                >
                  {isCopied ? (
                    <>
                      <Check size={15} aria-hidden="true" className="text-main-pointDeep" />
                      <span>주소가 복사되었습니다</span>
                    </>
                  ) : (
                    <>
                      <Copy size={15} aria-hidden="true" className="text-main-pointDeep" />
                      <span>주소 복사하기</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <a
                  href="https://map.kakao.com/link/search/자비심선원"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-lg bg-main-button text-main-text text-sm font-semibold hover:bg-main-buttonHover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>카카오맵 바로가기</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
                <a
                  href="https://map.naver.com/p/search/자비심선원"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-lg border border-main-point/65 bg-main-bg text-main-text text-sm font-medium hover:bg-main-bgAlt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>네이버 지도 바로가기</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Rough map (Kakao) */}
        <section className="max-w-5xl mx-auto px-6 md:px-10 pt-10 md:pt-14">
          <KakaoRoughMap className="shadow-warm" />
        </section>

        {/* Transport Directory */}
        <section className="max-w-5xl mx-auto px-6 md:px-10 py-14 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-14">
            {/* Subway */}
            <div className="pt-7 border-t border-main-border">
              <span className="block font-serif text-xs text-main-pointDeep tracking-[0.18em] tabular-nums mb-2.5">
                01
              </span>
              <h2 className="font-serif text-xl font-semibold text-main-text mb-4">
                지하철 이용 시
              </h2>
              <p className="text-[16px] text-main-text leading-[1.85]">
                <span className="font-semibold">1호선 오산대역</span> 1번 출구
                <br />
                <span className="text-main-textLight text-[15px] tabular-nums">
                  직진 1km · 도보 약 10분
                </span>
              </p>
            </div>

            {/* Bus */}
            <div className="pt-7 border-t border-main-border">
              <span className="block font-serif text-xs text-main-pointDeep tracking-[0.18em] tabular-nums mb-2.5">
                02
              </span>
              <h2 className="font-serif text-xl font-semibold text-main-text mb-4">
                버스 이용 시
              </h2>
              <p className="text-[16px] text-main-text leading-[1.85]">
                수청근린공원·현충탑 정류장 하차
                <br />
                <span className="text-main-textLight text-[15px] tabular-nums">
                  8 · 32 · 201 · H19
                </span>
              </p>
            </div>

            {/* KTX / SRT */}
            <div className="pt-7 border-t border-main-border">
              <span className="block font-serif text-xs text-main-pointDeep tracking-[0.18em] tabular-nums mb-2.5">
                03
              </span>
              <h2 className="font-serif text-xl font-semibold text-main-text mb-4">
                KTX / SRT 이용 시
              </h2>
              <dl className="space-y-2.5 text-[15.5px] text-main-textLight leading-[1.7]">
                <div className="flex gap-4">
                  <dt className="font-semibold text-main-text w-10 shrink-0">
                    KTX
                  </dt>
                  <dd>수원역 하차 → 1호선 환승 → 오산대역</dd>
                </div>
                <div className="flex gap-4">
                  <dt className="font-semibold text-main-text w-10 shrink-0">
                    SRT
                  </dt>
                  <dd>평택지제역 하차 → 1호선 환승 → 오산대역</dd>
                </div>
              </dl>
            </div>

            {/* Car & Parking */}
            <div className="pt-7 border-t border-main-border">
              <span className="block font-serif text-xs text-main-pointDeep tracking-[0.18em] tabular-nums mb-2.5">
                04
              </span>
              <h2 className="font-serif text-xl font-semibold text-main-text mb-4">
                자가용 · 주차
              </h2>
              <p className="text-[16px] text-main-text leading-[1.85]">
                네비게이션{' '}
                <strong className="font-semibold">“자비심선원”</strong> 검색
                <br />
                <span className="text-main-textLight text-[15px]">
                  인근 공영주차장 무료 (도보 1분)
                </span>
              </p>
            </div>
          </div>
        </section>
      </article>
    </>
  )
}

export default Location
