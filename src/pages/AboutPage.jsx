import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import TeamSection from '../components/sections/TeamSection'
import AboutFinalCTA from '../components/sections/AboutFinalCTA'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: '4+', label: 'Years of craft' },
  { value: '60+', label: 'Projects shipped' },
  { value: '100%', label: 'Custom code' },
  { value: '∞', label: 'Iterations' },
]

export default function AboutPage() {
  const pageRef = useRef(null)
  const heroRef = useRef(null)
  const statsRef = useRef([])
  const quoteRef = useRef(null)
  const manifestoRef = useRef(null)
  const imageRef = useRef(null)
  const imageOverlayRef = useRef(null)

  statsRef.current = []

  useLayoutEffect(() => {
    const page = pageRef.current
    if (!page) return

    const ctx = gsap.context(() => {
      const heroItems = heroRef.current?.querySelectorAll('[data-hero-item]')
      if (heroItems?.length) {
        gsap.fromTo(
          heroItems,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.08,
            ease: 'power3.out',
          }
        )
      }

      const validStats = statsRef.current.filter(Boolean)
      if (validStats.length) {
        gsap.fromTo(
          validStats,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: validStats[0],
              start: 'top 84%',
              toggleActions: 'play none none none',
            },
          }
        )
      }

      if (quoteRef.current) {
        gsap.fromTo(
          quoteRef.current,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: quoteRef.current,
              start: 'top 78%',
              toggleActions: 'play none none none',
            },
          }
        )
      }

      if (manifestoRef.current) {
        const manifestoItems = manifestoRef.current.querySelectorAll('[data-manifesto-item]')
        gsap.fromTo(
          manifestoItems,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: manifestoRef.current,
              start: 'top 76%',
              toggleActions: 'play none none none',
            },
          }
        )
      }

      const overlay = imageOverlayRef.current
      const img = imageRef.current
      if (overlay && img) {
        gsap.set(overlay, { xPercent: -101 })
        gsap.set(img, { opacity: 0, scale: 1.05 })

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: img,
            start: 'top 74%',
            toggleActions: 'play none none none',
          },
        })

        tl.to(overlay, { xPercent: 0, duration: 0.48, ease: 'power2.inOut' })
          .set(img, { opacity: 1 })
          .to(overlay, { xPercent: 101, duration: 0.56, ease: 'power2.out' })
          .to(img, { scale: 1, duration: 0.78, ease: 'power2.out' }, '-=0.56')
      }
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
          <section className="relative overflow-visible border-b border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pb-12 pt-28 md:pb-14 md:pt-32">
            <div ref={heroRef} className="relative z-10">
              <div className="grid grid-cols-1 gap-10 xl:grid-cols-12 xl:items-end">
                <div className="xl:col-span-8">
                  <div data-hero-item className="mb-6 flex items-center gap-4">
                    <div className="theme-animate relative hidden md:block">
                      <div className="h-px w-20 bg-[var(--color-accent)]" />
                      <div className="absolute left-0  h-[10px] w-14 bg-[var(--color-accent)] [clip-path:polygon(0_-1px,100%_-1px,calc(100%_-_10px)_100%,10px_100%)]" />
                    </div>

                    <span className="font-display text-[10px] font-black uppercase tracking-[0.28em] text-[var(--color-accent)]">
                      02 — Who We Are
                    </span>
                  </div>

                  <h1
                    data-hero-item
                    className="m-0 max-w-[10ch] font-display text-[clamp(3.9rem,7.4vw,8rem)] uppercase leading-[0.84] tracking-[-0.055em] text-[var(--color-fg)]"
                  >
                    Beyond The
                    <br />
                    <span className="text-[var(--color-accent)]">Frame</span>
                  </h1>
                </div>

                <div className="xl:col-span-4 xl:pb-2">
                  <div data-hero-item className="max-w-[24rem] xl:ml-auto">
                    <div className="mb-4 flex items-center justify-between gap-4 border-b border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pb-4">
                      <span className="font-display text-[10px] font-black uppercase tracking-[0.18em] text-[color:color-mix(in_srgb,var(--color-fg)_42%,transparent)]">
                        Studio
                      </span>
                      <span className="font-display text-[clamp(1.15rem,2vw,1.7rem)] font-black uppercase leading-none tracking-[-0.04em] text-[var(--color-accent)]">
                        Since 2021
                      </span>
                    </div>

                    <p className="max-w-[24rem] font-sans text-[clamp(0.96rem,1vw,1rem)] font-medium leading-[1.9] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_58%,transparent)]">
                      Outframe builds digital systems where design, motion, and engineering move with the same intent.
                    </p>
                  </div>
                </div>
              </div>

              <div
                data-hero-item
                className="theme-animate mt-10 grid grid-cols-1 gap-4 border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pt-5 md:grid-cols-3"
              >
                <div className="font-display text-[10px] font-black uppercase tracking-[0.18em] text-[color:color-mix(in_srgb,var(--color-fg)_42%,transparent)]">
                  Design, motion, systems, engineering
                </div>

                <div className="font-display text-[10px] font-black uppercase tracking-[0.18em] text-[color:color-mix(in_srgb,var(--color-fg)_42%,transparent)] md:text-center">
                  Built for clarity, originality, and long-term use
                </div>

                <div className="font-display text-[10px] font-black uppercase tracking-[0.18em] text-[var(--color-accent)] md:text-right">
                  A studio practice in motion
                </div>
              </div>
            </div>
          </section>
        </div>

        <section className="border-b border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] py-8">
          <div className="mx-auto w-full max-w-7xl px-[clamp(1.5rem,6vw,6rem)]">
            <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4 md:gap-x-12">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  ref={(el) => (statsRef.current[i] = el)}
                  className="flex flex-col items-start gap-2"
                >
                  <span className="font-display text-[clamp(2.4rem,4vw,4rem)] leading-none tracking-[-0.04em] text-[var(--color-accent)]">
                    {s.value}
                  </span>
                  <span className="font-display text-[10px] uppercase tracking-[0.2em] text-[color:color-mix(in_srgb,var(--color-fg)_44%,transparent)]">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="mx-auto w-full max-w-7xl px-[clamp(1.5rem,6vw,6rem)]">
          <section className="grid grid-cols-1 gap-14 py-24 md:grid-cols-12 md:gap-12 lg:gap-20">
            <div
              ref={quoteRef}
              className="flex items-start md:col-span-5"
            >
              <div className="max-w-[20rem] border-l border-[var(--color-accent)] pl-5 md:pl-6">
                <div className="mb-3 font-display text-[10px] font-black uppercase tracking-[0.24em] text-[var(--color-accent)]">
                  Studio Note
                </div>
                <p className="m-0 font-display text-[clamp(1.6rem,2.6vw,2.8rem)] uppercase leading-[1] tracking-[-0.03em] text-[var(--color-fg)]">
                  We don’t ship templates.
                  <br />
                  We build authored systems.
                </p>
              </div>
            </div>

            <div
              ref={manifestoRef}
              className="grid grid-cols-1 gap-0 pt-8 md:col-span-7"
            >
              <div data-manifesto-item className="grid grid-cols-1 gap-5 py-6 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-3">
                  <span className="font-display text-[10px] font-black uppercase tracking-[0.22em] text-[var(--color-accent)]">
                    Code first
                  </span>
                </div>
                <div className="md:col-span-9">
                  <p className="m-0 max-w-[38rem] font-sans text-[clamp(1rem,1.1vw,1.08rem)] font-medium leading-[1.9] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_60%,transparent)]">
                    We don’t rely on builders or rigid templates. Everything is designed and developed around the actual needs of the brand, the product, and the user journey.
                  </p>
                </div>
              </div>

              <div data-manifesto-item className="grid grid-cols-1 gap-5 border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] py-6 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-3">
                  <span className="font-display text-[10px] font-black uppercase tracking-[0.22em] text-[var(--color-accent)]">
                    Design with structure
                  </span>
                </div>
                <div className="md:col-span-9">
                  <p className="m-0 max-w-[38rem] font-sans text-[clamp(1rem,1.1vw,1.08rem)] font-medium leading-[1.9] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_60%,transparent)]">
                    Our work lives between clarity and character — strong typography, considered motion, and visual systems that feel specific instead of generic.
                  </p>
                </div>
              </div>

              <div data-manifesto-item className="grid grid-cols-1 gap-5 border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] py-6 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-3">
                  <span className="font-display text-[10px] font-black uppercase tracking-[0.22em] text-[var(--color-accent)]">
                    Built to evolve
                  </span>
                </div>
                <div className="md:col-span-9">
                  <p className="m-0 max-w-[38rem] font-sans text-[clamp(1rem,1.1vw,1.08rem)] font-medium leading-[1.9] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_60%,transparent)]">
                    From websites to full digital products, every system is made to scale, adapt, and stay sharp long after launch.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-1 gap-10 pb-24 md:grid-cols-12 md:items-end">
            <div className="relative md:col-span-8">
              <div className="mb-4 flex items-center gap-4">
                <div className="h-px w-20 bg-[var(--color-accent)]" />
                <div className="absolute left-0 top-[8px] h-[10px] w-14 bg-[var(--color-accent)] [clip-path:polygon(0_-1px,100%_-1px,calc(100%_-_10px)_100%,10px_100%)]" />
                <span className="font-display text-[10px] font-black uppercase tracking-[0.22em] text-[var(--color-accent)]">
                  Beyond the frame, beyond the code
                </span>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[color:color-mix(in_srgb,var(--color-fg)_6%,transparent)]">
                <div
                  ref={imageOverlayRef}
                  className="pointer-events-none absolute inset-0 z-[3] bg-[var(--color-accent)] will-change-transform"
                />
                <img
                  ref={imageRef}
                  src="/bird.jpg"
                  alt="Outframe studio visual"
                  className="h-full w-full object-cover will-change-transform"
                />
              </div>
            </div>

            <div className="md:col-span-4 md:pl-6">
              <div className="pt-6">
                <p className="m-0 max-w-[20rem] font-sans text-[clamp(0.96rem,1vw,1rem)] font-medium leading-[1.9] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_58%,transparent)]">
                  Every detail is shaped to carry brand meaning through layout, interaction, and performance.
                </p>

                <Link
                  to="/contact"
                  className="theme-animate group relative mt-8 inline-flex w-fit items-center gap-4 overflow-hidden bg-[var(--color-accent)] px-8 py-4 font-display text-xs uppercase tracking-[0.18em] text-[var(--color-button-text)] [clip-path:polygon(0_0,100%_0,100%_calc(100%_-_8px),calc(100%_-_8px)_100%,0_100%)] transition-all duration-300 hover:brightness-95 active:scale-[0.98]"
                >
                  <svg
                    className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                  </svg>
                  <span className="translate-y-[0.05em]">Contact Us</span>
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>

      <TeamSection />
      <AboutFinalCTA />
    </>
  )
}