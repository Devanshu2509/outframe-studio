import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import CtaButton from '../components/ui/CtaButton'
import gsap from 'gsap'
import Footer from '../components/sections/Footer'

export default function ContactPage() {
  const heroRef = useRef(null)
  const formRef = useRef(null)
  const contactInfoRef = useRef(null)
  const pageRef = useRef(null)
  const [formState, setFormState] = useState('idle')

  useLayoutEffect(() => {
    const page = pageRef.current
    if (!page) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline()

      tl.fromTo(
        heroRef.current?.querySelectorAll('[data-hero-item]'),
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
        }
      )
        .fromTo(
          contactInfoRef.current,
          { opacity: 0, x: -18 },
          { opacity: 1, x: 0, duration: 0.75, ease: 'power3.out' },
          '-=0.4'
        )
        .fromTo(
          formRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' },
          '-=0.55'
        )
    }, page)

    return () => ctx.revert()
  }, [])

  const timersRef = useRef([])

  useEffect(() => {
    const timers = timersRef.current
    return () => timers.forEach(clearTimeout)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formState === 'submitting') return

    const form = e.currentTarget
    setFormState('submitting')

    timersRef.current.push(
      setTimeout(() => {
        setFormState('success')
        form.reset()

        timersRef.current.push(
          setTimeout(() => {
            setFormState('idle')
          }, 4000)
        )
      }, 1500)
    )
  }

  return (
    <>
    <div ref={pageRef} className="page-shell">
      <div className="page-container">
        <section className="page-hero overflow-visible">
          <div ref={heroRef} className="relative z-10">
            <div className="grid grid-cols-1 gap-10 xl:grid-cols-12 xl:items-end">
              <div className="xl:col-span-8">
                <div data-hero-item className="eyebrow mb-6">
                  <div className="eyebrow-mark">
                    <div className="eyebrow-line" />
                    <div className="eyebrow-notch" />
                  </div>

                  <span className="eyebrow-text">03 — Get In Touch</span>
                </div>

                <h1 data-hero-item className="heading-page heading-page--hero">
                  Start A
                  <br />
                  <span className="text-[var(--color-accent)]">Project</span>
                </h1>
              </div>

              <div className="xl:col-span-4 xl:pb-2">
                <div data-hero-item className="max-w-[24rem] xl:ml-auto">
                  <div className="hero-stat">
                    <span className="hero-stat-label">Response</span>
                    <span className="hero-stat-value">24H</span>
                  </div>

                  <p className="body-copy body-copy--sm max-w-[24rem]">
                    Tell us what you’re building, what stage you’re in, and where you want to go next. We usually reply within 24 hours.
                  </p>
                </div>
              </div>
            </div>

            <div data-hero-item className="hero-meta">
              <div className="hero-meta-item">
                Websites, products, motion-led experiences
              </div>

              <div className="hero-meta-item hero-meta-item--center">
                Clear scope, fast replies, direct communication
              </div>

              <div className="hero-meta-item hero-meta-item--accent">
                Start with the essentials
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="content-wrap--inset">
        <section className="grid grid-cols-1 gap-14 py-16 lg:grid-cols-12 lg:gap-20 lg:py-20">
          <aside
            ref={contactInfoRef}
            className="flex flex-col gap-12 lg:col-span-4"
          >
            <div>
              <div className="label-kicker mb-4">Email</div>
              <a
                href="mailto:hello@outframe.studio"
                className="theme-animate inline-block font-display text-[clamp(1.35rem,2vw,1.5rem)] uppercase leading-[1.05] tracking-[-0.02em] text-[var(--color-fg)] transition-colors duration-300 hover:text-[var(--color-accent)]"
              >
                hello@outframe.studio
              </a>
            </div>

            <div className="border-fade-t pt-6">
              <div className="label-kicker mb-4">Phone</div>
              <a
                href="tel:+5511999999999"
                className="theme-animate inline-block font-sans text-[1rem] font-medium leading-[1.8] tracking-[0.04em] text-[color:color-mix(in_srgb,var(--color-fg)_64%,transparent)] transition-colors duration-300 hover:text-[var(--color-accent)]"
              >
                +55 11 9999-9999
              </a>
            </div>

            <div className="border-fade-t pt-6">
              <div className="label-kicker mb-4">Social</div>
              <div className="flex flex-col gap-3">
                <a
                  href="#"
                  className="w-fit font-sans text-[0.95rem] font-medium uppercase tracking-[0.16em] text-[color:color-mix(in_srgb,var(--color-fg)_64%,transparent)] transition-colors duration-300 hover:text-[var(--color-accent)]"
                >
                  Instagram
                </a>
                <a
                  href="#"
                  className="w-fit font-sans text-[0.95rem] font-medium uppercase tracking-[0.16em] text-[color:color-mix(in_srgb,var(--color-fg)_64%,transparent)] transition-colors duration-300 hover:text-[var(--color-accent)]"
                >
                  Twitter
                </a>
                <a
                  href="#"
                  className="w-fit font-sans text-[0.95rem] font-medium uppercase tracking-[0.16em] text-[color:color-mix(in_srgb,var(--color-fg)_64%,transparent)] transition-colors duration-300 hover:text-[var(--color-accent)]"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="border-fade-t pt-6">
              <div className="label-kicker mb-4">Best Fit</div>
              <p className="m-0 max-w-[20rem] font-sans text-[0.96rem] font-medium leading-[1.9] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_56%,transparent)]">
                Best for websites, web apps, motion-heavy experiences, and custom product design systems.
              </p>
            </div>
          </aside>

          <div ref={formRef} className="lg:col-span-8">
            <div className="border-fade-t pt-2 lg:border-t-0 lg:pt-0">
              <form onSubmit={handleSubmit} className="flex flex-col gap-10">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  <div className="group flex flex-col gap-3">
                    <label
                      htmlFor="name"
                      className="label-field transition-colors group-focus-within:text-[var(--color-accent)]"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder="Your name"
                      className="input-field"
                    />
                  </div>

                  <div className="group flex flex-col gap-3">
                    <label
                      htmlFor="email"
                      className="label-field transition-colors group-focus-within:text-[var(--color-accent)]"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder="you@company.com"
                      className="input-field"
                    />
                  </div>
                </div>

                <div className="group flex flex-col gap-3">
                  <label
                    htmlFor="interest"
                    className="label-field transition-colors group-focus-within:text-[var(--color-accent)]"
                  >
                    Interested In
                  </label>
                  <div className="relative">
                    <select
                      id="interest"
                      name="interest"
                      className="input-field cursor-pointer appearance-none pr-10"
                      defaultValue="web"
                    >
                      <option value="web">Website Development</option>
                      <option value="app">Web Application</option>
                      <option value="branding">Brand Identity</option>
                      <option value="motion">Motion & 3D</option>
                      <option value="other">Other</option>
                    </select>

                    <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[var(--color-fg)]">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6 9l6 6 6-6"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="group flex flex-col gap-3">
                  <label
                    htmlFor="message"
                    className="label-field transition-colors group-focus-within:text-[var(--color-accent)]"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    required
                    placeholder="Tell us about the scope, timeline, goals, and anything else that matters."
                    className="input-field resize-none leading-[1.9]"
                  />
                </div>

                <div className="flex flex-col gap-5 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <CtaButton type="submit" disabled={formState === 'submitting'}>
                    {formState === 'submitting' ? 'Sending...' : 'Send Message'}
                  </CtaButton>

                  <div className="min-h-[1.25rem]">
                    {formState === 'success' && (
                      <span className="label-field text-[var(--color-accent)]">
                        Message sent successfully
                      </span>
                    )}
                  </div>
                </div>
              </form>
            </div>
          </div>
        </section>
      </div>
    </div>
      <Footer />
    </>
  )
}