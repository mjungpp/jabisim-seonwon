import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useSpring, type MotionProps } from 'framer-motion'
import { useEntranceMotion } from '../hooks/useEntranceMotion'
import { ArrowRight, Compass, Eye, Heart, Layers, RefreshCw } from 'lucide-react'

const STORIES = [
  {
    index: '01',
    title: '내 길을 막고 있는 것들',
    paragraphs: [
      '살다 보면 뜻대로 풀리지 않는 일들을 마주하게 됩니다.',
      '그 원인은 외부의 상황에 있을 수도 있고, 내가 가진 생각과 마음에 있을 수도 있습니다.',
    ],
    point: '눈에 보이는 문제와 진짜 원인은 다를 수 있습니다.',
    icon: Eye,
  },
  {
    index: '02',
    title: '보이는 것과 보이지 않는 것',
    paragraphs: [
      '우리는 눈에 보이는 물질의 세상에 살고 있지만, 삶에는 눈에 보이지 않는 힘도 함께 작용합니다.',
      '마음법에서는 이 보이지 않는 힘을 ‘기운’이라고 합니다.',
      '혼자서는 바꾸기 힘든 기운의 흐름을, 부처님의 힘과 정화로 함께 풀어가며 공부합니다.',
    ],
    point: '기운이 바뀌면 삶도 바뀝니다.',
    icon: Layers,
  },
]

const STUDIES = [
  {
    index: '01',
    title: '인생의 주인공이 되는 법',
    text: '스스로를 소중히 여기는 자기믿음과 올바른 사고력을 키워, 나·가족·사회 속에서 원하는 행복과 성공을 만들어 갑니다.',
    icon: Compass,
  },
  {
    index: '02',
    title: '부처님의 자기사랑과 다섯 가지',
    text: '교감·공감·수용·인정·칭찬을 통해 나 자신을 올바르게 사랑하고, 가족과 사회가 하나로 어우러지는 법을 배웁니다.',
    icon: Heart,
  },
  {
    index: '03',
    title: '부처님의 기운법',
    text: '마음법의 핵심으로, 쉽게 풀리지 않던 감정과 몸, 현실의 문제를 근본에서부터 바꾸어 나가는 공부입니다.',
    icon: RefreshCw,
  },
]

