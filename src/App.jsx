import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import Home from './pages/Home'
import ServicesPage from './pages/ServicesPage'
import CasesPage from './pages/CasesPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import CaseStudyPage from './pages/CaseStudyPage'
import TermsPage from './pages/TermsPage'
import PrivacyPage from './pages/PrivacyPage'
import NotFoundPage from './pages/NotFoundPage'
import { PageTransitionProvider } from './components/transitions/PageTransitionProvider'
import TransitionOverlay from './components/transitions/TransitionOverlay'
import PageShell from './components/transitions/PageShell'
import Preloader2 from './components/ui/Preloader2'
import LenInspiredGuestWorld from './components/sections/LenInspiredGuestWorld'

function AppRoutes() {
  const [appMounted, setAppMounted] = useState(false)
  const [preloaderActive, setPreloaderActive] = useState(true)

  return (
    <>
      {preloaderActive && (
        <Preloader2 
          onExitStart={() => setAppMounted(true)}
          onComplete={() => setPreloaderActive(false)} 
        />
      )}
      {appMounted && (
        <PageTransitionProvider>
          <TransitionOverlay />

          <AppLayout>
            <PageShell>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/cases" element={<CasesPage />} />
                <Route path="/cases/:slug" element={<CaseStudyPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="/privacy" element={<PrivacyPage />} />
                <Route path="*" element={<NotFoundPage />} />
                <Route path="/test" element={<LenInspiredGuestWorld />} />
              </Routes>
            </PageShell>
          </AppLayout>
        </PageTransitionProvider>
      )}
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}