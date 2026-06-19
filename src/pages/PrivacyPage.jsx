import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Footer from '../components/sections/Footer'
import TransitionLink from '../components/transitions/TransitionLink'

gsap.registerPlugin(ScrollTrigger)

const sections = [
  {
    num: '01',
    title: 'Information We Collect',
    body: `We collect information you provide directly to us — such as your name, email address, company name, and project details when you fill out our contact form or reach out to start a project. We may also collect technical information automatically, including your browser type, IP address, referring URL, and pages visited on our site through standard analytics tools.`,
  },
  {
    num: '02',
    title: 'How We Use Your Information',
    body: `Information collected is used to respond to your enquiries, manage project communications, send project-related updates, and improve our services. We do not sell, trade, or rent your personal information to third parties. We may share information with trusted partners who assist in operating our website or conducting our business, so long as those parties agree to keep this information confidential.`,
  },
  {
    num: '03',
    title: 'Cookies and Analytics',
    body: `Our website may use cookies and similar tracking technologies to enhance your browsing experience and analyse site traffic. Cookies are small data files stored on your device. You can instruct your browser to refuse all cookies or indicate when a cookie is being sent. However, some features of our site may not function properly without cookies.`,
  },
  {
    num: '04',
    title: 'Data Retention',
    body: `We retain personal information for as long as necessary to fulfil the purposes outlined in this policy, or as required by applicable law. Project-related data may be retained for a period following project completion for accounting and legal purposes. You may request deletion of your personal data at any time by contacting us directly.`,
  },
  {
    num: '05',
    title: 'Your Rights',
    body: `You have the right to access, correct, or delete personal information we hold about you. You may also object to or restrict certain processing activities, and request portability of your data where applicable. To exercise any of these rights, please contact us at the address provided below. We will respond to your request within 30 days.`,
  },
  {
    num: '06',
    title: 'Third-Party Services',
    body: `Our website may contain links to third-party websites or integrate third-party services (such as analytics platforms or communication tools). We are not responsible for the privacy practices of these services and encourage you to review their respective privacy policies. Our inclusion of a link does not imply endorsement of the site or its privacy practices.`,
  },
  {
    num: '07',
    title: 'Security',
    body: `We take reasonable technical and organisational measures to protect personal information from unauthorised access, disclosure, alteration, or destruction. However, no method of transmission over the internet is 100% secure. While we strive to protect your data, we cannot guarantee its absolute security.`,
  },
  {
    num: '08',
    title: 'Changes to This Policy',
    body: `Outframe Studio reserves the right to update this Privacy Policy at any time. Changes will be posted on this page with an updated effective date. We encourage you to review this page periodically. Your continued use of our site following any changes constitutes your acceptance of the new policy.`,
  },
]

export default function PrivacyPage() {
  const pageRef = useRef(null)
  const heroRef = useRef(null)

  useLayoutEffect(() => {
    const page = pageRef.current
    if (!page) return

    const ctx = gsap.context(() => {
      const heroItems = heroRef.current?.querySelectorAll('[data-hero-item]')
      if (heroItems?.length) {
        gsap.fromTo(
          heroItems,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out' }
        )
      }

      // gsap.fromTo(
      //   '.privacy-section-row',
      //   { opacity: 0, y: 24 },
      //   {
      //     opacity: 1,
      //     y: 0,
      //     duration: 0.75,
      //     stagger: 0.07,
      //     ease: 'power3.out',
      //     scrollTrigger: {
      //       trigger: '.privacy-section-row',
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
                    Legal — Privacy
                  </span>
                </div>

                <h1
                  data-hero-item
                  className="m-0 max-w-[12ch] font-display text-[clamp(3.4rem,6.2vw,6.8rem)] uppercase leading-[0.86] tracking-[-0.05em] text-[var(--color-fg)]"
                >
                  Privacy
                  <br />
                  <span className="text-[var(--color-accent)]">Policy</span>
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
                    Your privacy matters to us. This policy outlines what information we collect, how we use it, and the choices available to you regarding your personal data.
                  </p>
                </div>
              </div>
            </div>

            <div data-hero-item className="mt-10 grid grid-cols-1 gap-4 border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pt-5 md:grid-cols-3">
              <div className="font-display text-[10px] font-black uppercase tracking-[0.18em] text-[color:color-mix(in_srgb,var(--color-fg)_42%,transparent)]">
                Outframe Studio — Legal
              </div>
              <div className="font-display text-[10px] font-black uppercase tracking-[0.18em] text-[color:color-mix(in_srgb,var(--color-fg)_42%,transparent)] md:text-center">
                GDPR & data protection aligned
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
                  className={`privacy-section-row grid grid-cols-1 gap-6 py-10 md:grid-cols-12 md:gap-10 ${
                    i > 0 ? 'border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)]' : ''
                  }`}
                >
                  <div className="md:col-span-4">
                    <span className="mb-3 block font-mono text-[10px] font-semibold tracking-[0.22em] text-[var(--color-accent)]">
                      {s.num}
                    </span>
                    <h2 className="m-0 font-display text-[clamp(1.15rem,1.8vw,1.55rem)] uppercase leading-[1.1] tracking-[-0.02em] text-[var(--color-fg)]">
                      {s.title}
                    </h2>
                  </div>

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
                Privacy questions?{' '}
                <TransitionLink
                  to="/contact"
                  className="text-[var(--color-accent)] hover:underline underline-offset-4 transition-colors"
                >
                  Contact us
                </TransitionLink>
              </p>
              <TransitionLink
                to="/terms"
                className="font-display text-[10px] font-black uppercase tracking-[0.22em] text-[color:color-mix(in_srgb,var(--color-fg)_42%,transparent)] hover:text-[var(--color-accent)] transition-colors"
              >
                Terms of Service →
              </TransitionLink>
            </div>
          </section>

        </div>
        <Footer />
      </div>
    </>
  )
}
