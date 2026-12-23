import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import SeoHead from '../components/SeoHead'
import TempleTour from '../components/TempleTour'
import { CONTACT_INFO } from '../constants'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ExternalLink, Plus } from 'lucide-react'

// 네이버 카페 게시판: 185 = 법회 일정, 197 = 법회신청
const SCHEDULE_URL =
  'https://cafe.naver.com/f-e/cafes/23067114/menus/185?viewType=L'
const APPLY_URL =
  'https://cafe.naver.com/f-e/cafes/23067114/menus/197?viewType=L'
const DONATION_URL = 'https://cafe.naver.com/chungseock53/638279'
const KAKAO_URL = 'https://pf.kakao.com/_ZdxnHn/chat'

interface DetailItem {
  id: string
  title: string
  content: React.ReactNode
}

const DETAIL_ITEMS: DetailItem[] = [
  {
    id: 'apply',
    title: '신청 시간 및 방법',
    content: (
      <div className="space-y-3 text-main-textLight">
        <dl className="space-y-2">
          <div className="flex gap-4">
            <dt className="text-main-text font-medium shrink-0 w-16">신청 오픈</dt>
            <dd className="tabular-nums">법회 이틀 전 오후 12시</dd>
          </div>
          <div className="flex gap-4">
            <dt className="text-main-text font-medium shrink-0 w-16">신청 마감</dt>
            <dd className="tabular-nums">법회 전날 오후 9시 30분</dd>
          </div>
          <div className="flex gap-4">
            <dt className="text-main-text font-medium shrink-0 w-16">신청처</dt>
            <dd>
              <a
                href={APPLY_URL}
                target="_blank"
                rel="noreferrer"
                className="text-main-pointDeep font-semibold underline decoration-main-point/60 underline-offset-4 hover:text-main-text transition-colors duration-150"
              >
                네이버 카페 [법회신청] 게시판
              </a>
            </dd>
          </div>
        </dl>
        <p className="pt-2.5 border-t border-main-border/80 text-sm">
          사전 신청을 놓치셨더라도 당일 입구에서 말씀해 주시면 입실하실 수 있습니다.
        </p>
      </div>
    ),
  },
  {
    id: 'donation',
    title: '정성금 안내',
    content: (
      <div className="space-y-2.5 text-main-textLight">
        <p>
          정성금은 정해진 금액 없이 각자의 마음과 정성에 따라 올리시면 됩니다. 봉투를 미리 준비하지 못하신 경우에는 입구에서 받으실 수 있습니다.
        </p>
        <a
          href={DONATION_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-main-pointDeep underline decoration-main-point/60 underline-offset-4 hover:text-main-text transition-colors duration-150"
        >
          <span>정성금 올리는 법 자세히 보기</span>
          <ExternalLink size={13} aria-hidden="true" />
        </a>
      </div>
    ),
  },
  {
    id: 'etiquette',
    title: '법회 진행 및 예절 안내',
    content: (
      <div className="space-y-2.5 text-main-textLight">
        <p className="tabular-nums">
          법회는 <strong className="font-semibold text-main-text">약 1시간 30분 ~ 2시간 30분</strong> 소요되며, 입실 후 법회가 시작될 때까지 정근을 함께합니다. 개인 노트와 필기구를 준비해 필기하실 수 있습니다.
        </p>
        <p>
          단정한 복장(노출이 심한 의상·모자·선글라스 지양, 양말 착용)으로 참석해 주세요. 법회 중 <strong className="font-semibold text-main-text">사진 촬영·녹음·녹화</strong>와 법당 내 <strong className="font-semibold text-main-text">음식물 섭취</strong>는 어려우며, 시작 후에는 이동이 제한될 수 있습니다.
        </p>
      </div>
    ),
  },
]

const FirstVisit: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(null)
  const shouldReduceMotion = useReducedMotion()

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <>
      <SeoHead
        title="처음 오시는 분 안내 | 자비심선원"
        description="자비심선원 첫 방문 안내. 법회 시간, 위치, 준비 사항, 미리 둘러보기까지 처음 오시는 분께 필요한 핵심 내용을 담았습니다."
      />

      <article className="bg-main-bg text-main-text font-sans break-keep">
        {/* Welcome Header + 4-Line Essentials */}
        <header className="max-w-5xl mx-auto px-6 md:px-10 pt-14 md:pt-20 pb-12 md:pb-16">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-xs font-medium tracking-[0.26em] text-main-pointDeep mb-3.5">
              처음 오시는 분
            </p>
            <h1
              className="font-serif font-semibold text-main-text tracking-tight leading-tight mb-3.5"
              style={{ fontSize: 'clamp(1.9rem, 4.2vw, 2.9rem)' }}
            >
              처음 오시는 분들을 환영합니다.
            </h1>
            <p className="text-[15.5px] md:text-[17px] text-main-textLight leading-relaxed max-w-[52ch]">
              마음법을 처음 접하시는 분도, 혼자 방문하시는 분도 편안하게 함께하실 수 있습니다.
            </p>

            {/* 4-Line Quick Essentials */}
            <dl className="mt-9 md:mt-11 border-y border-main-border divide-y divide-main-border/80">
              <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-baseline">
                <dt className="sm:col-span-2 font-serif text-sm font-semibold text-main-pointDeep">
                  언제
                </dt>
                <dd className="sm:col-span-10 text-[15px] md:text-[15.5px] text-main-text leading-relaxed tabular-nums">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <span>수요일 오후 7:30 / 일요일 오전 10:00 · 10분 전 도착</span>
                    <a
                      href={SCHEDULE_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-0.5 text-sm text-main-pointDeep font-medium underline decoration-main-point/60 underline-offset-4 hover:text-main-text transition-colors duration-150 whitespace-nowrap"
                    >
                      <span>월간 일정표 확인</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  </div>
                  <p className="mt-1.5 text-sm text-main-textLight">
                    초하루·지장재일 대법회는 공부 대법회 2회 참석 후 신청하실 수 있습니다.
                  </p>
                </dd>
              </div>

              <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-baseline">
                <dt className="sm:col-span-2 font-serif text-sm font-semibold text-main-pointDeep">
                  어디
                </dt>
                <dd className="sm:col-span-10 text-[15px] md:text-[15.5px] text-main-text leading-relaxed">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <span>오산대역 1번 출구에서 도보 10분</span>
                    <span className="text-main-textLight text-sm">
                      ({CONTACT_INFO.address})
                    </span>
                    <Link
                      to="/location"
                      className="inline-flex items-center gap-0.5 text-sm text-main-pointDeep font-medium underline decoration-main-point/60 underline-offset-4 hover:text-main-text transition-colors duration-150 whitespace-nowrap"
                    >
                      <span>오시는 길</span>
                      <ArrowRight size={12} aria-hidden="true" />
                    </Link>
                  </div>
                </dd>
              </div>

              <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-baseline">
                <dt className="sm:col-span-2 font-serif text-sm font-semibold text-main-pointDeep">
                  준비
                </dt>
                <dd className="sm:col-span-10 text-[15px] md:text-[15.5px] text-main-text leading-relaxed">
                  단정한 옷과 양말{' '}
                  <span className="text-main-textLight text-sm">(만 20세 이상)</span>
                </dd>
              </div>

              <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-baseline">
                <dt className="sm:col-span-2 font-serif text-sm font-semibold text-main-pointDeep">
                  신청
                </dt>
                <dd className="sm:col-span-10 text-[15px] md:text-[15.5px] text-main-text leading-relaxed">
                  <a
                    href={APPLY_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="text-main-pointDeep font-semibold underline decoration-main-point/60 underline-offset-4 hover:text-main-text transition-colors duration-150"
                  >
                    네이버 카페
                  </a>
                  에서 신청, 놓쳤다면 당일 입구에서 말씀해 주세요
                </dd>
              </div>
            </dl>
          </motion.div>
        </header>

        {/* Interactive Swipeable Virtual Temple Tour */}
        <TempleTour />

        {/* Collapsible Details Section */}
        <section className="w-full bg-main-section/60 border-t border-main-border">
          <div className="max-w-5xl mx-auto px-6 md:px-10 py-14 md:py-16">
            <h2 className="font-serif text-xl md:text-2xl font-semibold text-main-text pb-4 border-b border-main-border">
              자세한 안내
            </h2>

            <div className="divide-y divide-main-border">
              {DETAIL_ITEMS.map((item, index) => {
                const isOpen = openId === item.id
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-6 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep focus-visible:ring-inset rounded-sm"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-serif text-xs text-main-pointDeep tracking-[0.14em] tabular-nums shrink-0">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={`font-serif text-[16.5px] md:text-[18px] leading-snug transition-colors duration-150 ${
                            isOpen
                              ? 'text-main-pointDeep font-semibold'
                              : 'text-main-text font-medium group-hover:text-main-pointDeep'
                          }`}
                        >
                          {item.title}
                        </span>
                      </div>
                      <Plus
                        size={18}
                        aria-hidden="true"
                        className={`shrink-0 text-main-pointDeep transition-transform duration-200 ${
                          isOpen ? 'rotate-45' : 'rotate-0'
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={
                            shouldReduceMotion
                              ? { opacity: 1 }
                              : { opacity: 0, y: -4 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          exit={
                            shouldReduceMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: -4 }
                          }
                          transition={{
                            duration: 0.2,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="mb-5 ml-7 md:ml-8 rounded-xl bg-main-bg border border-main-border/80 px-5 md:px-6 py-4 md:py-5 text-[15px] leading-[1.75]"
                        >
                          {item.content}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Closing Inquiry Band */}
        <section className="bg-main-bgAlt border-t border-main-border">
          <div className="max-w-3xl mx-auto px-6 md:px-10 py-14 md:py-20 text-center">
            <div
              aria-hidden="true"
              className="w-10 h-px bg-main-point mx-auto mb-6"
            />
            <h2 className="font-serif text-xl md:text-2xl font-semibold text-main-text mb-2.5">
              더 궁금한 점이 있으신가요?
            </h2>
            <p className="text-[15px] text-main-textLight mb-7 leading-relaxed">
              카카오톡 채널을 통해 편하게 문의해 주세요.
            </p>
            <a
              href={KAKAO_URL}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-2.5 rounded-lg bg-main-button text-main-text text-sm font-semibold hover:bg-main-buttonHover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep focus-visible:ring-offset-2 focus-visible:ring-offset-main-bgAlt transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>카카오톡 문의하기</span>
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </section>
      </article>
    </>
  )
}

export default FirstVisit
