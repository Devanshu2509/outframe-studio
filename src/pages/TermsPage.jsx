import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Footer from '../components/sections/Footer'
import TransitionLink from '../components/transitions/TransitionLink'

gsap.registerPlugin(ScrollTrigger)

const sections = [
  {
    num: '01',
    title: 'Acceptance of Terms',
    body: `By accessing or using the Outframe Studio website and services, you confirm that you have read, understood, and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services. These terms apply to all visitors, clients, and any other parties who access or use our services.`,
  },
  {
    num: '02',
    title: 'Services',
    body: `Outframe Studio provides digital design, web development, branding, and motion services. The scope of any project is defined in a separate Statement of Work or project agreement. We reserve the right to modify, suspend, or discontinue any service at any time. All custom deliverables remain property of Outframe Studio until full payment is received.`,
  },
  {
    num: '03',
    title: 'Intellectual Property',
    body: `All work, designs, code, and creative assets produced by Outframe Studio are protected under applicable copyright and intellectual property laws. Upon receipt of full payment, clients receive a license to use deliverables for the agreed purpose. Outframe Studio retains the right to display project work in our portfolio, case studies, and marketing materials unless explicitly agreed otherwise in writing.`,
  },
  {
    num: '04',
    title: 'Client Responsibilities',
    body: `Clients are responsible for providing timely feedback, accurate information, and all necessary materials (copy, images, brand assets) required to complete the project. Delays caused by late client input may result in adjusted timelines or additional fees. Clients warrant that any materials provided do not infringe on third-party rights.`,
  },
  {
    num: '05',
    title: 'Payment',
    body: `All fees are outlined in the project agreement. A deposit is required before work commences. Remaining balances are due on delivery unless otherwise agreed. Late payments may incur a 1.5% monthly interest charge. Outframe Studio reserves the right to withhold final deliverables until payment is received in full.`,
  },
  {
    num: '06',
    title: 'Limitation of Liability',
    body: `Outframe Studio shall not be liable for any indirect, incidental, special, or consequential damages arising from use of our services or deliverables. Our total liability in any matter shall not exceed the amount paid by the client for the specific service giving rise to the claim. We make no warranties, express or implied, beyond those explicitly stated in the project agreement.`,
  },
  {
    num: '07',
    title: 'Termination',
    body: `Either party may terminate a project agreement with written notice. Work completed up to the termination date is billable. Deposits are non-refundable after work has commenced. Upon termination, Outframe Studio retains ownership of all uncommissioned work and concepts not included in a final deliverable.`,
  },
  {
    num: '08',
    title: 'Changes to Terms',
    body: `Outframe Studio reserves the right to update these Terms of Service at any time. Changes will be posted on this page with an updated effective date. Continued use of our services after changes constitutes acceptance of the new terms. We encourage you to review this page periodically.`,
  },
]

