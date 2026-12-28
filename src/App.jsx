import { useEffect } from 'react'
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'
import { SeoHead } from './components/seo/SeoHead'
import { CursorFollower } from './components/ui/CursorFollower'
import { AboutPage } from './pages/AboutPage'
import { CaseStudyPage } from './pages/CaseStudyPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { NQPulsePage } from './pages/NQPulsePage'
import { OutreachPolicyPage } from './pages/OutreachPolicyPage'
import { PluginsPage } from './pages/PluginsPage'
import { ServicesPage } from './pages/ServicesPage'

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (hash) {
      const targetId = hash.slice(1)
      let attempts = 0
      let rafId = 0

      const scrollToTarget = () => {
        const element = document.getElementById(targetId)
        if (element) {
          element.scrollIntoView({
            behavior: prefersReduced ? 'auto' : 'smooth',
            block: 'start',
          })
          return
        }
        attempts += 1
        if (attempts < 10) {
          rafId = window.requestAnimationFrame(scrollToTarget)
        }
      }

      rafId = window.requestAnimationFrame(scrollToTarget)
      return () => window.cancelAnimationFrame(rafId)
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    return undefined
  }, [pathname, hash])

  return null
}

export function AppRoutes() {
  return (
    <>
      <CursorFollower />
      <SeoHead />
      <ScrollManager />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/nq-pulse" element={<NQPulsePage />} />
        <Route path="/plugins" element={<PluginsPage />} />
        <Route path="/outreach-policy" element={<OutreachPolicyPage />} />
        <Route
          path="/case-studies"
          element={<Navigate to="/case-studies/claura" replace />}
        />
        <Route path="/case-studies/:slug" element={<CaseStudyPage />} />
        <Route path="/case-study/:slug" element={<CaseStudyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