const About = () => {
  const [heroImageFailed, setHeroImageFailed] = useState(false)
  const canAnimateIn = useEntranceMotion()
  const { scrollYProgress } = useScroll()
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })

  // 스크롤하면 나타나는 효과. 동작 줄이기 설정이나 JS가 꺼진 환경에서는
  // index.css와 index.html의 [data-reveal] 규칙으로 처음부터 보인다.
  const revealProps: MotionProps & { 'data-reveal': string } = {
    'data-reveal': '',
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  }

  return (
    <>
      {/* Reading progress bar positioned right below the 80px sticky header */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progressScaleX, transformOrigin: '0% 50%' }}
        className="fixed top-16 md:top-20 left-0 right-0 z-40 h-[2px] bg-main-pointDeep/80 pointer-events-none"
      />

      <article className="bg-main-bg text-main-text font-sans break-keep">
        {/* Hero Section: 모바일은 이미지 아래에 글, 데스크톱은 이미지 왼쪽 여백에 글 */}
        <section className="relative w-full overflow-hidden md:h-[min(54vw,calc(100svh-5rem))] md:min-h-[460px] md:max-h-[960px] md:flex md:items-center">
          <div className="relative w-full aspect-[7/8] max-h-[70svh] overflow-hidden md:absolute md:inset-0 md:aspect-auto md:max-h-none">
            {!heroImageFailed ? (
              <picture className="contents">
                <source
                  media="(max-width: 767px)"
                  srcSet={`${import.meta.env.BASE_URL}info-mobile.webp`}
                />
                <motion.img
                  initial={canAnimateIn && { scale: 1.04 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                  src={`${import.meta.env.BASE_URL}info.webp`}
                  alt="구름 위 연꽃에 앉아 계신 부처님을 향해 빛의 길을 걸어가는 사람"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImageFailed(true)}
                  className="absolute inset-0 w-full h-full object-cover object-[68%_20%] md:object-[50%_20%]"
                />
              </picture>
            ) : (
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-br from-main-bg via-main-section to-main-button"
              />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-16 md:h-20 bg-gradient-to-t from-main-bg to-transparent"
            />
          </div>

          <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-10">
            <motion.div
              initial={canAnimateIn && { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="pt-6 text-center md:pt-0 md:pb-[6vw] md:text-left"
            >
              <p className="text-xs md:text-[13px] font-medium tracking-[0.28em] text-main-pointDeep mb-4 md:mb-6">
                자비심선원 소개
              </p>
              <h1
                className="font-serif font-semibold text-main-text tracking-tight leading-[1.32]"
                style={{ fontSize: 'clamp(1.9rem, 3.7vw, 3.5rem)' }}
              >
                현실에서 잘 사는 것,
                <br />
                <span className="text-[#7E6642]">인간답게 잘 사는 것.</span>
              </h1>
              <p className="mt-4 md:mt-6 text-base md:text-lg text-[#5C4F46] tracking-tight">
                마음법을 공부하는 이유입니다.
              </p>
            </motion.div>
          </div>
        </section>

        {/* What Jabisim Seonwon is — short definition right below the banner */}
        <section className="max-w-3xl mx-auto px-6 md:px-10 pt-16 md:pt-20 text-center">
          <motion.div {...revealProps}>
            <span aria-hidden="true" className="block w-10 h-px mx-auto mb-7 bg-[#CBB48A]" />
            <p
              className="font-serif text-lg md:text-[1.35rem] text-main-text leading-[1.85] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              자비심선원은 구로자비부처님의 마음법으로 마음과 현실의 문제를 풀며, 내 삶의 주인공으로 서는 곳입니다.
            </p>
          </motion.div>
        </section>

        {/* Two Perspectives — Matching Horizontal Architectural Band */}
        <section className="max-w-5xl mx-auto px-6 md:px-10 py-14 md:py-24">
          <motion.div {...revealProps} className="mb-10 md:mb-14">
            <p className="text-xs font-medium tracking-[0.22em] text-main-pointDeep mb-3">
              마음법의 출발
            </p>
            <h2 className="font-serif font-semibold text-2xl md:text-[2.1rem] text-main-text tracking-tight leading-snug">
              왜 마음법을 공부하는가
            </h2>
          </motion.div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-stretch">
            {STORIES.map((story, idx) => (
              <motion.li
                key={story.index}
                data-reveal=""
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="pt-7 border-t border-[#CBB48A]/65 flex flex-col"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-serif text-sm font-medium text-main-pointDeep tracking-[0.16em] tabular-nums">
                    {story.index}
                  </span>
                  <story.icon
                    size={18}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="text-main-pointDeep"
                  />
                </div>
                <h3 className="font-serif text-xl md:text-[22px] font-semibold text-main-text mb-4 leading-snug">
                  {story.title}
                </h3>
                <p className="text-[15.5px] md:text-[16px] leading-[1.78] text-[#5C4F46] mb-7">
                  {story.paragraphs.join(' ')}
                </p>
                <p className="mt-auto pt-5 border-t border-[#E6DFCF] font-serif text-[15.5px] md:text-[16.5px] font-semibold text-main-text leading-relaxed">
                  {story.point}
                </p>
              </motion.li>
            ))}
          </ul>
        </section>

        {/* Three Studies — Soft Linen Architectural Band */}
        <section className="bg-[#F4EFE6]/75 border-y border-[#E6DFCF]">
          <div className="max-w-5xl mx-auto px-6 md:px-10 py-14 md:py-24">
            <motion.div {...revealProps} className="mb-10 md:mb-14">
              <p className="text-xs font-medium tracking-[0.22em] text-main-pointDeep mb-3">
                세 가지 방향
              </p>
              <h2 className="font-serif font-semibold text-2xl md:text-[2.1rem] text-main-text tracking-tight leading-snug">
                마음법은 이런 공부입니다
              </h2>
            </motion.div>

            <ul className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
              {STUDIES.map((item, idx) => (
                <motion.li
                  key={item.index}
                  data-reveal=""
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="pt-7 border-t border-[#CBB48A]/65 flex flex-col"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-serif text-sm font-medium text-main-pointDeep tracking-[0.16em] tabular-nums">
                      {item.index}
                    </span>
                    <item.icon
                      size={18}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className="text-main-pointDeep"
                    />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-main-text mb-3.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[15px] md:text-[16px] leading-[1.85] text-[#5C4F46]">
                    {item.text}
                  </p>
                </motion.li>
              ))}
            </ul>
          </div>
        </section>

        {/* Buddha Quote — Quiet Centered Pause */}
        <section className="max-w-3xl mx-auto px-6 md:px-10 pt-16 md:pt-24 pb-4 md:pb-6 text-center">
          <motion.figure {...revealProps}>
            <span
              aria-hidden="true"
              className="block w-10 h-px mx-auto mb-8 bg-[#CBB48A]"
            />
            <blockquote
              className="font-serif font-semibold text-main-text tracking-tight leading-snug"
              style={{ fontSize: 'clamp(1.5rem, 3.2vw, 2.25rem)' }}
            >
              “내가 없으면 이 세상도 없다.”
            </blockquote>
            <figcaption className="mt-5 font-serif text-sm md:text-[15px] tracking-[0.18em] text-main-pointDeep">
              — 구로자비부처님
            </figcaption>
          </motion.figure>
        </section>

        {/* Closing Folio — Matching Aligned Container */}
        <section className="max-w-5xl mx-auto px-6 md:px-10 pt-12 md:pt-16 pb-14 md:pb-24">
          <motion.div
            {...revealProps}
            className="pt-10 border-t border-[#CBB48A]/65 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10"
          >
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.22em] text-main-pointDeep mb-3">
                함께하는 길
              </p>
              <h2
                className="font-serif font-semibold text-2xl md:text-[2.1rem] text-main-text leading-[1.32] tracking-tight mb-5"
                style={{ textWrap: 'balance' }}
              >
                지금 이 현실에서,{' '}
                <span className="inline-block">내 삶의 주인공으로</span>
              </h2>
              <p className="text-[15.5px] md:text-[16.5px] text-[#5C4F46] leading-[1.85]">
                <span className="inline-block">보이는 세계와 보이지 않는 세계를 이해하되,</span>{' '}
                <span className="inline-block">그 중심에는 언제나 나의 삶이 있습니다.</span>
                <br className="hidden sm:block" />{' '}
                <span className="inline-block">마음법은 부처님의 가르침을 통해</span>{' '}
                <span className="inline-block">내 삶을 바르게 가꾸어가는 공부입니다.</span>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <Link
                to="/program"
                className="group inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-2.5 rounded-lg bg-main-button text-main-text text-sm font-semibold hover:bg-main-buttonHover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep focus-visible:ring-offset-2 focus-visible:ring-offset-main-bg transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>법회 안내 보기</span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                to="/first-visit"
                className="inline-flex items-center justify-center min-h-[46px] px-7 py-2.5 rounded-lg border border-[#D8CEBC] bg-transparent text-main-text text-sm font-medium hover:bg-[#F4EFE6] hover:border-[#CBB48A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A89068] focus-visible:ring-offset-2 focus-visible:ring-offset-main-bg transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                처음 오시는 분 안내
              </Link>
            </div>
          </motion.div>
        </section>
      </article>
    </>
  )
}

export default About
