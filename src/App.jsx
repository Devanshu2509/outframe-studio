import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import Home from './pages/Home'
import ServicesPage from './pages/ServicesPage'
import CasesPage from './pages/CasesPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import CaseStudyPage from './pages/CaseStudyPage'
import { PageTransitionProvider } from './components/transitions/PageTransitionProvider'
import TransitionOverlay from './components/transitions/TransitionOverlay'
import PageShell from './components/transitions/PageShell'

function AppRoutes() {
  return (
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
          </Routes>
        </PageShell>
      </AppLayout>
    </PageTransitionProvider>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}