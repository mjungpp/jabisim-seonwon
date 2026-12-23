import React, { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion, PanInfo } from 'framer-motion'
import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react'

interface TourHotspot {
  id: string
  label: string
  description: string
  x: number
  y: number
}

interface TourStep {
  step: string
  shortLabel: string
  title: string
  description: string
  image: string
  alt: string
  hotspots: TourHotspot[]
}

const TOUR_STEPS: TourStep[] = [
  {
    step: 'STEP 01',
    shortLabel: '도착 · 1층 안내',
    title: '선원에 도착했어요',
    description:
      '처음 오셨다면 입구 스탭에게 말씀해 주세요. 1층 안내 테이블에서 첫 방문 안내를 받으실 수 있습니다.',
    image: 'tour/exterior.webp',
    alt: '자비심선원 건물 외관과 1층 안내 테이블, 2층으로 올라가는 계단 미니어처 일러스트',
    hotspots: [
      {
        id: 'desk',
        label: '1층 안내 테이블',
        description:
          '처음 오시는 분은 이곳에서 스탭에게 말씀해 주세요. 입실 방법과 정성금 봉투 등 방문 안내를 도와드립니다.',
        x: 56,
        y: 70,
      },
      {
        id: 'stairs',
        label: '2층 법당 계단',
        description:
          '1층에서 안내를 받으신 뒤 왼쪽 계단을 올라 2층 법당 입구로 이동합니다.',
        x: 22,
        y: 62,
      },
    ],
  },
  {
    step: 'STEP 02',
    shortLabel: '입실 · 2층 현관',
    title: '법당에 들어가요',
    description:
      '계단을 올라 2층으로 이동합니다. 스탭의 안내에 따라 신발을 정리하고 법당에 들어갑니다.',
    image: 'tour/entrance.webp',
    alt: '자비심선원 2층 입구 신발장과 안내 스탭, 화장실 위치 미니어처 일러스트',
    hotspots: [
      {
        id: 'shoes',
        label: '신발장',
        description:
          '입구 양쪽 신발장에 신발을 정리해 주세요. 법당 안에서는 맨발이 불가하니 양말을 착용해 주세요.',
        x: 34,
        y: 67,
      },
      {
        id: 'staff',
        label: '입실 안내 스탭',
        description:
          '입구 스탭이 입실과 법회 참여를 도와드립니다. 처음이라 망설여지는 부분이 있다면 편하게 말씀해 주세요.',
        x: 45,
        y: 55,
      },
      {
        id: 'restroom-entrance',
        label: '화장실',
        description:
          '2층 입구 왼쪽 복도에 남녀 화장실이 있습니다. 법회 시작 전에 미리 다녀오시면 좋습니다.',
        x: 15,
        y: 34,
      },
    ],
  },
  {
    step: 'STEP 03',
    shortLabel: '법회 · 법당 내부',
    title: '법회에 함께해요',
    description:
      '편한 자리에 앉아 법문을 들으시면 됩니다. 필기하셔도 괜찮습니다.',
    image: 'tour/main-hall.webp',
    alt: '자비심선원 법당 내부 좌석과 정성금함, 법상 미니어처 일러스트',
    hotspots: [
      {
        id: 'donation-box',
        label: '정성금함',
        description:
          '법당 앞쪽 좌우에 정성금함이 놓여 있습니다. 준비하신 정성금을 정성껏 올려 주세요.',
        x: 37,
        y: 35,
      },
      {
        id: 'seating',
        label: '법회 좌석',
        description:
          '편한 자리에 앉아 법회가 시작될 때까지 정근을 함께합니다. 필기하실 분은 개인 노트와 필기구를 준비해 주세요.',
        x: 34,
        y: 60,
      },
      {
        id: 'restroom-hall',
        label: '화장실',
        description:
          '법당 뒤편 출입구 옆으로 남녀 화장실이 바로 연결되어 있습니다.',
        x: 67,
        y: 84,
      },
    ],
  },
]

