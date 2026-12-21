import React, { useState, useEffect } from 'react'
import { NavLink, Outlet, useLocation, Link } from 'react-router-dom'
import { Menu, X, ExternalLink } from 'lucide-react'
import { NAV_ITEMS, CONTACT_INFO } from '../constants'

const KAKAO_URL = 'https://pf.kakao.com/_ZdxnHn/chat'
const CAFE_URL = 'https://cafe.naver.com/chungseock53'

const Layout: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  return (
    <div className="min-h-screen flex flex-col font-sans text-main-text bg-main-bg">
      {/* Header: strict 3-zone contract */}
      <header className="sticky top-0 z-50 w-full bg-main-bg/95 backdrop-blur-md border-b border-main-border">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="flex items-center justify-between gap-8 h-20">
            {/* Zone 1: Single-line brand wordmark */}
            <NavLink
              to="/"
              className="font-serif text-[22px] font-semibold text-main-text tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A89068] focus-visible:ring-offset-2 focus-visible:ring-offset-main-bg rounded-sm"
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
                    `relative py-2 text-[14.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A89068] focus-visible:ring-offset-2 focus-visible:ring-offset-main-bg rounded-sm ${
                      isActive
                        ? 'text-main-text'
                        : 'text-[#786C65] hover:text-main-text'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-[#A89068] transition-opacity duration-150 ${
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
                className="hidden md:inline-flex items-center justify-center min-h-[40px] px-5 py-2 rounded-lg bg-main-button text-main-text text-[13.5px] font-medium hover:bg-main-buttonHover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep focus-visible:ring-offset-2 focus-visible:ring-offset-main-bg transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                문의하기
              </a>

              <button
                type="button"
                className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg text-main-text hover:bg-main-section focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main-pointDeep transition-colors duration-150"
                onClick={() => setIsMenuOpen((prev) => !prev)}
                aria-expanded={isMenuOpen}
                aria-label={isMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
              >
                {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {isMenuOpen && (
          <nav
            aria-label="모바일 메뉴"
            className="md:hidden bg-main-bg border-t border-main-border"
          >
            <div className="px-6 py-4 divide-y divide-main-border/70">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center justify-between min-h-[48px] py-3 text-[15px] font-medium transition-colors duration-150 ${
                      isActive ? 'text-main-text font-semibold' : 'text-main-textLight'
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
                  className="flex items-center justify-center min-h-[46px] w-full rounded-lg bg-main-button text-main-text text-sm font-medium hover:bg-main-buttonHover transition-colors duration-150"
                >
                  카카오톡 문의하기
                </a>
              </div>
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow w-full">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#F4EFE6]/65 border-t border-main-border">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-14 md:py-16">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10 pb-10 border-b border-main-border">
            <div className="space-y-2.5">
              <Link
                to="/"
                className="font-serif text-xl font-semibold text-main-text tracking-tight inline-block"
              >
                자비심선원
              </Link>
              <p className="text-sm text-[#786C65] leading-relaxed">
                {CONTACT_INFO.address}
              </p>
            </div>

            <div className="flex flex-wrap gap-x-7 gap-y-3 text-sm text-[#5C4F46]">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="hover:text-main-text transition-colors duration-150 whitespace-nowrap"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#786C65]">
            <p>&copy; {new Date().getFullYear()} 자비심선원. All rights reserved.</p>
            <a
              href={CAFE_URL}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 font-medium text-[#5C4F46] hover:text-main-text transition-colors duration-150 whitespace-nowrap"
            >
              <span>자비심선원 공식 네이버 카페</span>
              <ExternalLink
                size={13}
                aria-hidden="true"
                className="text-[#A89068] transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout