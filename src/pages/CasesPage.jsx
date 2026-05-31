import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '../data/projects'

gsap.registerPlugin(ScrollTrigger)

export default function CasesPage() {
  const [activeFilter, setActiveFilter] = useState('All')
  const pageRef = useRef(null)
  const heroRef = useRef(null)
  const featuredRef = useRef(null)
  const gridRef = useRef(null)
  const cardRefs = useRef([])

  const filters = ['All', 'Web', 'App', 'Motion', '3D']
  const featuredProject = projects.find((p) => p.featured) || projects[0]

  const filteredProjects = useMemo(() => {
    const secondary = projects.filter((p) => p.id !== featuredProject.id)
    if (activeFilter === 'All') return secondary
    return secondary.filter((p) => p.category === activeFilter)
  }, [activeFilter, featuredProject.id])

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

      if (featuredRef.current) {
        gsap.fromTo(
          featuredRef.current,
          { opacity: 0, y: 34 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: featuredRef.current,
              start: 'top 82%',
              toggleActions: 'play none none none',
            },
          }
        )
      }

      const validCards = cardRefs.current.filter(Boolean)
      if (validCards.length && gridRef.current) {
        gsap.fromTo(
          validCards,
          { opacity: 0, y: 34 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 84%',
              toggleActions: 'play none none none',
            },
          }
        )
      }
    }, page)

    return () => ctx.revert()
  }, [])

  useLayoutEffect(() => {
    const validCards = cardRefs.current.filter(Boolean)
    if (!validCards.length) return

    gsap.fromTo(
      validCards,
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        stagger: 0.05,
        ease: 'power2.out',
      }
    )
  }, [activeFilter])

  return (
    <div
      ref={pageRef}
      className="theme-animate min-h-screen bg-[var(--color-bg)] text-[var(--color-fg)]"
    >
      <div className="mx-auto w-full max-w-7xl px-[clamp(1.5rem,6vw,6rem)]">
        <section className="relative overflow-visible pb-16 pt-32 md:pb-20">
          <div className="pointer-events-none absolute right-[-2rem] top-1/2 -translate-y-1/2 select-none whitespace-nowrap font-display text-[clamp(7rem,18vw,20rem)] font-black uppercase leading-none text-[color:color-mix(in_srgb,var(--color-fg)_3%,transparent)]">
            CASES
          </div>

          <div ref={heroRef} className="relative z-10 max-w-6xl">
            <div data-hero-item className="mb-6 flex items-center gap-4">
              <div className="relative hidden md:block">
                <div className="h-px w-20 bg-[var(--color-accent)]" />
                <div className="absolute left-0 top-[6px] h-[10px] w-14 bg-[var(--color-accent)] [clip-path:polygon(0_-1px,100%_-1px,calc(100%_-_10px)_100%,10px_100%)]" />
              </div>

              <span className="font-display text-[10px] font-black uppercase tracking-[0.28em] text-[var(--color-accent)]">
                04 — Selected Work
              </span>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
              <div className="md:col-span-8">
                <h1
                  data-hero-item
                  className="m-0 max-w-5xl pr-2 font-display text-[clamp(3.7rem,7.6vw,8rem)] uppercase leading-[0.84] tracking-[-0.055em] text-[var(--color-fg)]"
                >
                  Selected
                  <br />
                  <span className="text-[var(--color-accent)]">Cases</span>
                </h1>
              </div>

              <div className="md:col-span-4">
                <p
                  data-hero-item
                  className="max-w-[24rem] font-sans text-[clamp(0.96rem,1vw,1rem)] font-medium leading-[1.9] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_58%,transparent)]"
                >
                  A curated selection of brand systems, digital products, and immersive web experiences built with clarity and intent.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          ref={featuredRef}
          className="grid grid-cols-1 gap-10 border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] py-14 md:grid-cols-12 md:items-end md:gap-10"
        >
          <Link
            to={`/cases/${featuredProject.slug}`}
            className="group relative overflow-hidden md:col-span-7"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[color:color-mix(in_srgb,var(--color-fg)_5%,transparent)]">
              <img
                src={featuredProject.image}
                alt={featuredProject.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />

              <div className="absolute inset-0 bg-[linear-gradient(to_top,color-mix(in_srgb,black_55%,transparent),transparent_55%)]" />

              <div className="absolute left-5 top-5 font-display text-[10px] font-black uppercase tracking-[0.22em] text-[var(--color-accent)]">
                Featured Case
              </div>

              <div className="absolute right-5 top-5 bg-[color:color-mix(in_srgb,var(--color-bg)_84%,transparent)] px-3 py-1 font-display text-[10px] font-black uppercase tracking-[0.18em] text-[var(--color-fg)] backdrop-blur-sm">
                {featuredProject.year}
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <div className="mb-3 font-display text-[10px] font-black uppercase tracking-[0.22em] text-[color:color-mix(in_srgb,white_72%,transparent)]">
                  {featuredProject.label}
                </div>
                <h2 className="m-0 max-w-[10ch] font-display text-[clamp(2rem,4vw,4rem)] uppercase leading-[0.9] tracking-[-0.045em] text-white">
                  {featuredProject.title}
                </h2>
              </div>
            </div>
          </Link>

          <div className="md:col-span-5">
            <div className="mb-4 font-display text-[10px] font-black uppercase tracking-[0.22em] text-[var(--color-accent)]">
              Overview
            </div>

            <p className="m-0 max-w-[34rem] font-sans text-[clamp(1rem,1.08vw,1.08rem)] font-medium leading-[1.9] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_62%,transparent)]">
              {featuredProject.impact}
            </p>

            <p className="mt-6 max-w-[34rem] font-sans text-[0.98rem] font-medium leading-[1.9] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_54%,transparent)]">
              {featuredProject.desc}
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {featuredProject.tech.map((t) => (
                <span
                  key={t}
                  className="border border-[color:color-mix(in_srgb,var(--color-fg)_14%,transparent)] px-3 py-[5px] font-display text-[9px] font-black uppercase tracking-[0.16em] text-[color:color-mix(in_srgb,var(--color-fg)_48%,transparent)]"
                >
                  {t}
                </span>
              ))}
            </div>

            <Link
              to={`/cases/${featuredProject.slug}`}
              className="theme-animate group relative mt-10 inline-flex w-fit items-center gap-4 overflow-hidden bg-[var(--color-accent)] px-8 py-4 font-display text-xs uppercase tracking-[0.18em] text-[var(--color-button-text)] [clip-path:polygon(0_0,100%_0,100%_calc(100%_-_8px),calc(100%_-_8px)_100%,0_100%)] transition-all duration-300 hover:brightness-95 active:scale-[0.98]"
            >
              <span className="translate-y-[0.05em]">View Case Study</span>
              <svg
                className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
              </svg>
            </Link>
          </div>
        </section>

        <section className="pb-20 pt-6">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-6">
            <div>
              <div className="mb-2 font-display text-[10px] font-black uppercase tracking-[0.22em] text-[var(--color-accent)]">
                Archive
              </div>
              <p className="m-0 font-sans text-[0.96rem] font-medium leading-[1.8] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_56%,transparent)]">
                A broader selection of product, brand, and interactive work.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`font-display text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 ${
                    activeFilter === f
                      ? 'text-[var(--color-accent)]'
                      : 'text-[color:color-mix(in_srgb,var(--color-fg)_46%,transparent)] hover:text-[var(--color-fg)]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div
            ref={gridRef}
            className="grid grid-cols-1 gap-x-8 gap-y-12 border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pt-10 md:grid-cols-2 xl:grid-cols-3"
          >
            {filteredProjects.map((p, i) => (
              <article
                key={p.id}
                ref={(el) => (cardRefs.current[i] = el)}
                className="group flex flex-col"
              >
                <Link
                  to={`/cases/${p.slug}`}
                  className="relative mb-5 block aspect-[4/3] w-full overflow-hidden bg-[color:color-mix(in_srgb,var(--color-fg)_4%,transparent)]"
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />

                  <div className="absolute inset-0 bg-[linear-gradient(to_top,color-mix(in_srgb,black_58%,transparent),transparent_60%)] opacity-90 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="absolute left-4 top-4 font-display text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-accent)]">
                    {p.id}
                  </div>

                  <div className="absolute right-4 top-4 bg-[color:color-mix(in_srgb,var(--color-bg)_84%,transparent)] px-3 py-1 font-display text-[9px] font-black uppercase tracking-[0.18em] text-[var(--color-fg)] backdrop-blur-sm">
                    {p.year}
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <div className="mb-2 font-display text-[10px] font-black uppercase tracking-[0.18em] text-[color:color-mix(in_srgb,white_70%,transparent)]">
                      {p.label}
                    </div>
                    <h3 className="m-0 font-display text-[clamp(1.4rem,2vw,2rem)] uppercase leading-[0.96] tracking-[-0.03em] text-white">
                      {p.title}
                    </h3>
                  </div>
                </Link>

                <p className="m-0 mb-5 flex-1 font-sans text-[0.96rem] font-medium leading-[1.85] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_56%,transparent)]">
                  {p.impact}
                </p>

                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="border border-[color:color-mix(in_srgb,var(--color-fg)_14%,transparent)] px-3 py-[4px] font-display text-[9px] font-black uppercase tracking-[0.16em] text-[color:color-mix(in_srgb,var(--color-fg)_46%,transparent)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <Link
                  to={`/cases/${p.slug}`}
                  className="mt-6 inline-flex w-fit items-center gap-3 font-display text-[10px] font-black uppercase tracking-[0.2em] text-[color:color-mix(in_srgb,var(--color-fg)_54%,transparent)] transition-colors duration-300 hover:text-[var(--color-accent)]"
                >
                  View Case
                  <span className="h-px w-8 bg-current" />
                </Link>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}