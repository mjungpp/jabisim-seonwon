import React from 'react'
import { Link } from 'react-router-dom'
import SeoHead from '../components/SeoHead'
import { motion } from 'framer-motion'
import { Compass, Heart, RefreshCw, Sun } from 'lucide-react'

const STORIES = [
  {
    title: '내 길을 막고 있는 것들',
    paragraphs: [
      '돈, 사람, 사랑, 부모님, 자녀. 살다 보면 내가 가는 길을 막는 것들이 있습니다.',
      '그런데 돈을 막고 있는 것이 나의 생각일 수도 있고, 부부 사이일 수도 있습니다.',
    ],
    point: '눈에 보이는 문제와 진짜 원인은 다를 수 있습니다.',
  },
  {
    title: '보이는 것과 보이지 않는 것',
    paragraphs: [
      '우리는 눈에 보이는 물질의 세상에 살고 있습니다.',
      '그러나 세상을 움직이는 것은 물질이 아니라 마음입니다.',
      '마음법에서는 우리 삶을 이루는 보이지 않는 힘을 ‘기운’이라고 합니다.',
    ],
    point: '기운은 억지로 없애는 것이 아니라, 새롭게 전환하는 것입니다.',
  },
]

const STUDIES = [
  {
    title: '나를 이해하는 공부',
    text: '내 마음을 들여다보고, 나의 생각과 감정이 어디에서 비롯되는지 알아갑니다.',
    icon: Compass,
  },
  {
    title: '나를 변화시키는 공부',
    text: '생각의 전환을 통해 마음의 변화를 이루고, 새로운 삶을 만들어 갑니다.',
    icon: RefreshCw,
  },
  {
    title: '나를 사랑하는 공부',
    text: '내 안의 모든 마음을 따뜻하게 안아주고, 이해하며 사랑하는 법을 배웁니다.',
    icon: Heart,
  },
]

const BODY = 'text-[17px] leading-[1.8] text-[#5C4F46]'
const TITLE = 'text-2xl md:text-[28px] md:leading-snug font-serif font-bold text-main-text'

// 법회 안내 페이지와 같은 등장 효과
const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
}

const About: React.FC = () => {
  return (
    <>
      <SeoHead
        title="소개 | 자비심선원"
        description="마음법을 공부하는 이유는 현실에서 잘 사는 것, 인간답게 잘 사는 것입니다. 자비심선원은 부처님의 가르침을 중심에 두고 마음법을 배우는 곳입니다."
      />

      {/* 첫 화면 배경 */}
      <section className="relative w-full h-[60vh] min-h-[460px] md:min-h-[500px] flex items-center justify-center overflow-hidden">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: 'easeOut' }}
          src={`${import.meta.env.BASE_URL}info-web.jpeg`}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* 글씨가 잘 보이도록 어둡게, 아래쪽은 본문 배경색으로 이어지게 */}
        <div className="absolute inset-0 bg-[#2A1F1A]/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-main-bg" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative px-6 text-center break-keep"
        >
          <span className="inline-block text-white/90 text-sm font-bold tracking-[0.3em] pl-[0.3em] mb-6 border-b border-white/30 pb-2">
            소개
          </span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold leading-tight md:leading-tight mb-6 text-white drop-shadow-lg">
            현실에서 잘 사는 것,
            <br />
            <span className="text-[#E8DCC8]">인간답게 잘 사는 것.</span>
          </h1>
          <p className="text-lg md:text-xl font-medium text-white drop-shadow-lg">마음법을 공부하는 이유입니다.</p>
        </motion.div>
      </section>

      <div className="bg-main-bg pt-8 md:pt-12 pb-16 md:pb-24 break-keep">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
            {/* 이어서 읽는 글이라 카드를 나누지 않고 한 장으로 묶는다 */}
            <div className="bg-white rounded-2xl px-6 md:px-14 shadow-warm border border-main-border divide-y divide-main-border">
              {STORIES.map((story) => (
                <motion.section key={story.title} {...reveal} className="py-10 md:py-14">
                  <h2 className={TITLE}>{story.title}</h2>
                  <div className={`${BODY} mt-5 space-y-2`}>
                    {story.paragraphs.map((text) => (
                      <p key={text}>{text}</p>
                    ))}
                    <p className="font-bold text-main-text">{story.point}</p>
                  </div>
                </motion.section>
              ))}
            </div>

            {/* 공부 3가지 */}
            <motion.section {...reveal} className="py-14 md:py-20">
              <h2 className={`${TITLE} text-center`}>마음법은 이런 공부입니다</h2>
              <ul className="mt-7 md:mt-9 grid md:grid-cols-3 gap-4 md:gap-5">
                {STUDIES.map((item) => (
                  <li
                    key={item.title}
                    className="bg-white rounded-2xl p-6 md:p-7 shadow-warm hover:shadow-gold transition-shadow duration-300 border border-main-border"
                  >
                    <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-main-section text-main-pointDeep">
                      <item.icon size={22} aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-main-text">{item.title}</h3>
                    <p className={`${BODY} mt-2`}>{item.text}</p>
                  </li>
                ))}
              </ul>
            </motion.section>

            {/* 맺음 */}
            <div className="bg-main-section border border-main-border rounded-2xl p-6 md:p-8 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white border border-main-border text-main-pointDeep mb-4">
                <Sun size={22} aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-main-text mb-3">
                지금 이 현실에서, <span className="inline-block">내 삶의 주인공으로</span>
              </h2>
              <p className="text-main-textLight leading-relaxed mb-6">
                <span className="inline-block">보이지 않는 세계에만 빠지는 것도,</span>{' '}
                <span className="inline-block">눈에 보이는 것만 전부라고 여기는 것도</span>{' '}
                <span className="inline-block">바른 길은 아닙니다.</span>
                <br />
                <span className="inline-block">마음법은 부처님의 가르침을 중심에 두고</span>{' '}
                <span className="inline-block">내 삶을 살아가는 공부입니다.</span>
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3">
                <Link
                  to="/first-visit"
                  className="inline-flex items-center justify-center rounded-xl border border-main-border bg-white px-5 py-3 font-semibold text-main-text hover:bg-main-bgAlt transition"
                >
                  처음 오시는 분 안내
                </Link>
                <Link
                  to="/program"
                  className="inline-flex items-center justify-center rounded-xl px-5 py-3 font-semibold bg-main-button text-main-text hover:bg-main-buttonHover transition"
                >
                  법회 안내 보기
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  )
}

export default About
