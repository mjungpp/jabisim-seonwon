import React, { useState, useEffect } from 'react'
import { NavLink, Outlet, useLocation, Link } from 'react-router-dom'
import { Menu, X, ExternalLink } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { NAV_ITEMS, CONTACT_INFO } from '../constants'

const KAKAO_URL = 'https://pf.kakao.com/_ZdxnHn/chat'
const CAFE_URL = 'https://cafe.naver.com/chungseock53'

const Layout: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  return (
    <div className="min-h-screen flex flex-col font-sans text-main-text bg-main-bg">
      {/* Header: strict 3-zone contract */}
      <header className="sticky top-0 z-50 w-full bg-main-bg/95 backdrop-blur-md border-b border-main-border">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="flex items-center justify-between gap-8 h-16 md:h-20">
            {/* Zone 1: Single-line brand wordmark */}
            <NavLink
              to="/"
              className="font-serif text-[20px] md:text-[22px] font-semibold text-main-text tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep focus-visible:ring-offset-2 focus-visible:ring-offset-main-bg rounded-sm"
            >
              자비심선원
            </NavLink>

            {/* Zone 2: Clean single-line text navigation */}
            <nav
              aria-label="주요 메뉴"
              className="hidden md:flex items-center gap-7 lg:gap-8"
            >
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `relative py-2 text-[14.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep focus-visible:ring-offset-2 focus-visible:ring-offset-main-bg rounded-sm ${
                      isActive
                        ? 'text-main-text font-semibold'
                        : 'text-main-textLight hover:text-main-text'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-main-pointDeep transition-opacity duration-150 ${
                          isActive ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Zone 3: Single primary action (desktop) + mobile menu toggle */}
            <div className="flex items-center shrink-0">
              <a
                href={KAKAO_URL}
                target="_blank"
                rel="noreferrer"
                className="hidden md:inline-flex items-center justify-center min-h-[40px] px-5 py-2 rounded-lg bg-main-button text-main-text text-[13.5px] font-semibold hover:bg-main-buttonHover border border-main-point/40 hover:border-main-pointDeep/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep focus-visible:ring-offset-2 focus-visible:ring-offset-main-bg transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                문의하기
              </a>

              <button
                type="button"
                className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] -mr-2 rounded-lg text-main-text hover:bg-main-section focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep transition-colors duration-150"
                onClick={() => setIsMenuOpen((prev) => !prev)}
                aria-expanded={isMenuOpen}
                aria-label={isMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
              >
                {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        <AnimatePresence initial={false}>
          {isMenuOpen && (
            <motion.nav
              aria-label="모바일 메뉴"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden bg-main-bg border-t border-main-border shadow-warm"
            >
              <div className="px-6 py-4 divide-y divide-main-border/70">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `flex items-center justify-between min-h-[48px] py-3 text-[15px] font-medium transition-colors duration-150 ${
                        isActive
                          ? 'text-main-pointDeep font-semibold'
                          : 'text-main-textLight hover:text-main-text'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className="text-xs text-main-pointDeep"
                    >
                      →
                    </span>
                  </NavLink>
                ))}
                <div className="pt-4 pb-2">
                  <a
                    href={KAKAO_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center min-h-[46px] w-full rounded-lg bg-main-button border border-main-point/50 text-main-text text-sm font-semibold hover:bg-main-buttonHover transition-colors duration-150"
                  >
                    카카오톡 문의하기
                  </a>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-grow w-full flex flex-col">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#F4EFE6]/65 border-t border-main-border">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-10 md:py-12">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div className="space-y-1.5">
              <Link
                to="/"
                className="font-serif text-lg font-semibold text-main-text tracking-tight inline-block"
              >
                자비심선원
              </Link>
              <p className="text-sm text-main-textLight leading-relaxed">
                {CONTACT_INFO.address}
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-2 text-xs text-main-textLight">
              <a
                href={CAFE_URL}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-main-text hover:text-main-pointDeep transition-colors duration-150 whitespace-nowrap"
              >
                <span>자비심선원 공식 네이버 카페</span>
                <ExternalLink
                  size={13}
                  aria-hidden="true"
                  className="text-main-pointDeep transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </a>
              <p suppressHydrationWarning>&copy; {new Date().getFullYear()} 자비심선원. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout