import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useEntranceMotion } from '../hooks/useEntranceMotion'
import { ArrowUpRight, ExternalLink } from 'lucide-react'

type DharmaCategory = 'all' | 'study' | 'purify'

interface DharmaType {
  index: string
  title: string
  category: Exclude<DharmaCategory, 'all'>
  categoryLabel: string
  lead: string
  description: string
  time: string
  timeNote?: string
  eligibilityNote?: string
}

const DHARMA_TYPES: DharmaType[] = [
  {
    index: '01',
    title: '수요일 대법회',
    category: 'study',
    categoryLabel: '공부 법회',
    lead: '심진 선생님 주관',
    description:
      '심진 선생님께서 주관하시는 공부 법회입니다. 현실에서 마음을 잘 써서 더 편안하고 행복하게 사는 방법을 공부합니다. 평일 저녁에 진행됩니다.',
    time: '매주 수요일 오후 7:30',
  },
  {
    index: '02',
    title: '일요일 대법회',
    category: 'study',
    categoryLabel: '공부 법회',
    lead: '심진 선생님 주관',
    description:
      '심진 선생님께서 주관하시는 공부 법회입니다. 현실에서 마음을 잘 써서 더 편안하고 행복하게 사는 방법을 공부합니다. 주말 오전에 진행됩니다.',
    time: '매주 일요일 오전 10:00',
  },
  {
    index: '03',
    title: '초하루 대법회',
    category: 'purify',
    categoryLabel: '정화 법회',
    lead: '좌명 대선사님 주관',
    description:
      '좌명 대선사님께서 주관하시는 정화 축원 법회입니다. 새로운 달을 맞이하며 마음과 기운을 정리하고, 한 달의 평안과 좋은 흐름을 발원하는 시간입니다.',
    time: '일요일 오전 10:00',
    timeNote: '월간 일정표 기준',
    eligibilityNote: '공부 대법회 2회 참석 후 신청 가능',
  },
  {
    index: '04',
    title: '지장재일 대법회',
    category: 'purify',
    categoryLabel: '정화 법회',
    lead: '좌명 대선사님 주관',
    description:
      '좌명 대선사님께서 주관하시는 정화 축원 법회입니다. 지장보살님께 발원하며, 조상님을 위한 마음을 함께 올리는 뜻깊은 법회입니다.',
    time: '일요일 오전 10:00',
    timeNote: '월간 일정표 기준',
    eligibilityNote: '공부 대법회 2회 참석 후 신청 가능',
  },
]

const FILTERS: { value: DharmaCategory; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'study', label: '공부 법회' },
  { value: 'purify', label: '정화 법회' },
]

const SCHEDULE_URL =
  'https://cafe.naver.com/f-e/cafes/23067114/menus/185?viewType=L'
const KAKAO_URL = 'https://pf.kakao.com/_ZdxnHn/chat'

