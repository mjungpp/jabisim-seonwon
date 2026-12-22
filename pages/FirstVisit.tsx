import React from 'react'
import SeoHead from '../components/SeoHead'
import TempleTour from '../components/TempleTour'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ExternalLink } from 'lucide-react'

const SCHEDULE_URL =
  'https://cafe.naver.com/chungseock53?iframe_url=/ArticleList.nhn%3Fsearch.clubid=23067114%26search.menuid=197%26search.boardtype=L'
const DONATION_URL = 'https://cafe.naver.com/chungseock53/638279'
const KAKAO_URL = 'https://pf.kakao.com/_ZdxnHn/chat'

const FirstVisit: React.FC = () => {
  const shouldReduceMotion = useReducedMotion()

  const revealProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-60px' },
        transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
      }

  return (
    <>
      <SeoHead
        title="처음 오시는 분 안내 | 자비심선원"
        description="자비심선원 방문을 위한 실용 가이드. 일정 확인, 신청 방법, 복장, 정성금 등 방문 전 꼭 확인해야 할 내용을 정리했습니다."
      />

      <article className="bg-main-bg text-main-text font-sans break-keep">
        {/* Editorial Page Header */}
        <header className="max-w-5xl mx-auto px-6 md:px-10 pt-16 md:pt-24 pb-12 md:pb-16">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-xs font-medium tracking-[0.26em] text-main-pointDeep mb-4">
              처음 오시는 분
            </p>
            <h1
              className="font-serif font-semibold text-main-text tracking-tight leading-tight mb-4"
              style={{ fontSize: 'clamp(2rem, 4.2vw, 3rem)' }}
            >
              처음 오시는 분들을 환영합니다.
            </h1>
            <p className="text-[16px] md:text-[17px] text-main-textLight leading-relaxed max-w-[54ch]">
              마음법을 처음 접하시는 분도, 혼자 방문하시는 분도 편안하게 함께하실 수 있습니다.
            </p>
          </motion.div>
        </header>

        {/* Interactive Swipeable Virtual Temple Tour */}
        <TempleTour />

        {/* First-Visit Reassurance Section */}
        <section className="w-full bg-main-section/70 border-y border-main-border">
          <div className="max-w-5xl mx-auto px-6 md:px-10 py-14 md:py-20">
            <motion.div {...revealProps}>
              <h2 className="font-serif text-2xl md:text-[1.75rem] font-semibold text-main-text tracking-tight mb-10 md:mb-12">
                첫 방문이 궁금하신가요?
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 md:gap-y-12">
                <div className="border-t border-[#CBB48A]/65 pt-5">
                  <span className="block font-serif text-xs font-medium text-main-pointDeep tracking-[0.18em] tabular-nums mb-2.5">
                    01
                  </span>
                  <h3 className="font-serif text-[18px] font-semibold text-main-text leading-snug mb-3">
                    마음법을 처음 접하는데 참석할 수 있나요?
                  </h3>
                  <p className="text-[15px] text-main-textLight leading-[1.8]">
                    네, 마음법을 처음 접하시는 분도 참석하실 수 있습니다. 별도의 사전 공부 없이 편안한 마음으로 방문해 주세요.
                  </p>
                </div>

                <div className="border-t border-[#CBB48A]/65 pt-5">
                  <span className="block font-serif text-xs font-medium text-main-pointDeep tracking-[0.18em] tabular-nums mb-2.5">
                    02
                  </span>
                  <h3 className="font-serif text-[18px] font-semibold text-main-text leading-snug mb-3">
                    혼자 방문해도 괜찮나요?
                  </h3>
                  <p className="text-[15px] text-main-textLight leading-[1.8]">
                    네, 혼자 방문하셔도 괜찮습니다. 처음 오시는 분도 편안하게 법회에 참여하실 수 있도록 스탭이 안내해 드립니다.
                  </p>
                </div>

                <div className="border-t border-[#CBB48A]/65 pt-5">
                  <span className="block font-serif text-xs font-medium text-main-pointDeep tracking-[0.18em] tabular-nums mb-2.5">
                    03
                  </span>
                  <h3 className="font-serif text-[18px] font-semibold text-main-text leading-snug mb-3">
                    처음 방문할 때는 어떤 법회에 참석하면 좋을까요?
                  </h3>
                  <p className="text-[15px] text-main-textLight leading-[1.8]">
                    처음 오시는 분께서는 심진 선생님께서 주관하시는{' '}
                    <strong className="font-semibold text-main-text">
                      수요일·일요일 공부 대법회
                    </strong>
                    에 참석하실 수 있습니다. 좌명 대선사님께서 주관하시는 초하루·지장재일 대법회는{' '}
                    <strong className="font-semibold text-main-text">
                      공부 대법회에 2회 참석
                    </strong>
                    하신 후 신청하실 수 있습니다.
                  </p>
                </div>

                <div className="border-t border-[#CBB48A]/65 pt-5">
                  <span className="block font-serif text-xs font-medium text-main-pointDeep tracking-[0.18em] tabular-nums mb-2.5">
                    04
                  </span>
                  <h3 className="font-serif text-[18px] font-semibold text-main-text leading-snug mb-3">
                    법회 참석이 처음이라 무엇을 해야 할지 모르겠어요.
                  </h3>
                  <p className="text-[15px] text-main-textLight leading-[1.8]">
                    처음 오시는 분께는 입구에서부터 입실 및 법회 참여 방법을 안내해 드립니다. 궁금하거나 도움이 필요한 부분이 있으시면 가까운 스탭에게 편하게 말씀해 주세요.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Numbered Editorial Chapters */}
        <div className="max-w-5xl mx-auto px-6 md:px-10 divide-y divide-main-border">
          {/* 01. 일정 확인 및 신청 */}
          <motion.section
            {...revealProps}
            className="py-14 md:py-20 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12"
          >
            <div className="md:col-span-4">
              <span className="block font-serif text-sm font-medium text-main-pointDeep tracking-[0.18em] tabular-nums mb-2.5">
                01
              </span>
              <h2 className="font-serif text-2xl font-semibold text-main-text leading-snug">
                일정 확인 및 신청
              </h2>
            </div>

            <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-10 md:gap-12">
              <div className="space-y-3.5">
                <h3 className="text-base font-semibold text-main-text">
                  법회 일정 확인
                </h3>
                <p className="text-[15px] text-main-textLight leading-[1.85]">
                  법회 일정은 네이버 카페{' '}
                  <a
                    href={SCHEDULE_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="text-main-pointDeep font-semibold underline decoration-main-point/60 underline-offset-4 hover:text-main-text transition-colors duration-150"
                  >
                    법회 안내(월간 일정표)
                  </a>
                  를 기준으로 공지됩니다. 방문 전 반드시 일정표를 확인해주세요.
                </p>
                <p className="text-xs text-main-textLight">
                  상세 일정은 공지 기준으로 운영됩니다.
                </p>
              </div>

              <div className="space-y-3.5">
                <h3 className="text-base font-semibold text-main-text">
                  법회 신청 방법
                </h3>
                <dl className="space-y-2.5 text-[15px] text-main-textLight">
                  <div className="flex gap-3">
                    <dt className="text-main-text font-medium shrink-0 w-16">
                      신청 시기
                    </dt>
                    <dd className="tabular-nums">법회 이틀 전 오후 12시 오픈</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="text-main-text font-medium shrink-0 w-16">
                      마감 시기
                    </dt>
                    <dd className="tabular-nums">법회 전날 오후 9시 30분 마감</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="text-main-text font-medium shrink-0 w-16">
                      신청처
                    </dt>
                    <dd>
                      <a
                        href={SCHEDULE_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="text-main-pointDeep font-semibold underline decoration-main-point/60 underline-offset-4 hover:text-main-text transition-colors duration-150"
                      >
                        네이버 카페 [법회신청] 게시판
                      </a>
                    </dd>
                  </div>
                </dl>
                <p className="pt-3 border-t border-main-border text-xs text-main-textLight leading-relaxed">
                  신청을 놓치셨더라도, 당일 현장 입구 스탭에게 말씀해주시면 입실 안내를 도와드립니다.
                </p>
              </div>
            </div>
          </motion.section>

          {/* 02. 참여 자격 및 방문 준비 */}
          <motion.section
            {...revealProps}
            className="py-14 md:py-20 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12"
          >
            <div className="md:col-span-4">
              <span className="block font-serif text-sm font-medium text-main-pointDeep tracking-[0.18em] tabular-nums mb-2.5">
                02
              </span>
              <h2 className="font-serif text-2xl font-semibold text-main-text leading-snug">
                참여 자격 및 방문 준비
              </h2>
            </div>

            <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
              <div className="space-y-2.5">
                <h3 className="text-base font-semibold text-main-text">
                  참석 연령
                </h3>
                <p className="text-[15px] text-main-textLight leading-[1.85]">
                  오프라인 법회는{' '}
                  <strong className="font-semibold text-main-text">
                    만 20세 이상 성인
                  </strong>
                  만 참석 가능합니다.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-base font-semibold text-main-text">
                  복장 안내
                </h3>
                <p className="text-[15px] text-main-textLight leading-[1.85]">
                  공부를 하는 자리이므로{' '}
                  <strong className="font-semibold text-main-text">
                    단정한 복장
                  </strong>
                  을 권장합니다.
                </p>
                <ul className="list-disc pl-4 space-y-1.5 text-sm text-main-textLight leading-relaxed marker:text-main-pointDeep">
                  <li>노출 심한 의상 삼가</li>
                  <li>맨발 불가 (양말 착용)</li>
                  <li>모자/선글라스 미착용</li>
                </ul>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-base font-semibold text-main-text">
                  권장 도착 시간
                </h3>
                <p className="text-[15px] text-main-textLight leading-[1.85]">
                  처음 방문하시는 분은 원활한 안내와 입실을 위해{' '}
                  <strong className="font-semibold text-main-text tabular-nums">
                    법회 시작 10분 전
                  </strong>
                  까지 도착해 주시기를 권장합니다.
                </p>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-base font-semibold text-main-text">
                  정성금 준비 방법
                </h3>
                <p className="text-[15px] text-main-textLight leading-[1.85]">
                  정성금은 정해진 금액 없이 각자의 마음과 정성에 따라 올리시면 됩니다. 봉투를 미리 준비하지 못하신 경우에는 입구에서 받으실 수 있습니다.
                </p>
                <a
                  href={DONATION_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-main-pointDeep underline decoration-main-point/60 underline-offset-4 hover:text-main-text transition-colors duration-150"
                >
                  <span>정성금 올리는 법 자세히 보기</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.section>

          {/* 03. 법회 진행 안내 */}
          <motion.section
            {...revealProps}
            className="py-14 md:py-20 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12"
          >
            <div className="md:col-span-4">
              <span className="block font-serif text-sm font-medium text-main-pointDeep tracking-[0.18em] tabular-nums mb-2.5">
                03
              </span>
              <h2 className="font-serif text-2xl font-semibold text-main-text leading-snug">
                법회 진행 안내
              </h2>
            </div>

            <div className="md:col-span-8 space-y-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 md:gap-12">
                <div className="space-y-2.5">
                  <h3 className="text-base font-semibold text-main-text">
                    법회 진행 시간
                  </h3>
                  <p className="text-[15px] text-main-textLight leading-[1.85] tabular-nums">
                    약 1시간 30분 ~ 2시간 30분 소요됩니다.
                    <br />
                    <span className="text-sm">(법회 종류에 따라 상이)</span>
                  </p>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-base font-semibold text-main-text">
                    필기 가능 여부
                  </h3>
                  <p className="text-[15px] text-main-textLight leading-[1.85]">
                    법회 중 가르침을 필기하실 수 있습니다. 필요하신 경우 개인 노트와 필기구를 준비해 주세요.
                  </p>
                </div>
              </div>

              <div className="bg-main-section border-y border-main-border px-6 md:px-7 py-7">
                <h3 className="font-serif text-[17px] font-semibold text-main-text pb-4 border-b border-main-point/60">
                  정근 · 입실 및 법회 중 주의사항
                </h3>

                <dl className="divide-y divide-main-border/80">
                  <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5">
                    <dt className="text-sm font-semibold text-main-text sm:w-20 shrink-0">
                      정근 · 입실
                    </dt>
                    <dd className="text-[15px] text-main-textLight leading-relaxed">
                      입실 후 안내에 따라 자리에 앉아 법회가 시작될 때까지 정근을 함께합니다.
                    </dd>
                  </div>
                  <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5">
                    <dt className="text-sm font-semibold text-main-text sm:w-20 shrink-0">
                      촬영 · 녹음
                    </dt>
                    <dd className="text-[15px] text-main-textLight leading-relaxed">
                      법회 중 <strong className="font-semibold text-main-text">사진 촬영, 녹음, 녹화</strong>는 금지됩니다.
                    </dd>
                  </div>
                  <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5">
                    <dt className="text-sm font-semibold text-main-text sm:w-20 shrink-0">
                      음식물
                    </dt>
                    <dd className="text-[15px] text-main-textLight leading-relaxed">
                      법당 내에서는 <strong className="font-semibold text-main-text">음식물 섭취</strong>가 어렵습니다.
                    </dd>
                  </div>
                  <div className="pt-3.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5">
                    <dt className="text-sm font-semibold text-main-text sm:w-20 shrink-0">
                      입실 · 이동
                    </dt>
                    <dd className="text-[15px] text-main-textLight leading-relaxed">
                      법회 시작 후에는 이동이 제한될 수 있으니 시간을 지켜주세요.
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </motion.section>
        </div>

        {/* Closing Inquiry Band */}
        <section className="bg-main-bgAlt border-t border-main-border">
          <div className="max-w-3xl mx-auto px-6 md:px-10 py-20 md:py-24 text-center">
            <div
              aria-hidden="true"
              className="w-10 h-px bg-main-point mx-auto mb-8"
            />
            <h2 className="font-serif text-2xl font-semibold text-main-text mb-3">
              더 궁금한 점이 있으신가요?
            </h2>
            <p className="text-[15px] text-main-textLight mb-8 leading-relaxed">
              카카오톡 채널을 통해 문의해 주세요.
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
