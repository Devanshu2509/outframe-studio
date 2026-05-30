import AppLayout from './components/layout/AppLayout'
import Hero from './components/sections/Hero'

export default function App() {
  return (
    <AppLayout>
      <Hero />

      <section
        id="servicos"
        className="min-h-screen border-t border-fg/10 px-[var(--content-left)] py-24"
      >
        <h2 className="font-display text-4xl">Serviços</h2>
      </section>
    </AppLayout>
  )
}