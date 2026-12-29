import { useEffect } from 'react'
import { useReducedMotion } from 'framer-motion'

let hydrated = false

// App에서 한 번만 호출. 첫 화면이 준비된 뒤부터 등장 효과를 켠다.
export const useMarkHydrated = () => {
  useEffect(() => {
    hydrated = true
  }, [])
}

// 등장 효과(서서히 나타나기)를 써도 되는지 알려준다.
// 첫 화면은 빌드 때 만든 HTML이 바로 보여야 하므로 false, 이후 메뉴로 이동할 때는 true.
export const useEntranceMotion = () => {
  const shouldReduceMotion = useReducedMotion()
  return hydrated && !shouldReduceMotion
}