const SWIPE_OFFSET_THRESHOLD = 55
const SWIPE_VELOCITY_THRESHOLD = 450

const TempleTour: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null)
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({})
  const shouldReduceMotion = useReducedMotion()

  const totalSteps = TOUR_STEPS.length
  const currentStep = TOUR_STEPS[currentIndex]
  const activeHotspot =
    currentStep.hotspots.find((h) => h.id === activeHotspotId) ?? null

  const goToStep = (nextIndex: number) => {
    if (nextIndex < 0 || nextIndex >= totalSteps || nextIndex === currentIndex) {
      return
    }
    setDirection(nextIndex > currentIndex ? 1 : -1)
    setCurrentIndex(nextIndex)
    setActiveHotspotId(null)
  }

  const goPrev = () => {
    if (currentIndex > 0) goToStep(currentIndex - 1)
  }

  const goNext = () => {
    if (currentIndex < totalSteps - 1) goToStep(currentIndex + 1)
  }

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    const { offset, velocity } = info
    if (
      offset.x < -SWIPE_OFFSET_THRESHOLD ||
      velocity.x < -SWIPE_VELOCITY_THRESHOLD
    ) {
      goNext()
    } else if (
      offset.x > SWIPE_OFFSET_THRESHOLD ||
      velocity.x > SWIPE_VELOCITY_THRESHOLD
    ) {
      goPrev()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      goNext()
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goPrev()
    } else if (e.key === 'Escape' && activeHotspotId) {
      setActiveHotspotId(null)
    }
  }

  const slideVariants = {
    enter: (dir: number) => ({
      x: shouldReduceMotion ? 0 : dir >= 0 ? 48 : -48,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: shouldReduceMotion ? 0 : dir >= 0 ? -48 : 48,
      opacity: 0,
    }),
  }

  return (
    <section
      aria-labelledby="temple-tour-heading"
      className="w-full bg-main-bg border-t border-main-border"
    >
      <div className="max-w-5xl mx-auto px-6 md:px-10 py-14 md:py-20">
        {/* Section Heading & Step Selector */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8 md:mb-10">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] text-main-pointDeep mb-2.5">
              방문 미리보기
            </p>
            <h2
              id="temple-tour-heading"
              className="font-serif text-2xl md:text-[1.9rem] font-semibold text-main-text tracking-tight leading-snug"
            >
              미리 둘러보는 자비심선원
            </h2>
            <p className="mt-2 text-[15px] md:text-[16px] text-main-textLight leading-relaxed">
              처음 오시는 길, 미리 함께 걸어볼까요?
            </p>
          </div>

          {/* Step Tabs */}
          <div
            role="tablist"
            aria-label="선원 둘러보기 단계"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-main-section border border-main-border self-start md:self-auto"
          >
            {TOUR_STEPS.map((step, idx) => {
              const isSelected = idx === currentIndex
              return (
                <button
                  key={step.step}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => goToStep(idx)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-md text-xs sm:text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep ${
                    isSelected
                      ? 'bg-main-bg text-main-text font-semibold shadow-sm'
                      : 'text-main-textLight hover:text-main-text'
                  }`}
                >
                  <span className="tabular-nums text-main-pointDeep mr-1.5">
                    0{idx + 1}
                  </span>
                  <span>{step.shortLabel.split(' · ')[0]}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Interactive Swipeable Stage */}
        <div
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-roledescription="carousel"
          aria-label="자비심선원 방문 순서 안내"
          className="rounded-2xl bg-main-bgAlt/60 border border-main-border overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep focus-visible:ring-offset-2 focus-visible:ring-offset-main-bg"
        >
          {/* Visual Viewport */}
          <div className="relative w-full aspect-[16/9] bg-[#F7E5DA] overflow-hidden select-none ring-1 ring-inset ring-black/5">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentStep.step}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  duration: shouldReduceMotion ? 0.15 : 0.35,
                  ease: [0.16, 1, 0.3, 1],
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={handleDragEnd}
                className="relative w-full h-full cursor-grab active:cursor-grabbing touch-pan-y"
                onClick={() => {
                  if (activeHotspotId) setActiveHotspotId(null)
                }}
              >
                {!failedImages[currentStep.image] ? (
                  <img
                    src={`${import.meta.env.BASE_URL}${currentStep.image}`}
                    alt={currentStep.alt}
                    draggable={false}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [currentStep.image]: true,
                      }))
                    }
                    className="w-full h-full object-cover object-center pointer-events-none"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-main-bg via-main-section to-main-button px-6 text-center">
                    <span className="font-serif text-xs tracking-[0.2em] text-main-pointDeep mb-2">
                      {currentStep.step}
                    </span>
                    <p className="font-serif text-xl font-semibold text-main-text">
                      {currentStep.title}
                    </p>
                  </div>
                )}

                {/* Interactive Space Hotspots */}
                {currentStep.hotspots.map((spot, spotIndex) => {
                  const isActive = activeHotspotId === spot.id
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={(e) => {
                        e.stopPropagation()
                        setActiveHotspotId((prev) =>
                          prev === spot.id ? null : spot.id
                        )
                      }}
                      aria-expanded={isActive}
                      aria-label={`${spot.label} 안내 보기`}
                      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 z-10 p-2 focus-visible:outline-none"
                    >
                      <span
                        className={`flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full text-xs font-semibold tabular-nums ring-2 ring-[#FBF8F3]/95 shadow-md transition-all duration-150 group-focus-visible:ring-4 group-focus-visible:ring-main-pointDeep ${
                          isActive
                            ? 'bg-[#A89068] text-[#FBF8F3] scale-110'
                            : 'bg-[#54433A]/90 text-[#FBF8F3] group-hover:bg-[#A89068] group-hover:scale-105'
                        }`}
                      >
                        {spotIndex + 1}
                      </span>
                      <span
                        className={`pointer-events-none hidden sm:block absolute left-1/2 -translate-x-1/2 top-full mt-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap shadow-sm border transition-opacity duration-150 ${
                          isActive
                            ? 'opacity-100 bg-[#54433A] text-[#FBF8F3] border-[#54433A]'
                            : 'opacity-0 group-hover:opacity-100 bg-main-bg/95 text-main-text border-main-border'
                        }`}
                      >
                        {spot.label}
                      </span>
                    </button>
                  )
                })}
              </motion.div>
            </AnimatePresence>

            {/* Desktop Left / Right Navigation Arrows */}
            <button
              type="button"
              onClick={goPrev}
              disabled={currentIndex === 0}
              aria-label="이전 공간 보기"
              className="hidden sm:inline-flex items-center justify-center absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-main-bg/90 backdrop-blur-sm border border-main-border text-main-text shadow-warm hover:bg-main-bg hover:border-main-point disabled:opacity-35 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep transition-all duration-150"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={goNext}
              disabled={currentIndex === totalSteps - 1}
              aria-label="다음 공간 보기"
              className="hidden sm:inline-flex items-center justify-center absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-main-bg/90 backdrop-blur-sm border border-main-border text-main-text shadow-warm hover:bg-main-bg hover:border-main-point disabled:opacity-35 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep transition-all duration-150"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>

          {/* Interactive Hotspot Legend & Callout Strip */}
          <div className="border-t border-main-border bg-main-section/60 px-5 sm:px-7 py-3.5">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-main-textLight shrink-0">
                  <MapPin
                    size={13}
                    aria-hidden="true"
                    className="text-main-pointDeep"
                  />
                  <span>공간 포인트</span>
                </span>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                  {currentStep.hotspots.map((spot, idx) => {
                    const isActive = activeHotspotId === spot.id
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() =>
                          setActiveHotspotId((prev) =>
                            prev === spot.id ? null : spot.id
                          )
                        }
                        aria-pressed={isActive}
                        className={`inline-flex items-center gap-1.5 min-h-[32px] text-[13px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep rounded-sm ${
                          isActive
                            ? 'text-main-pointDeep font-semibold underline decoration-main-pointDeep underline-offset-4'
                            : 'text-main-text hover:text-main-pointDeep'
                        }`}
                      >
                        <span
                          className={`inline-flex items-center justify-center w-4 h-4 rounded-full text-[10px] font-semibold tabular-nums transition-colors duration-150 ${
                            isActive
                              ? 'bg-main-pointDeep text-[#FBF8F3]'
                              : 'bg-[#54433A] text-[#FBF8F3]'
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <span>{spot.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
              {!activeHotspot && (
                <span className="text-[12px] text-main-textLight/80 hidden sm:inline">
                  번호를 누르면 설명이 열립니다
                </span>
              )}
            </div>

            <AnimatePresence initial={false}>
              {activeHotspot && (
                <motion.div
                  key={activeHotspot.id}
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }
                  }
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-3 pt-3 border-t border-main-border/80 flex items-start justify-between gap-4"
                >
                  <div className="text-[14px] leading-relaxed text-main-textLight">
                    <span className="font-semibold text-main-text mr-2">
                      {activeHotspot.label}
                    </span>
                    <span>{activeHotspot.description}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveHotspotId(null)}
                    aria-label="공간 안내 닫기"
                    className="inline-flex items-center justify-center w-7 h-7 rounded-md text-main-textLight hover:text-main-text hover:bg-main-bg shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep transition-colors duration-150"
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Hairline Step Progress Bar */}
          <div
            aria-hidden="true"
            className="grid grid-cols-3 gap-px bg-main-border/70 border-t border-main-border"
          >
            {TOUR_STEPS.map((step, idx) => (
              <div
                key={step.step}
                className={`h-[2px] transition-colors duration-200 ${
                  idx <= currentIndex ? 'bg-main-pointDeep' : 'bg-transparent'
                }`}
              />
            ))}
          </div>

          {/* Caption & Step Footer */}
          <div className="bg-main-bg px-5 sm:px-7 py-6 sm:py-7">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
              <div className="min-h-[84px] flex-1">
                <p className="font-serif text-xs font-medium tracking-[0.22em] text-main-pointDeep tabular-nums mb-2">
                  {currentStep.step}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-main-text tracking-tight mb-2">
                  {currentStep.title}
                </h3>
                <p className="text-[15px] text-main-textLight leading-[1.75] max-w-2xl">
                  {currentStep.description}
                </p>
              </div>

              {/* Counter + Mobile/Desktop Controls */}
              <div className="flex items-center justify-between sm:justify-end gap-4 pt-4 sm:pt-0 border-t sm:border-t-0 border-main-border shrink-0">
                <span className="font-serif text-sm font-medium text-main-textLight tabular-nums">
                  <strong className="text-main-text font-semibold">
                    {currentIndex + 1}
                  </strong>{' '}
                  / {totalSteps}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    disabled={currentIndex === 0}
                    aria-label="이전 단계"
                    className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-3 rounded-lg bg-main-section border border-main-border text-main-text hover:border-main-point disabled:opacity-35 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep transition-colors duration-150"
                  >
                    <ChevronLeft size={18} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    disabled={currentIndex === totalSteps - 1}
                    aria-label="다음 단계"
                    className="inline-flex items-center justify-center gap-1 min-h-[44px] px-4 rounded-lg bg-main-button hover:bg-main-buttonHover border border-main-point/50 text-main-text text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep transition-colors duration-150 whitespace-nowrap"
                  >
                    <span>
                      {currentIndex === totalSteps - 1 ? '마지막 단계' : '다음'}
                    </span>
                    {currentIndex < totalSteps - 1 && (
                      <ChevronRight size={16} aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TempleTour
