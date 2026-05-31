import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'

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

  const handleSubmit = (e) => {
    e.preventDefault()
    setFormState('submitting')

    setTimeout(() => {
      setFormState('success')
      e.target.reset()

      setTimeout(() => {
        setFormState('idle')
      }, 4000)
    }, 1500)
  }

  return (
    <div
      ref={pageRef}
      className="theme-animate min-h-screen bg-[var(--color-bg)] text-[var(--color-fg)]"
    >
      <div className="mx-auto w-full max-w-[1600px] px-[clamp(1.5rem,5vw,5rem)]">
        <section className="relative overflow-visible border-b border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pb-12 pt-28 md:pb-14 md:pt-32">
          <div ref={heroRef} className="relative z-10">
            <div className="grid grid-cols-1 gap-10 xl:grid-cols-12 xl:items-end">
              <div className="xl:col-span-8">
                <div data-hero-item className="mb-6 flex items-center gap-4">
                  <div className="relative hidden md:block">
                    <div className="h-px w-20 bg-[var(--color-accent)]" />
                    <div className="absolute left-0  h-[10px] w-14 bg-[var(--color-accent)] [clip-path:polygon(0_-1px,100%_-1px,calc(100%_-_10px)_100%,10px_100%)]" />
                  </div>

                  <span className="font-display text-[10px] font-black uppercase tracking-[0.28em] text-[var(--color-accent)]">
                    03 — Get In Touch
                  </span>
                </div>

                <h1
                  data-hero-item
                  className="m-0 max-w-[9ch] font-display text-[clamp(3.9rem,7.4vw,8rem)] uppercase leading-[0.84] tracking-[-0.055em] text-[var(--color-fg)]"
                >
                  Start A
                  <br />
                  <span className="text-[var(--color-accent)]">Project</span>
                </h1>
              </div>

              <div className="xl:col-span-4 xl:pb-2">
                <div data-hero-item className="max-w-[24rem] xl:ml-auto">
                  <div className="mb-4 flex items-center justify-between gap-4 border-b border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pb-4">
                    <span className="font-display text-[10px] font-black uppercase tracking-[0.18em] text-[color:color-mix(in_srgb,var(--color-fg)_42%,transparent)]">
                      Response
                    </span>
                    <span className="font-display text-[clamp(1.15rem,2vw,1.7rem)] font-black uppercase leading-none tracking-[-0.04em] text-[var(--color-accent)]">
                      24H
                    </span>
                  </div>

                  <p className="max-w-[24rem] font-sans text-[clamp(0.96rem,1vw,1rem)] font-medium leading-[1.9] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_58%,transparent)]">
                    Tell us what you’re building, what stage you’re in, and where you want to go next. We usually reply within 24 hours.
                  </p>
                </div>
              </div>
            </div>

            <div
              data-hero-item
              className="theme-animate mt-10 grid grid-cols-1 gap-4 border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pt-5 md:grid-cols-3"
            >
              <div className="font-display text-[10px] font-black uppercase tracking-[0.18em] text-[color:color-mix(in_srgb,var(--color-fg)_42%,transparent)]">
                Websites, products, motion-led experiences
              </div>

              <div className="font-display text-[10px] font-black uppercase tracking-[0.18em] text-[color:color-mix(in_srgb,var(--color-fg)_42%,transparent)] md:text-center">
                Clear scope, fast replies, direct communication
              </div>

              <div className="font-display text-[10px] font-black uppercase tracking-[0.18em] text-[var(--color-accent)] md:text-right">
                Start with the essentials
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="mx-auto w-full max-w-7xl px-[clamp(1.5rem,6vw,6rem)]">
        <section className="grid grid-cols-1 gap-14 py-16 lg:grid-cols-12 lg:gap-20 lg:py-20">
          <aside
            ref={contactInfoRef}
            className="flex flex-col gap-12 lg:col-span-4"
          >
            <div>
              <div className="mb-4 font-display text-[10px] font-black uppercase tracking-[0.22em] text-[var(--color-accent)]">
                Email
              </div>
              <a
                href="mailto:hello@outframe.studio"
                className="theme-animate inline-block font-display text-[clamp(1.35rem,2vw,1.9rem)] uppercase leading-[1.05] tracking-[-0.02em] text-[var(--color-fg)] transition-colors duration-300 hover:text-[var(--color-accent)]"
              >
                hello@outframe.studio
              </a>
            </div>

            <div className="border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pt-6">
              <div className="mb-4 font-display text-[10px] font-black uppercase tracking-[0.22em] text-[var(--color-accent)]">
                Phone
              </div>
              <a
                href="tel:+5511999999999"
                className="theme-animate inline-block font-sans text-[1rem] font-medium leading-[1.8] tracking-[0.04em] text-[color:color-mix(in_srgb,var(--color-fg)_64%,transparent)] transition-colors duration-300 hover:text-[var(--color-accent)]"
              >
                +55 11 9999-9999
              </a>
            </div>

            <div className="border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pt-6">
              <div className="mb-4 font-display text-[10px] font-black uppercase tracking-[0.22em] text-[var(--color-accent)]">
                Social
              </div>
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

            <div className="border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pt-6">
              <div className="mb-4 font-display text-[10px] font-black uppercase tracking-[0.22em] text-[var(--color-accent)]">
                Best Fit
              </div>
              <p className="m-0 max-w-[20rem] font-sans text-[0.96rem] font-medium leading-[1.9] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_56%,transparent)]">
                Best for websites, web apps, motion-heavy experiences, and custom product design systems.
              </p>
            </div>
          </aside>

          <div ref={formRef} className="lg:col-span-8">
            <div className="border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pt-2 lg:border-t-0 lg:pt-0">
              <form onSubmit={handleSubmit} className="flex flex-col gap-10">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  <div className="group flex flex-col gap-3">
                    <label
                      htmlFor="name"
                      className="font-display text-[10px] font-black uppercase tracking-[0.2em] text-[color:color-mix(in_srgb,var(--color-fg)_46%,transparent)] transition-colors group-focus-within:text-[var(--color-accent)]"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder="Your name"
                      className="theme-animate w-full border-0 border-b border-[color:color-mix(in_srgb,var(--color-fg)_16%,transparent)] bg-transparent py-4 font-sans text-[1.05rem] font-medium text-[var(--color-fg)] outline-none placeholder:text-[color:color-mix(in_srgb,var(--color-fg)_28%,transparent)] transition-colors focus:border-[var(--color-accent)]"
                    />
                  </div>

                  <div className="group flex flex-col gap-3">
                    <label
                      htmlFor="email"
                      className="font-display text-[10px] font-black uppercase tracking-[0.2em] text-[color:color-mix(in_srgb,var(--color-fg)_46%,transparent)] transition-colors group-focus-within:text-[var(--color-accent)]"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder="you@company.com"
                      className="theme-animate w-full border-0 border-b border-[color:color-mix(in_srgb,var(--color-fg)_16%,transparent)] bg-transparent py-4 font-sans text-[1.05rem] font-medium text-[var(--color-fg)] outline-none placeholder:text-[color:color-mix(in_srgb,var(--color-fg)_28%,transparent)] transition-colors focus:border-[var(--color-accent)]"
                    />
                  </div>
                </div>

                <div className="group flex flex-col gap-3">
                  <label
                    htmlFor="interest"
                    className="font-display text-[10px] font-black uppercase tracking-[0.2em] text-[color:color-mix(in_srgb,var(--color-fg)_46%,transparent)] transition-colors group-focus-within:text-[var(--color-accent)]"
                  >
                    Interested In
                  </label>
                  <div className="relative">
                    <select
                      id="interest"
                      name="interest"
                      className="theme-animate w-full cursor-pointer appearance-none border-0 border-b border-[color:color-mix(in_srgb,var(--color-fg)_16%,transparent)] bg-transparent py-4 pr-10 font-sans text-[1.05rem] font-medium text-[var(--color-fg)] outline-none transition-colors focus:border-[var(--color-accent)]"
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
                    className="font-display text-[10px] font-black uppercase tracking-[0.2em] text-[color:color-mix(in_srgb,var(--color-fg)_46%,transparent)] transition-colors group-focus-within:text-[var(--color-accent)]"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    required
                    placeholder="Tell us about the scope, timeline, goals, and anything else that matters."
                    className="theme-animate w-full resize-none border-0 border-b border-[color:color-mix(in_srgb,var(--color-fg)_16%,transparent)] bg-transparent py-4 font-sans text-[1.05rem] font-medium leading-[1.9] text-[var(--color-fg)] outline-none placeholder:text-[color:color-mix(in_srgb,var(--color-fg)_28%,transparent)] transition-colors focus:border-[var(--color-accent)]"
                  />
                </div>

                <div className="flex flex-col gap-5 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={formState === 'submitting'}
                    className="theme-animate group relative inline-flex w-fit items-center gap-4 overflow-hidden bg-[var(--color-accent)] px-10 py-5 font-display text-sm uppercase tracking-[0.18em] text-[var(--color-button-text)] [clip-path:polygon(0_0,100%_0,100%_calc(100%_-_8px),calc(100%_-_8px)_100%,0_100%)] transition-all duration-300 hover:brightness-95 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    <span className="translate-y-[0.05em]">
                      {formState === 'submitting' ? 'Sending...' : 'Send Message'}
                    </span>
                    <svg
                      className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                    </svg>
                  </button>

                  <div className="min-h-[1.25rem]">
                    {formState === 'success' && (
                      <span className="font-display text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-accent)]">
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
  )
}