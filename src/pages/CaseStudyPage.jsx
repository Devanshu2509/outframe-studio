import { useLayoutEffect, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import gsap from 'gsap'
import { projects } from '../data/projects'

export default function CaseStudyPage() {
  const { slug } = useParams()
  const pageRef = useRef(null)
  const heroRef = useRef(null)
  const contentRef = useRef(null)

  const project = projects.find((p) => p.slug === slug)
  const related = projects.filter((p) => p.slug !== slug).slice(0, 3)

  useLayoutEffect(() => {
    const page = pageRef.current
    if (!page || !project) return

    const ctx = gsap.context(() => {
      const heroItems = heroRef.current?.querySelectorAll('[data-hero-item]')
      const contentItems = contentRef.current?.querySelectorAll('[data-content-item]')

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

      if (contentItems?.length) {
        gsap.fromTo(
          contentItems,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.06,
            ease: 'power3.out',
            delay: 0.2,
          }
        )
      }
    }, page)

    return () => ctx.revert()
  }, [project])

  if (!project) {
    return (
      <div className="theme-animate min-h-screen bg-[var(--color-bg)] text-[var(--color-fg)]">
        <div className="mx-auto max-w-7xl px-[clamp(1.5rem,6vw,6rem)] py-32">
          <p className="font-display text-[clamp(2rem,4vw,4rem)] uppercase">Case not found</p>
          <Link
            to="/cases"
            className="mt-6 inline-flex items-center gap-3 font-display text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-accent)]"
          >
            Back to cases
            <span className="h-px w-8 bg-current" />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div
      ref={pageRef}
      className="theme-animate min-h-screen bg-[var(--color-bg)] text-[var(--color-fg)]"
    >
      <div className="mx-auto w-full max-w-7xl px-[clamp(1.5rem,6vw,6rem)]">
        <section ref={heroRef} className="relative overflow-visible pb-14 pt-32">
          <div className="mb-6 flex items-center gap-4">
            <div className="relative hidden md:block">
              <div className="h-px w-20 bg-[var(--color-accent)]" />
              <div className="absolute left-0 top-[6px] h-[10px] w-14 bg-[var(--color-accent)] [clip-path:polygon(0_-1px,100%_-1px,calc(100%_-_10px)_100%,10px_100%)]" />
            </div>

            <span
              data-hero-item
              className="font-display text-[10px] font-black uppercase tracking-[0.28em] text-[var(--color-accent)]"
            >
              {project.id} — Case Study
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <h1
                data-hero-item
                className="m-0 max-w-5xl pr-2 font-display text-[clamp(3.2rem,7vw,7.2rem)] uppercase leading-[0.84] tracking-[-0.055em]"
              >
                {project.title}
              </h1>
            </div>

            <div className="md:col-span-4">
              <p
                data-hero-item
                className="max-w-[24rem] font-sans text-[clamp(0.96rem,1vw,1rem)] font-medium leading-[1.9] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_58%,transparent)]"
              >
                {project.label} · {project.year}
              </p>
            </div>
          </div>

          <div
            data-hero-item
            className="mt-10 overflow-hidden bg-[color:color-mix(in_srgb,var(--color-fg)_4%,transparent)]"
          >
            <img
              src={project.image}
              alt={project.title}
              className="aspect-[16/8] w-full object-cover"
            />
          </div>
        </section>

        <section
          ref={contentRef}
          className="grid grid-cols-1 gap-14 border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] py-14 md:grid-cols-12"
        >
          <div className="md:col-span-4">
            <div data-content-item className="mb-10">
              <div className="mb-3 font-display text-[10px] font-black uppercase tracking-[0.22em] text-[var(--color-accent)]">
                Overview
              </div>
              <p className="m-0 font-sans text-[1rem] font-medium leading-[1.9] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_62%,transparent)]">
                {project.impact}
              </p>
            </div>

            <div data-content-item className="mb-10 border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pt-6">
              <div className="mb-3 font-display text-[10px] font-black uppercase tracking-[0.22em] text-[var(--color-accent)]">
                Deliverables
              </div>
              <div className="flex flex-wrap gap-2">
                {project.deliverables.map((item) => (
                  <span
                    key={item}
                    className="border border-[color:color-mix(in_srgb,var(--color-fg)_14%,transparent)] px-3 py-[5px] font-display text-[9px] font-black uppercase tracking-[0.16em] text-[color:color-mix(in_srgb,var(--color-fg)_48%,transparent)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div data-content-item className="border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pt-6">
              <div className="mb-3 font-display text-[10px] font-black uppercase tracking-[0.22em] text-[var(--color-accent)]">
                Stack
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="border border-[color:color-mix(in_srgb,var(--color-fg)_14%,transparent)] px-3 py-[5px] font-display text-[9px] font-black uppercase tracking-[0.16em] text-[color:color-mix(in_srgb,var(--color-fg)_48%,transparent)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-8">
            <div data-content-item className="grid grid-cols-1 gap-10">
              <div>
                <div className="mb-3 font-display text-[10px] font-black uppercase tracking-[0.22em] text-[var(--color-accent)]">
                  Intro
                </div>
                <p className="m-0 max-w-[46rem] font-sans text-[clamp(1rem,1.1vw,1.08rem)] font-medium leading-[1.95] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_60%,transparent)]">
                  {project.intro}
                </p>
              </div>

              <div className="border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pt-8">
                <div className="mb-3 font-display text-[10px] font-black uppercase tracking-[0.22em] text-[var(--color-accent)]">
                  Challenge
                </div>
                <p className="m-0 max-w-[46rem] font-sans text-[clamp(1rem,1.1vw,1.08rem)] font-medium leading-[1.95] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_60%,transparent)]">
                  {project.challenge}
                </p>
              </div>

              <div className="border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pt-8">
                <div className="mb-3 font-display text-[10px] font-black uppercase tracking-[0.22em] text-[var(--color-accent)]">
                  Approach
                </div>
                <p className="m-0 max-w-[46rem] font-sans text-[clamp(1rem,1.1vw,1.08rem)] font-medium leading-[1.95] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_60%,transparent)]">
                  {project.approach}
                </p>
              </div>

              <div className="border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pt-8">
                <div className="mb-3 font-display text-[10px] font-black uppercase tracking-[0.22em] text-[var(--color-accent)]">
                  Outcome
                </div>
                <p className="m-0 max-w-[46rem] font-sans text-[clamp(1rem,1.1vw,1.08rem)] font-medium leading-[1.95] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_60%,transparent)]">
                  {project.outcome}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] py-16">
          <div className="mb-8 flex items-center justify-between gap-6">
            <div>
              <div className="mb-2 font-display text-[10px] font-black uppercase tracking-[0.22em] text-[var(--color-accent)]">
                Related Work
              </div>
              <p className="m-0 font-sans text-[0.96rem] font-medium leading-[1.8] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_56%,transparent)]">
                More selected projects from the archive.
              </p>
            </div>

            <Link
              to="/cases"
              className="inline-flex items-center gap-3 font-display text-[10px] font-black uppercase tracking-[0.2em] text-[color:color-mix(in_srgb,var(--color-fg)_54%,transparent)] transition-colors duration-300 hover:text-[var(--color-accent)]"
            >
              Back to cases
              <span className="h-px w-8 bg-current" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {related.map((item) => (
              <Link key={item.slug} to={`/cases/${item.slug}`} className="group">
                <div className="relative mb-4 aspect-[4/3] overflow-hidden bg-[color:color-mix(in_srgb,var(--color-fg)_4%,transparent)]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,color-mix(in_srgb,black_58%,transparent),transparent_60%)]" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <div className="mb-2 font-display text-[10px] font-black uppercase tracking-[0.18em] text-[color:color-mix(in_srgb,white_70%,transparent)]">
                      {item.label}
                    </div>
                    <h3 className="m-0 font-display text-[clamp(1.4rem,2vw,2rem)] uppercase leading-[0.96] tracking-[-0.03em] text-white">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <p className="m-0 font-sans text-[0.96rem] font-medium leading-[1.8] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_56%,transparent)]">
                  {item.impact}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}