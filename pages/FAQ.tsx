import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import SeoHead from '../components/SeoHead'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowRight, ExternalLink, Plus } from 'lucide-react'

interface FaqItem {
  id: string
  category: 'mind' | 'visit'
  question: string
  answer: React.ReactNode
}

const ALL_FAQ_DATA: FaqItem[] = [
  {
    id: 'mind-0',
    category: 'mind',
    question: '자비심선원은 어떤 곳인가요?',
    answer: (
      <div className="space-y-1.5 text-main-textLight">
        <p>
          자비심선원은 구로자비부처님께서 내려주신{' '}
          <strong className="text-main-text font-semibold">마음법</strong>을
          배우는 곳입니다. 기도만 드리는 공간이 아니라, 삶의 방향을 바로 세우기 위해 공부하고 실천하는 자리입니다.
        </p>
      </div>
    ),
  },
  {
    id: 'mind-1',
    category: 'mind',
    question: '마음법이란 무엇인가요?',
    answer: (
      <p className="text-main-textLight">
        마음법은 보이는 결과를 바꾸기 이전에, 그 결과를 만들어내는{' '}
        <strong className="text-main-text font-semibold">보이지 않는 구조</strong>
        를 다루는 공부입니다. 내 삶을 움직이는{' '}
        <strong className="text-main-text font-semibold">기운의 흐름</strong>을 알고, 그 방향을{' '}
        <strong className="text-main-text font-semibold">전환하는 법</strong>을 배우는 가르침입니다.
      </p>
    ),
  },
  {
    id: 'mind-2',
    category: 'mind',
    question: '기존에 알고 있던 불교와 무엇이 다른가요?',
    answer: (
      <p className="text-main-textLight">
        경전을 해석하거나 이론을 배우는 공부가 아니라,{' '}
        <strong className="text-main-text font-semibold">지금 내 삶에 직접 적용하는 공부</strong>
        입니다. 삶이 왜 반복되고, 왜 막히는지 그{' '}
        <strong className="text-main-text font-semibold">근본 원인</strong>을 다루는 데 중심을 둡니다.
      </p>
    ),
  },
  {
    id: 'mind-3',
    category: 'mind',
    question: '마음법은 종교인가요?',
    answer: (
      <p className="text-main-textLight">
        마음법은 단순히 불교를 공부하거나 믿는 것이 아닙니다. 우리의{' '}
        <strong className="text-main-text font-semibold">‘진짜 성공과 행복’</strong>을 찾을 수 있도록 부처님께서 처음 내려주신 가르침(法)을 배우는 공부입니다.
      </p>
    ),
  },
  {
    id: 'mind-4',
    category: 'mind',
    question: '자비심선원에서는 무엇을 배우나요?',
    answer: (
      <div className="space-y-2 text-main-textLight">
        <p>자신의 삶을 돌아보고, 기운의 방향을 점검하며, 흐름을 전환하는 법을 배웁니다.</p>
        <p>
          <strong className="text-main-text font-semibold">삶을 움직이는 근본</strong>을 바로 세우는 공부를 합니다.
        </p>
      </div>
    ),
  },
  {
    id: 'mind-5',
    category: 'mind',
    question: '공부는 어떻게 진행되나요?',
    answer: (
      <div className="space-y-2.5 text-main-textLight">
        <p>공부는 크게 두 가지 흐름의 법회를 통해 이루어집니다.</p>
        <ul className="list-disc pl-5 space-y-1 marker:text-main-pointDeep">
          <li>
            <strong className="text-main-text font-semibold">정화 축원 법회</strong>
            (좌명 대선사님 주관): 기운을 정화합니다.
          </li>
          <li>
            <strong className="text-main-text font-semibold">공부 법회</strong>
            (심진 선생님 주관): 마음법을 배우고 현실에서 적용하는 법을 익힙니다.
          </li>
        </ul>
        <p>
          법회에 참석하여 기운을 정화하고, 가르침을 배우며, 이를 삶에 적용해 나가는 구조입니다.
        </p>
      </div>
    ),
  },
  {
    id: 'mind-6',
    category: 'mind',
    question: '공부하면 어떤 변화가 있나요?',
    answer: (
      <p className="text-main-textLight">
        기운의 흐름이 바로 서면 근본의 변화가 시작되고, 그 변화는 자연스럽게 삶으로 이어집니다. 막혀 있던 일이 풀리고, 마음의 중심이 바로 서며, 내가 가야 할 길이 분명해집니다.
      </p>
    ),
  },
  {
    id: 'visit-first-0',
    category: 'visit',
    question: '마음법을 처음 접하는데 참석할 수 있나요?',
    answer: (
      <p className="text-main-textLight">
        네, 마음법을 처음 접하시는 분도 참석하실 수 있습니다. 별도의 사전 공부 없이 편안한 마음으로 방문해 주세요.
      </p>
    ),
  },
  {
    id: 'visit-first-1',
    category: 'visit',
    question: '혼자 방문해도 괜찮나요?',
    answer: (
      <p className="text-main-textLight">
        네, 혼자 방문하셔도 괜찮습니다. 처음 오시는 분도 편안하게 법회에 참여하실 수 있도록 스탭이 안내해 드립니다.
      </p>
    ),
  },
  {
    id: 'visit-first-2',
    category: 'visit',
    question: '처음 방문할 때는 어떤 법회에 참석하면 좋을까요?',
    answer: (
      <div className="space-y-2 text-main-textLight">
        <p>
          처음 오시는 분께서는 심진 선생님께서 주관하시는{' '}
          <strong className="text-main-text font-semibold">수요일·일요일 공부 대법회</strong>
          에 참석하실 수 있습니다.
        </p>
        <p>
          좌명 대선사님께서 주관하시는 초하루·지장재일 대법회는{' '}
          <strong className="text-main-text font-semibold">공부 대법회에 2회 참석</strong>
          하신 후 신청하실 수 있습니다.
        </p>
      </div>
    ),
  },
  {
    id: 'visit-first-3',
    category: 'visit',
    question: '법회 참석이 처음이라 무엇을 해야 할지 모르겠어요.',
    answer: (
      <p className="text-main-textLight">
        처음 오시는 분께는 입구에서부터 입실 및 법회 참여 방법을 안내해 드립니다. 궁금하거나 도움이 필요한 부분이 있으시면 가까운 스탭에게 편하게 말씀해 주세요.
      </p>
    ),
  },
  {
    id: 'visit-first-4',
    category: 'visit',
    question: '정성금은 어떻게 준비하면 되나요?',
    answer: (
      <div className="space-y-3 text-main-textLight">
        <p>
          정성금은 정해진 금액 없이 각자의 마음과 정성에 따라 올리시면 됩니다. 정성금 봉투를 미리 준비하지 못하신 경우에는 입구에서 받으실 수 있습니다.
        </p>
        <p>자세한 방법은 아래 정성금 안내를 참고해 주세요.</p>
        <a
          href="https://cafe.naver.com/chungseock53/638279"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-main-pointDeep underline decoration-main-point/60 underline-offset-4 hover:text-main-text transition-colors duration-150"
        >
          <span>정성금 올리는 법 자세히 보기</span>
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>
    ),
  },
  {
    id: 'visit-first-5',
    category: 'visit',
    question: '법회 시작 몇 분 전까지 도착하면 좋을까요?',
    answer: (
      <p className="text-main-textLight">
        처음 방문하시는 분은 원활한 안내와 입실을 위해{' '}
        <strong className="text-main-text font-semibold tabular-nums">법회 시작 10분 전</strong>
        까지 도착해 주시기를 권장합니다. 입실 후에는 법회가 시작될 때까지 정근을 함께합니다.
      </p>
    ),
  },
  {
    id: 'visit-first-6',
    category: 'visit',
    question: '법회 중에 필기를 해도 되나요?',
    answer: (
      <p className="text-main-textLight">
        네, 법회 중 가르침을 필기하실 수 있습니다. 필요하신 경우 개인 노트와 필기구를 준비해 주세요.{' '}
        <strong className="text-main-text font-semibold">사진 촬영, 녹음 및 녹화는 금지</strong>
        됩니다.
      </p>
    ),
  },
  {
    id: 'visit-0',
    category: 'visit',
    question: '법회는 어떻게 신청하나요?',
    answer: (
      <div className="space-y-2 text-main-textLight">
        <p>
          법회 신청글은 법회 이틀 전 오후 12시에 ‘법회신청’ 게시판에 올라옵니다. 신청서를 작성하시면 법회 신청이 완료됩니다.
        </p>
        <p className="text-sm text-main-textLight/90">
          예: 일요일 대법회 신청글 → 금요일 오후 12시 업로드
        </p>
      </div>
    ),
  },
  {
    id: 'visit-1',
    category: 'visit',
    question: '신청 마감은 언제인가요?',
    answer: (
      <p className="text-main-textLight">
        사전 신청은{' '}
        <strong className="text-main-text font-semibold tabular-nums">
          법회 전날 오후 9시 30분
        </strong>
        에 마감됩니다. 신청을 못하신 분들은 당일 방문 후 말씀해주시면 입실하실 수 있도록 안내해드립니다.
      </p>
    ),
  },
  {
    id: 'visit-2',
    category: 'visit',
    question: '법회 일정은 어디서 확인하나요?',
    answer: (
      <div className="space-y-3 text-main-textLight">
        <p>월간 법회 일정은 아래 링크에서 확인하실 수 있습니다.</p>
        <a
          href="https://cafe.naver.com/chungseock53?iframe_url=/ArticleList.nhn%3Fsearch.clubid=23067114%26search.menuid=197%26search.boardtype=L"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-main-pointDeep underline decoration-main-point/60 underline-offset-4 hover:text-main-text transition-colors duration-150"
        >
          <span>법회 안내 일정 확인하기</span>
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>
    ),
  },
  {
    id: 'visit-4',
    category: 'visit',
    question: '오프라인 법회 참석 연령 제한이 있나요?',
    answer: (
      <div className="text-main-textLight">
        <p>
          성인을 위한 대중법회이므로 현재{' '}
          <strong className="text-main-text font-semibold">
            만 20세 이상만 참석 가능
          </strong>
          합니다.
        </p>
      </div>
    ),
  },
  {
    id: 'visit-5',
    category: 'visit',
    question: '복장에 제한이 있나요?',
    answer: (
      <div className="space-y-3 text-main-textLight">
        <p>단정한 복장을 권장합니다.</p>
        <ul className="list-disc pl-5 space-y-1.5 marker:text-main-pointDeep">
          <li>짧은 치마, 민소매, 몸이 드러나는 옷은 피해주세요.</li>
          <li>법회 중에는 모자와 선글라스 착용이 어렵습니다.</li>
          <li>맨발은 불가합니다. (양말 착용 필수)</li>
        </ul>
      </div>
    ),
  },
  {
    id: 'visit-6',
    category: 'visit',
    question: '법회 중 주의사항이 있나요?',
    answer: (
      <ul className="list-disc pl-5 space-y-2 text-main-textLight marker:text-main-pointDeep">
        <li>
          법회 중 <strong className="text-main-text font-semibold">사진촬영, 녹음, 녹화</strong>는 불가합니다.
        </li>
        <li>
          법회 중 <strong className="text-main-text font-semibold">음식이나 음료 섭취</strong>는 어렵습니다.
        </li>
        <li>
          대중법회이므로 법회 중 <strong className="text-main-text font-semibold">퇴실은 제한</strong>됩니다.
        </li>
        <li>좌석은 자유롭게 착석하시면 됩니다.</li>
      </ul>
    ),
  },
]

