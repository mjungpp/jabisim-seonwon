import React, { useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import SeoHead from '../components/SeoHead'
import { SEO_DEFAULTS } from '../constants'
import { motion, useReducedMotion } from 'framer-motion'

const KAKAO_URL = 'https://pf.kakao.com/_ZdxnHn/chat'

const Home: React.FC = () => {
  const [heroImageFailed, setHeroImageFailed] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  return (
    <>
      <SeoHead
        title={SEO_DEFAULTS.title}
        description={SEO_DEFAULTS.description}
        keywords={SEO_DEFAULTS.keywords}
      />

      {/* Luminous Warm Ivory Editorial Hero */}
      <section className="relative w-full min-h-[580px] sm:min-h-[620px] md:min-h-[calc(100svh-80px)] md:max-h-[860px] flex flex-col justify-between overflow-hidden bg-main-bg">
        {/* Background photography with soft ivory wash matching original mood */}
        <div className="absolute inset-0 z-0">
          {!heroImageFailed ? (
            <motion.img
              initial={shouldReduceMotion ? false : { scale: 1.05 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
              src={`${import.meta.env.BASE_URL}hero.webp`}
              alt="구름 위 연꽃에 앉아 계신 세 분의 부처님"
              referrerPolicy="no-referrer"
              onError={() => setHeroImageFailed(true)}
              className="w-full h-full object-cover object-center opacity-[0.92]"
            />
          ) : (
            <div
              aria-hidden="true"
              className="w-full h-full bg-gradient-to-br from-main-bg via-main-section to-main-button"
            />
          )}

          {/* Balanced soft ivory mist reaching crisply to the section border without a blank fade gap */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-main-bg/10"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-main-bg/35 via-main-bg/10 to-main-bg/25"
          />
        </div>

        {/* Top spacing anchor */}
        <div className="h-12 md:h-16" aria-hidden="true" />

        {/* Focal Centerpiece */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center py-12">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Top Tagline */}
            <div className="flex items-center justify-center gap-4 mb-7">
              <span
                aria-hidden="true"
                className="w-10 h-px bg-main-pointDeep/55 hidden sm:block"
              />
              <p className="font-serif text-[#6B574B] text-base md:text-xl font-medium tracking-wide break-keep">
                마음법과 연결되는 순간,{' '}
                <span className="text-main-pointDeep font-semibold">
                  미래가 새롭게 열린다
                </span>
              </p>
              <span
                aria-hidden="true"
                className="w-10 h-px bg-main-pointDeep/55 hidden sm:block"
              />
            </div>

            {/* Subtle radial halo behind title for clean legibility without washing out the image */}
            <div className="relative inline-block">
              <div
                aria-hidden="true"
                className="absolute -inset-x-10 -inset-y-5 bg-main-bg/25 blur-2xl rounded-full pointer-events-none"
              />

              <h1
                className="relative font-serif font-bold text-[#54433A] tracking-tight leading-[1.08]"
                style={{ fontSize: 'clamp(3.25rem, 9vw, 7rem)' }}
              >
                자비심선원
                <span className="text-main-pointDeep">.</span>
              </h1>
            </div>

            <p className="mt-5 text-[#7E6642] font-serif text-sm md:text-[17px] tracking-[0.34em] pl-[0.34em] font-medium drop-shadow-[0_1px_6px_rgba(251,248,243,0.95)]">
              大人市父 仁王天
            </p>
          </motion.div>
        </div>

        {/* Distinct Warm Ivory Action Cards at Hero Base */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-5xl mx-auto px-6 md:px-10 pb-8 md:pb-10"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 md:gap-4">
            <Link
              to="/about"
              className="group flex items-center justify-between px-6 py-5 rounded-xl bg-main-bg/90 backdrop-blur-md border border-main-border hover:border-main-point hover:bg-main-bg shadow-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep transition-all duration-150"
            >
              <div>
                <span className="block text-[11px] font-medium tracking-[0.2em] text-main-pointDeep mb-1 tabular-nums">
                  01
                </span>
                <span className="font-serif text-[16px] md:text-[17px] font-semibold text-main-text whitespace-nowrap">
                  자비심선원 소개
                </span>
              </div>
              <ArrowRight
                size={18}
                aria-hidden="true"
                className="text-main-pointDeep transition-transform duration-150 group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/program"
              className="group flex items-center justify-between px-6 py-5 rounded-xl bg-main-bg/90 backdrop-blur-md border border-main-border hover:border-main-point hover:bg-main-bg shadow-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep transition-all duration-150"
            >
              <div>
                <span className="block text-[11px] font-medium tracking-[0.2em] text-main-pointDeep mb-1 tabular-nums">
                  02
                </span>
                <span className="font-serif text-[16px] md:text-[17px] font-semibold text-main-text whitespace-nowrap">
                  법회 안내
                </span>
              </div>
              <ArrowRight
                size={18}
                aria-hidden="true"
                className="text-main-pointDeep transition-transform duration-150 group-hover:translate-x-1"
              />
            </Link>

            <a
              href={KAKAO_URL}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between px-6 py-5 rounded-xl bg-main-button/95 backdrop-blur-md border border-main-point/60 hover:bg-main-buttonHover hover:border-main-pointDeep shadow-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep transition-all duration-150"
            >
              <div>
                <span className="block text-[11px] font-medium tracking-[0.2em] text-main-pointDeep mb-1 tabular-nums">
                  03
                </span>
                <span className="font-serif text-[16px] md:text-[17px] font-semibold text-main-text whitespace-nowrap">
                  카카오톡 문의하기
                </span>
              </div>
              <ArrowUpRight
                size={18}
                aria-hidden="true"
                className="text-main-text/75 group-hover:text-main-text transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </motion.div>
      </section>

      {/* First-Time Visitor Welcome Band */}
      <section className="w-full bg-main-bg border-t border-main-border">
        <div className="max-w-5xl mx-auto px-6 md:px-10 py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-end">
            <div className="md:col-span-8">
              <p className="text-xs font-medium tracking-[0.18em] text-main-pointDeep mb-3">
                함께하는 첫걸음
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-[2.1rem] font-semibold text-[#54433A] tracking-tight leading-[1.3] break-keep">
                처음 오시는 분들을 환영합니다.
              </h2>
              <div className="mt-5 space-y-2 text-[15px] md:text-base text-main-textLight leading-[1.75] break-keep max-w-2xl">
                <p>
                  마음법을 처음 접하시는 분도, 혼자 방문하시는 분도 편안하게 함께하실 수 있습니다.
                </p>
                <p>
                  법회 참여 방법부터 방문에 필요한 사항까지 친절하게 안내해 드립니다.
                </p>
              </div>
            </div>

            <div className="md:col-span-4 flex md:justify-end">
              <Link
                to="/first-visit"
                className="group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-lg bg-main-button hover:bg-main-buttonHover border border-main-point/50 hover:border-main-pointDeep text-main-text text-[15px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep focus-visible:ring-offset-2 focus-visible:ring-offset-main-bg whitespace-nowrap shrink-0"
              >
                <span>처음 오시는 분 안내</span>
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="text-main-pointDeep transition-transform duration-150 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
