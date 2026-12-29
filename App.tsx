import React from 'react'
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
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

const App: React.FC = () => {
  return (
    <Router basename={BASENAME}>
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