const CATEGORIES: { value: 'all' | 'mind' | 'visit'; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'mind', label: '마음법 · 공부' },
  { value: 'visit', label: '방문 · 참석 안내' },
]

const FAQ: React.FC = () => {
  const [category, setCategory] = useState<'all' | 'mind' | 'visit'>('all')
  const [activeId, setActiveId] = useState<string | null>('mind-0')
  const shouldReduceMotion = useReducedMotion()

  const toggleAccordion = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id))
  }

  const renderSection = (title: string, items: FaqItem[]) => (
    <section className="py-12 md:py-16">
      <h2 className="font-serif text-xl md:text-2xl font-semibold text-main-text pb-5 border-b border-main-border">
        {title}
      </h2>
      <div className="divide-y divide-main-border">
        {items.map((item, index) => {
          const isOpen = activeId === item.id
          return (
            <div key={item.id}>
              <button
                type="button"
                onClick={() => toggleAccordion(item.id)}
                aria-expanded={isOpen}
                className="w-full py-6 flex items-start justify-between gap-6 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep focus-visible:ring-inset rounded-sm"
              >
                <div className="flex items-baseline gap-4 md:gap-6">
                  <span className="font-serif text-xs text-main-pointDeep tracking-[0.14em] tabular-nums shrink-0">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`font-serif text-[17px] md:text-[19px] leading-snug transition-colors duration-150 ${
                      isOpen
                        ? 'text-main-pointDeep font-semibold'
                        : 'text-main-text font-medium group-hover:text-main-pointDeep'
                    }`}
                  >
                    {item.question}
                  </span>
                </div>
                <Plus
                  size={18}
                  aria-hidden="true"
                  className={`mt-1 shrink-0 text-main-pointDeep transition-transform duration-200 ${
                    isOpen ? 'rotate-45' : 'rotate-0'
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-5 ml-7 md:ml-10 rounded-xl bg-main-bgAlt/80 border border-main-border/70 px-5 md:px-6 py-4 md:py-5 text-[15px] leading-[1.7]"
                  >
                    {item.answer}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )

  const mindItems = ALL_FAQ_DATA.filter((i) => i.category === 'mind')
  const visitItems = ALL_FAQ_DATA.filter((i) => i.category === 'visit')

  return (
    <>
      <SeoHead
        title="자주 묻는 질문 | 자비심선원"
        description="자비심선원은 무엇을 하는 곳인가요? 마음법 공부에 대한 궁금증과 방문/참석에 대한 자주 묻는 질문을 확인하세요."
      />

      <article className="bg-main-bg text-main-text font-sans break-keep">
        {/* Header & Interactive Filter */}
        <header className="max-w-5xl mx-auto px-6 md:px-10 pt-16 md:pt-24 pb-12 border-b border-main-border">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-8"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.26em] text-main-pointDeep mb-4">
                안내 및 질문
              </p>
              <h1
                className="font-serif font-semibold text-main-text tracking-tight leading-tight mb-4"
                style={{ fontSize: 'clamp(2rem, 4.2vw, 3rem)' }}
              >
                자주 묻는 질문
              </h1>
              <p className="text-[16px] md:text-[17px] text-main-textLight leading-relaxed">
                궁금한 내용을 한눈에 확인하세요.
              </p>
            </div>

            <div
              role="group"
              aria-label="질문 분류 필터"
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-main-section border border-main-border self-start md:self-auto"
            >
              {CATEGORIES.map((tab) => {
                const isActive = category === tab.value
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setCategory(tab.value)}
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

        {/* Open Editorial Accordion Sections */}
        <div className="max-w-5xl mx-auto px-6 md:px-10 pb-8">
          {(category === 'all' || category === 'mind') &&
            renderSection('마음법 · 공부 FAQ', mindItems)}
          {(category === 'all' || category === 'visit') &&
            renderSection('방문 · 참석 안내 FAQ', visitItems)}
        </div>

        {/* Closing Guide Band */}
        <section className="bg-main-section border-t border-main-border">
          <div className="max-w-3xl mx-auto px-6 md:px-10 py-20 md:py-24 text-center">
            <div
              aria-hidden="true"
              className="w-10 h-px bg-main-point mx-auto mb-8"
            />
            <h2 className="font-serif text-2xl font-semibold text-main-text mb-3">
              실질적인 방문 절차가 궁금하신가요?
            </h2>
            <p className="text-[15.5px] text-main-textLight mb-8 leading-relaxed">
              구체적인 이용 안내는 [처음 오시는 분] 페이지에 정리되어 있습니다.
            </p>
            <Link
              to="/first-visit"
              className="group inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-2.5 rounded-lg bg-main-button text-main-text text-sm font-semibold hover:bg-main-buttonHover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep focus-visible:ring-offset-2 focus-visible:ring-offset-main-section transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>처음 오시는 분 안내 보기</span>
              <ArrowRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </section>
      </article>
    </>
  )
}

export default FAQ