const Program = () => {
  const [filter, setFilter] = useState<DharmaCategory>('all')
  const canAnimateIn = useEntranceMotion()
  const shouldReduceMotion = useReducedMotion()

  const filteredItems =
    filter === 'all'
      ? DHARMA_TYPES
      : DHARMA_TYPES.filter((item) => item.category === filter)

  return (
    <>
      <article className="bg-main-bg text-main-text font-sans break-keep">
        {/* Header & Interactive Filter Controls */}
        <header className="max-w-5xl mx-auto px-6 md:px-10 pt-14 md:pt-20 pb-10 md:pb-12 border-b border-main-border">
          <motion.div
            initial={canAnimateIn && { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-8"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.26em] text-main-pointDeep mb-4">
                법회 일정
              </p>
              <h1
                className="font-serif font-semibold text-main-text tracking-tight leading-tight mb-4"
                style={{ fontSize: 'clamp(2rem, 4.2vw, 3rem)' }}
              >
                법회 안내
              </h1>
              <p className="text-[16px] md:text-[17px] text-main-textLight leading-relaxed">
                자비심선원에서 진행되는 법회 일정을 안내해드립니다.
              </p>
            </div>

            {/* Interactive Segmented Filter */}
            <div
              role="group"
              aria-label="법회 종류 필터"
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-main-section border border-main-border self-start md:self-auto"
            >
              {FILTERS.map((tab) => {
                const isActive = filter === tab.value
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setFilter(tab.value)}
                    aria-pressed={isActive}
                    className={`min-h-[38px] px-4 py-1.5 rounded-md text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep ${
                      isActive
                        ? 'bg-main-bg text-main-text font-semibold shadow-sm'
                        : 'text-main-textLight hover:text-main-text'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </motion.div>
        </header>

        {/* Open Hairline Schedule Ledger */}
        <section className="max-w-5xl mx-auto px-6 md:px-10">
          <ul className="divide-y divide-main-border">
            {filteredItems.map((item) => (
              <motion.li
                key={item.title}
                layout={!shouldReduceMotion}
                initial={canAnimateIn && { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="py-8 md:py-12 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start"
              >
                {/* Index & Unboxed Metadata */}
                <div className="md:col-span-3 space-y-1.5">
                  <span className="block font-serif text-sm font-medium text-main-pointDeep tracking-[0.16em] tabular-nums">
                    {item.index}
                  </span>
                  <p className="text-[13px] text-main-textLight">
                    <span className="font-medium text-main-text">
                      {item.categoryLabel}
                    </span>
                    <span aria-hidden="true" className="mx-1.5 text-main-point">
                      ·
                    </span>
                    <span>{item.lead}</span>
                  </p>
                </div>

                {/* Title & Prose */}
                <div className="md:col-span-6 space-y-3">
                  <h2 className="font-serif text-2xl font-semibold text-main-text leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-[15.5px] text-main-textLight leading-[1.85] max-w-[54ch]">
                    {item.description}
                  </p>
                  {'eligibilityNote' in item && (
                    <p className="text-[13.5px] font-medium text-main-pointDeep pt-0.5">
                      · {item.eligibilityNote}
                    </p>
                  )}
                </div>

                {/* Schedule Time */}
                <div className="md:col-span-3 md:text-right pt-1">
                  <p className="text-sm font-medium text-main-text tabular-nums leading-relaxed whitespace-nowrap">
                    {item.time}
                  </p>
                  {'timeNote' in item && (
                    <p className="mt-0.5 text-[13px] text-main-textLight whitespace-nowrap">
                      {item.timeNote}
                    </p>
                  )}
                </div>
              </motion.li>
            ))}
          </ul>
        </section>

        {/* Monthly Schedule Band */}
        <section className="bg-main-section border-t border-main-border mt-6">
          <div className="max-w-3xl mx-auto px-6 md:px-10 py-16 md:py-20 text-center">
            <div
              aria-hidden="true"
              className="w-10 h-px bg-main-point mx-auto mb-8"
            />
            <h2 className="font-serif text-2xl font-semibold text-main-text mb-3">
              월간 법회 일정표
            </h2>
            <p className="text-[15.5px] text-main-textLight leading-[1.85] mb-9">
              매월 상세 일정은 네이버 카페에 공지됩니다.
              <br />
              방문 전 일정표를 확인해주세요.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-3.5">
              <a
                href={SCHEDULE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-2.5 rounded-lg bg-main-button text-main-text text-sm font-semibold hover:bg-main-buttonHover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep focus-visible:ring-offset-2 focus-visible:ring-offset-main-section transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>월간 일정표 확인하기</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
              <a
                href={KAKAO_URL}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-2.5 rounded-lg border border-main-point/70 bg-main-bg text-main-text text-sm font-medium hover:bg-main-bgAlt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep focus-visible:ring-offset-2 focus-visible:ring-offset-main-section transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>일정/참석 문의하기</span>
                <ArrowUpRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </div>
        </section>
      </article>
    </>
  )
}

export default Program