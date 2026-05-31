import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const serviceList = [
  {
    num: '01',
    title: 'Website Development',
    short: 'Fast, conversion-led websites',
    desc: 'Pixel-perfect, performant websites built with React, Next.js, and modern frameworks.',
    tags: ['React', 'Next.js', 'GSAP'],
  },
  {
    num: '02',
    title: 'Web Applications',
    short: 'Scalable product systems',
    desc: 'Complex SaaS platforms, dashboards, and internal tools with clean architecture.',
    tags: ['TypeScript', 'Supabase', 'PostgreSQL'],
  },
  {
    num: '03',
    title: 'UI/UX Design',
    short: 'Identity through interface',
    desc: 'Design systems and interactive prototypes aligned with brand and product clarity.',
    tags: ['Figma', 'Motion', 'Systems'],
  },
  {
    num: '04',
    title: 'Motion & 3D',
    short: 'Depth, rhythm, immersion',
    desc: 'WebGL scenes, shader animation, and interaction design that makes digital experiences memorable.',
    tags: ['Three.js', 'WebGL', 'GLSL'],
  },
]

export default function ServicesPage() {
  const [activeIndex, setActiveIndex] = useState(0)
  const pageRef = useRef(null)
  const heroRef = useRef(null)
  const rowsRef = useRef([])

  rowsRef.current = []

  useLayoutEffect(() => {
    const page = pageRef.current
    if (!page) return

    const ctx = gsap.context(() => {
      const heroItems = heroRef.current?.querySelectorAll('[data-hero-item]')

      if (heroItems?.length) {
        gsap.fromTo(
          heroItems,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.08,
            ease: 'power3.out',
          }
        )
      }

      const validRows = rowsRef.current.filter(Boolean)

      if (validRows.length) {
        gsap.fromTo(
          validRows,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: validRows[0],
              start: 'top 82%',
              toggleActions: 'play none none none',
            },
          }
        )
      }
    }, page)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={pageRef}
      className="theme-animate min-h-screen bg-[var(--color-bg)] text-[var(--color-fg)]"
    >
      <div className="mx-auto w-full max-w-[1600px] px-[clamp(1.5rem,5vw,5rem)] py-24 md:py-28">
        <section
          ref={heroRef}
          className="theme-animate relative border-b border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pb-10 md:pb-12"
        >
          <div className="grid grid-cols-1 gap-10 xl:grid-cols-12 xl:items-end">
            <div className="xl:col-span-8">
              <div data-hero-item className="mb-6 flex items-center gap-4">
                <div className="theme-animate relative hidden md:block">
                  <div className="h-px w-20 bg-[var(--color-accent)]" />
                  <div className="absolute left-0  h-[10px] w-14 bg-[var(--color-accent)] [clip-path:polygon(0_-1px,100%_-1px,calc(100%_-_10px)_100%,10px_100%)]" />
                </div>

                <span className="font-display text-[10px] font-black uppercase tracking-[0.28em] text-[var(--color-accent)]">
                  01 — Services
                </span>
              </div>

              <h1
                data-hero-item
                className="m-0 max-w-[9ch] font-display text-[clamp(3.8rem,7vw,7.6rem)] uppercase leading-[0.84] tracking-[-0.055em]"
              >
                Less Noise.
                <br />
                <span className="text-[var(--color-accent)]">More Intent.</span>
              </h1>
            </div>

            <div className="xl:col-span-4 xl:pb-2">
              <div
                data-hero-item
                className="max-w-[24rem] xl:ml-auto"
              >
                <div className="mb-4 flex items-center justify-between gap-4 border-b border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pb-4">
                  <span className="font-display text-[10px] font-black uppercase tracking-[0.18em] text-[color:color-mix(in_srgb,var(--color-fg)_42%,transparent)]">
                    Capabilities
                  </span>
                  <span className="font-display text-[clamp(1.2rem,2vw,1.8rem)] font-black uppercase leading-none tracking-[-0.04em] text-[var(--color-accent)]">
                    04
                  </span>
                </div>

                <p className="font-sans text-[0.96rem] font-medium leading-[1.9] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_56%,transparent)]">
                  A focused set of capabilities for founders and brands that need clarity,
                  stronger systems, and high-performance digital experiences.
                </p>
              </div>
            </div>
          </div>

          <div
            data-hero-item
            className="theme-animate mt-10 grid grid-cols-1 gap-4 border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pt-5 md:grid-cols-3"
          >
            <div className="font-display text-[10px] font-black uppercase tracking-[0.18em] text-[color:color-mix(in_srgb,var(--color-fg)_42%,transparent)]">
              Strategy, design, build, motion
            </div>

            <div className="font-display text-[10px] font-black uppercase tracking-[0.18em] text-[color:color-mix(in_srgb,var(--color-fg)_42%,transparent)] md:text-center">
              Websites · Products · Systems · Interactive Experiences
            </div>

            <div className="font-display text-[10px] font-black uppercase tracking-[0.18em] text-[var(--color-accent)] md:text-right">
              Selected capabilities below
            </div>
          </div>
        </section>

        <section className="border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)]">
          {serviceList.map((service, index) => {
            const active = activeIndex === index

            return (
              <article
                key={service.num}
                ref={(el) => (rowsRef.current[index] = el)}
                onMouseEnter={() => setActiveIndex(index)}
                className="group relative cursor-pointer border-b border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] py-8 transition-colors duration-200 hover:bg-[color:color-mix(in_srgb,var(--color-fg)_3%,transparent)] md:py-10"
              >
                <div
                  className={`pointer-events-none absolute left-0 top-0 h-px w-full origin-left bg-[var(--color-accent)] transition-transform duration-200 ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />

                <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-start md:gap-8">
                  <div className="md:col-span-1">
                    <div
                      className={`font-display text-[11px] font-black uppercase tracking-[0.24em] transition-colors duration-200 ${
                        active
                          ? 'text-[var(--color-accent)]'
                          : 'text-[color:color-mix(in_srgb,var(--color-accent)_76%,transparent)]'
                      }`}
                    >
                      {service.num}
                    </div>
                  </div>

                  <div className="md:col-span-5">
                    <h2
                      className={`m-0 font-display text-[clamp(2rem,3.8vw,3.8rem)] uppercase leading-[0.9] tracking-[-0.04em] transition-colors duration-200 ${
                        active
                          ? 'text-[var(--color-fg)]'
                          : 'text-[color:color-mix(in_srgb,var(--color-fg)_82%,transparent)]'
                      }`}
                    >
                      {service.title}
                    </h2>
                  </div>

                  <div className="md:col-span-3 md:pt-2">
                    <p
                      className={`m-0 font-display text-[10px] font-bold uppercase tracking-[0.2em] transition-colors duration-200 ${
                        active
                          ? 'text-[color:color-mix(in_srgb,var(--color-fg)_58%,transparent)]'
                          : 'text-[color:color-mix(in_srgb,var(--color-fg)_40%,transparent)]'
                      }`}
                    >
                      {service.short}
                    </p>
                  </div>

                  <div className="md:col-span-3 md:pt-1">
                    <div
                      className={`overflow-hidden transition-all duration-250 ${
                        active ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0 md:max-h-40 md:opacity-20'
                      }`}
                    >
                      <p className="m-0 mb-4 max-w-[24rem] font-sans text-[0.95rem] font-medium leading-[1.8] tracking-[0.04em] text-[color:color-mix(in_srgb,var(--color-fg)_56%,transparent)]">
                        {service.desc}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {service.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`border px-3 py-[4px] font-display text-[9px] uppercase tracking-[0.18em] transition-all duration-200 ${
                              active
                                ? 'border-[color:color-mix(in_srgb,var(--color-accent)_24%,transparent)] text-[color:color-mix(in_srgb,var(--color-fg)_62%,transparent)]'
                                : 'border-[color:color-mix(in_srgb,var(--color-fg)_14%,transparent)] text-[color:color-mix(in_srgb,var(--color-fg)_54%,transparent)]'
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </section>

        <section className="pt-16 md:pt-20">
          <div className="flex flex-wrap items-center justify-between gap-8 border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pt-10">
            <p className="m-0 max-w-[14ch] font-display text-[clamp(1.5rem,2.6vw,2.6rem)] uppercase leading-[0.95] tracking-[-0.02em] text-[var(--color-fg)]">
              Ready to build with clarity?
            </p>

            <Link
              to="/contact"
              className="theme-animate group relative inline-flex items-center gap-4 overflow-hidden bg-[var(--color-accent)] px-8 py-4 font-display text-xs uppercase tracking-[0.18em] text-[var(--color-button-text)] [clip-path:polygon(0_0,100%_0,100%_calc(100%_-_8px),calc(100%_-_8px)_100%,0_100%)] transition-all duration-300 hover:brightness-95 active:scale-[0.98]"
            >
              <span className="translate-y-[0.05em]">Start a Project</span>
              <svg
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                />
              </svg>
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}