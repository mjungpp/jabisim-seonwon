import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getCanonicalUrl, getSeoRoute } from '../seoRoutes'

// 메타 태그는 빌드 때 페이지별 HTML에 생성된다 (vite.config.ts).
// 여기서는 사이트 안에서 이동할 때 제목과 canonical 값만 바꾼다. 태그를 추가하지 않으므로 중복되지 않는다.
const RouteMeta = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    const route = getSeoRoute(pathname)
    document.title = route.title
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute('href', getCanonicalUrl(route.path))
  }, [pathname])

  return null
}

export default RouteMeta
