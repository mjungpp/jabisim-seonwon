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
      <section className="relative w-full min-h-[calc(100vh-80px)] md:min-h-[680px] flex flex-col justify-between overflow-hidden bg-main-bg">
        {/* Background photography with soft ivory wash matching original mood */}
        <div className="absolute inset-0 z-0">
          {!heroImageFailed ? (
            <motion.img
              initial={shouldReduceMotion ? false : { scale: 1.05 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
              src={`${import.meta.env.BASE_URL}hero.jpeg`}
              alt="자비심선원 전경"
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

          {/* Balanced soft ivory mist for calm readability while keeping detail clear */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-main-bg/15"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-main-bg/45 via-main-bg/10 to-main-bg/70"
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

            <p className="mt-5 text-[#8A796B] font-serif text-sm md:text-[17px] tracking-[0.34em] pl-[0.34em] font-medium">
              大人市父 仁王天
            </p>
          </motion.div>
        </div>

        {/* Distinct Warm Ivory Action Cards at Hero Base */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-5xl mx-auto px-6 md:px-10 pb-10 md:pb-12"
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

      {/* Clean Separated Operational Strip */}
      <section className="bg-main-bg border-t border-main-border">
        <div className="max-w-5xl mx-auto px-6 md:px-10 py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm text-main-textLight">
          <p className="tabular-nums">
            <span className="text-main-text font-medium mr-2">정기 법회</span>
            매주 수요일 오후 7:30 / 일요일 오전 10:00
          </p>
          <Link
            to="/first-visit"
            className="inline-flex items-center gap-1.5 font-medium text-main-text hover:text-main-pointDeep transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>처음 오시는 분 안내</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}

export default Home