export default function TermsPage() {
  const pageRef = useRef(null)
  const heroRef = useRef(null)

  useLayoutEffect(() => {
    const page = pageRef.current
    if (!page) return

    const ctx = gsap.context(() => {
      // Hero reveal
      const heroItems = heroRef.current?.querySelectorAll('[data-hero-item]')
      if (heroItems?.length) {
        gsap.fromTo(
          heroItems,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out' }
        )
      }

      // Section rows stagger reveal
      // gsap.fromTo(
      //   '.terms-section-row',
      //   { opacity: 0, y: 24 },
      //   {
      //     opacity: 1,
      //     y: 0,
      //     duration: 0.75,
      //     stagger: 0.07,
      //     ease: 'power3.out',
      //     scrollTrigger: {
      //       trigger: '.terms-section-row',
      //       start: 'top 88%',
      //       toggleActions: 'play none none none',
      //     },
      //   }
      // )
    }, page)

    return () => ctx.revert()
  }, [])

  return (
    <>
      <div
        ref={pageRef}
        className="theme-animate min-h-screen bg-[var(--color-bg)] text-[var(--color-fg)]"
      >
        <div className="mx-auto w-full max-w-[1600px] px-[clamp(1.5rem,5vw,5rem)]">

          {/* ── HERO ── */}
          <section
            ref={heroRef}
            className="relative border-b border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pb-12 pt-28 md:pb-14 md:pt-32"
          >
            <div className="grid grid-cols-1 gap-10 xl:grid-cols-12 xl:items-end">
              <div className="xl:col-span-8">
                <div data-hero-item className="mb-6 flex items-center gap-4">
                  <div className="theme-animate relative hidden md:block">
                    <div className="h-px w-20 bg-[var(--color-accent)]" />
                    <div className="absolute left-0 h-[10px] w-14 bg-[var(--color-accent)] [clip-path:polygon(0_-1px,100%_-1px,calc(100%_-_10px)_100%,10px_100%)]" />
                  </div>
                  <span className="font-display text-[10px] font-black uppercase tracking-[0.28em] text-[var(--color-accent)]">
                    Legal — Terms
                  </span>
                </div>

                <h1
                  data-hero-item
                  className="m-0 max-w-[12ch] font-display text-[clamp(3.4rem,6.2vw,6.8rem)] uppercase leading-[0.86] tracking-[-0.05em] text-[var(--color-fg)]"
                >
                  Terms of
                  <br />
                  <span className="text-[var(--color-accent)]">Service</span>
                </h1>
              </div>

              <div className="xl:col-span-4 xl:pb-2">
                <div data-hero-item className="max-w-[24rem] xl:ml-auto">
                  <div className="mb-4 flex items-center justify-between gap-4 border-b border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pb-4">
                    <span className="font-display text-[10px] font-black uppercase tracking-[0.18em] text-[color:color-mix(in_srgb,var(--color-fg)_42%,transparent)]">
                      Effective
                    </span>
                    <span className="font-display text-[clamp(1.2rem,2vw,1.8rem)] font-black uppercase leading-none tracking-[-0.04em] text-[var(--color-accent)]">
                      2026
                    </span>
                  </div>
                  <p className="font-sans text-[clamp(0.96rem,1vw,1rem)] font-medium leading-[1.9] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_58%,transparent)]">
                    Please read these terms carefully before using Outframe Studio's services. By engaging with us, you agree to the conditions outlined below.
                  </p>
                </div>
              </div>
            </div>

            <div data-hero-item className="mt-10 grid grid-cols-1 gap-4 border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pt-5 md:grid-cols-3">
              <div className="font-display text-[10px] font-black uppercase tracking-[0.18em] text-[color:color-mix(in_srgb,var(--color-fg)_42%,transparent)]">
                Outframe Studio — Legal
              </div>
              <div className="font-display text-[10px] font-black uppercase tracking-[0.18em] text-[color:color-mix(in_srgb,var(--color-fg)_42%,transparent)] md:text-center">
                Binding upon use of services
              </div>
              <div className="font-display text-[10px] font-black uppercase tracking-[0.18em] text-[var(--color-accent)] md:text-right">
                Last updated: June 2026
              </div>
            </div>
          </section>

          {/* ── CONTENT ── */}
          <section className="py-20 md:py-28">
            <div className="mx-auto max-w-[860px]">
              {sections.map((s, i) => (
                <div
                  key={s.num}
                  className={`terms-section-row grid grid-cols-1 gap-6 py-10 md:grid-cols-12 md:gap-10 ${
                    i > 0 ? 'border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)]' : ''
                  }`}
                >
                  {/* Number + Title */}
                  <div className="md:col-span-4">
                    <span className="mb-3 block font-mono text-[10px] font-semibold tracking-[0.22em] text-[var(--color-accent)]">
                      {s.num}
                    </span>
                    <h2 className="m-0 font-display text-[clamp(1.15rem,1.8vw,1.55rem)] uppercase leading-[1.1] tracking-[-0.02em] text-[var(--color-fg)]">
                      {s.title}
                    </h2>
                  </div>

                  {/* Body */}
                  <div className="md:col-span-8">
                    <p className="m-0 font-sans text-[clamp(0.95rem,1.05vw,1.02rem)] font-medium leading-[1.95] tracking-[0.015em] text-[color:color-mix(in_srgb,var(--color-fg)_62%,transparent)]">
                      {s.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── BOTTOM NAV ── */}
          <section className="border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pb-20 pt-10">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <p className="m-0 font-display text-[10px] font-black uppercase tracking-[0.22em] text-[color:color-mix(in_srgb,var(--color-fg)_42%,transparent)]">
                Questions about these terms?{' '}
                <TransitionLink
                  to="/contact"
                  className="text-[var(--color-accent)] hover:underline underline-offset-4 transition-colors"
                >
                  Contact us
                </TransitionLink>
              </p>
              <TransitionLink
                to="/privacy"
                className="font-display text-[10px] font-black uppercase tracking-[0.22em] text-[color:color-mix(in_srgb,var(--color-fg)_42%,transparent)] hover:text-[var(--color-accent)] transition-colors"
              >
                Privacy Policy →
              </TransitionLink>
            </div>
          </section>

        </div>
        <Footer />
      </div>
    </>
  )
}
