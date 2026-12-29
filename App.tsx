import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import FirstVisit from './pages/FirstVisit'
import Program from './pages/Program'
import FAQ from './pages/FAQ'
import Location from './pages/Location'
import ScrollToTop from './components/ScrollToTop'
import RouteMeta from './components/RouteMeta'
import { useMarkHydrated } from './hooks/useEntranceMotion'

// 라우터는 index.tsx(브라우저)와 entry-server.tsx(빌드)에서 각각 감싼다
const App: React.FC = () => {
  useMarkHydrated()

  return (
    <>
      <ScrollToTop />
      <RouteMeta />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="first-visit" element={<FirstVisit />} />
          <Route path="program" element={<Program />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="location" element={<Location />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
