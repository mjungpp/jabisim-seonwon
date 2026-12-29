export interface SeoRouteMeta {
  path: string
  title: string
  description: string
  priority: string
  changefreq: 'weekly' | 'monthly'
}

export const SITE_URL = 'https://mjungpp.github.io/jabisim-seonwon'
export const OG_IMAGE_URL = `${SITE_URL}/og-image.jpg`

export const ORGANIZATION_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ReligiousOrganization',
  name: '자비심선원',
  url: `${SITE_URL}/`,
  logo: OG_IMAGE_URL,
  image: OG_IMAGE_URL,
  description:
    '자비심선원은 구로자비부처님께서 내려주신 마음법을 배우고 실천하는 곳입니다.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '오산로 368번길 25, 2층',
    addressLocality: '오산시',
    addressRegion: '경기도',
    postalCode: '18114',
    addressCountry: 'KR',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    url: 'https://pf.kakao.com/_ZdxnHn/chat',
    availableLanguage: ['Korean'],
  },
  sameAs: [
    'https://pf.kakao.com/_ZdxnHn/chat',
    'https://cafe.naver.com/chungseock53',
  ],
}

export const SEO_ROUTES: SeoRouteMeta[] = [
  {
    path: '/',
    title: '자비심선원 | 마음법 · 법회 안내 · 마음공부',
    description:
      '자비심선원은 구로자비부처님께서 내려주신 마음법을 배우는 곳입니다. 수요일·일요일 정기 법회 안내, 첫 방문 가이드, 오시는 길을 확인하세요.',
    priority: '1.0',
    changefreq: 'weekly',
  },
  {
    path: '/about',
    title: '소개 | 자비심선원',
    description:
      '마음법을 공부하는 이유는 현실에서 잘 사는 것, 인간답게 잘 사는 것입니다. 자비심선원은 부처님의 가르침을 중심에 두고 마음법을 배우는 곳입니다.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/first-visit',
    title: '처음 오시는 분 안내 | 자비심선원',
    description:
      '자비심선원 첫 방문 안내. 수요일·일요일 법회 시간, 위치, 준비 사항, 미리 둘러보기까지 처음 오시는 분께 필요한 핵심 내용을 담았습니다.',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    path: '/program',
    title: '법회 안내 | 자비심선원',
    description:
      '자비심선원 법회 안내. 심진 선생님과 함께하는 수요일·일요일 공부 대법회와 좌명 대선사님이 주관하시는 초하루·지장재일 정화 대법회 일정을 확인하세요.',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    path: '/faq',
    title: '자주 묻는 질문 | 자비심선원',
    description:
      '자비심선원은 무엇을 하는 곳인가요? 마음법 공부에 대한 궁금증과 법회 신청, 복장, 참석에 대한 자주 묻는 질문을 확인하세요.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/location',
    title: '오시는 길 | 자비심선원',
    description:
      '경기도 오산시 오산로 368번길 25, 2층 자비심선원 오시는 길. 1호선 오산대역 1번 출구 도보 10분, 버스·KTX·SRT 및 무료 주차 안내.',
    priority: '0.8',
    changefreq: 'monthly',
  },
]

export function getSeoRoute(pathname: string): SeoRouteMeta {
  const clean = `/${pathname.replace(/^\/+|\/+$/g, '')}`
  return SEO_ROUTES.find((route) => route.path === clean) ?? SEO_ROUTES[0]
}

export function getCanonicalUrl(routePath: string): string {
  const cleanPath = routePath.replace(/^\/+|\/+$/g, '')
  return cleanPath ? `${SITE_URL}/${cleanPath}/` : `${SITE_URL}/`
}
