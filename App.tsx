import React, { useEffect } from 'react'
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import FirstVisit from './pages/FirstVisit'
import Program from './pages/Program'
import FAQ from './pages/FAQ'
import Location from './pages/Location'
import ScrollToTop from './components/ScrollToTop'
import RouteMeta from './components/RouteMeta'

const BASENAME =
  import.meta.env.BASE_URL === '/'
    ? '/'
    : import.meta.env.BASE_URL.replace(/\/+$/, '')

// Redirect legacy HashRouter URLs (e.g. /#/about) to clean BrowserRouter paths
const LegacyHashRedirect: React.FC = () => {
  const navigate = useNavigate()

  useEffect(() => {
    const { hash } = window.location
    if (hash.startsWith('#/')) {
      const target = hash.slice(1) || '/'
      navigate(target, { replace: true })
    }
  }, [navigate])

  return null
}

const App: React.FC = () => {
  return (
    <Router basename={BASENAME}>
      <LegacyHashRedirect />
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
    </Router>
  )
}

export default App