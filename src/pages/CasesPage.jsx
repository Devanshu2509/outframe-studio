import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '../data/projects'

gsap.registerPlugin(ScrollTrigger)

export default function CasesPage() {
  const pageRef = useRef(null)
  const heroRef = useRef(null)
  const horizontalRef = useRef(null)
  const trackRef = useRef(null)
  const panelRefs = useRef([])

  panelRefs.current = []

  useLayoutEffect(() => {
    const page = pageRef.current
    if (!page) return

    const ctx = gsap.context(() => {
      const heroItems = heroRef.current?.querySelectorAll('[data-hero-item]')
      if (!heroItems?.length) return

      gsap.fromTo(
        heroItems,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
        }
      )
    }, page)

    return () => ctx.revert()
  }, [])

  useLayoutEffect(() => {
    const page = pageRef.current
    const horizontal = horizontalRef.current
    const track = trackRef.current
    if (!page || !horizontal || !track || !projects.length) return

    const mm = gsap.matchMedia()

    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(
          [
            '[data-mobile-panel]',
            '[data-panel-overlay]',
            '[data-panel-image]',
          ],
          { clearProps: 'all', opacity: 1 }
        )
      })

      mm.add('(max-width: 1023px)', () => {
        const mobilePanels = page.querySelectorAll('[data-mobile-panel]')

        if (mobilePanels?.length) {
          ScrollTrigger.batch(mobilePanels, {
            start: 'top 90%',
            once: true,
            onEnter: (batch) =>
              gsap.fromTo(
                batch,
                { opacity: 0, y: 18 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.6,
                  stagger: 0.06,
                  ease: 'power3.out',
                  clearProps: 'opacity,transform',
                }
              ),
          })
        }
      })

      mm.add('(min-width: 1024px)', () => {
        const panels = panelRefs.current.filter(Boolean)
        if (!panels.length) return

        gsap.set(track, { x: 0 })

        const getDistance = () =>
          Math.max(0, track.scrollWidth - horizontal.clientWidth)

        const scrollTween = gsap.to(track, {
          x: () => -getDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: horizontal,
            start: 'top top',
            end: () => `+=${getDistance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        })

        panels.forEach((panel) => {
          const image = panel.querySelector('[data-panel-image]')
          const overlay = panel.querySelector('[data-panel-overlay]')

          if (overlay) {
            gsap.set(overlay, {
              scaleX: 1,
              transformOrigin: 'left center',
              autoAlpha: 1,
            })

            gsap.to(overlay, {
              scaleX: 0,
              duration: 1.08,
              ease: 'power2.inOut',
              onComplete: () => gsap.set(overlay, { autoAlpha: 0 }),
              scrollTrigger: {
                trigger: panel,
                containerAnimation: scrollTween,
                start: 'left 60%',
                once: true,
              },
            })
          }

          if (image) {
            gsap.fromTo(
              image,
              { scale: 1.08 },
              {
                scale: 1.01,
                ease: 'none',
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: scrollTween,
                  start: 'left right',
                  end: 'right left',
                  scrub: 0.8,
                },
              }
            )
          }
        })
      })
    }, page)

    ScrollTrigger.refresh()

    return () => {
      mm.revert()
      ctx.revert()
    }
  }, [])

  return (
    <div
      ref={pageRef}
      className="theme-animate min-h-screen bg-[var(--color-bg)] text-[var(--color-fg)]"
    >
      <div className="mx-auto w-full max-w-[1600px] px-[clamp(1.25rem,4vw,4rem)]">
        <section
          ref={heroRef}
          className="theme-animate relative overflow-visible border-b border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] bg-[var(--color-bg)] pb-10 pt-24 text-[var(--color-fg)] md:pb-12 md:pt-28"
        >
          <div className="relative z-10 grid grid-cols-1 gap-8 xl:grid-cols-12 xl:items-end">
            <div className="xl:col-span-8">
              <div data-hero-item className="mb-5 flex items-center gap-4">
                <div className="relative hidden md:block">
                  <div className="h-px w-16 bg-[var(--color-accent)]" />
                  <div className="absolute left-0  h-[10px] w-12 bg-[var(--color-accent)] [clip-path:polygon(0_-1px,100%_-1px,calc(100%_-_10px)_100%,10px_100%)]" />
                </div>

                <span className="theme-animate font-display text-[10px] font-black uppercase tracking-[0.28em] text-[var(--color-accent)]">
                  04 — Selected Work
                </span>
              </div>

              <h1
                data-hero-item
                className="theme-animate m-0 max-w-[10ch] font-display text-[clamp(4rem,7.5vw,8.2rem)] uppercase leading-[0.82] tracking-[-0.06em]"
              >
                Cases
                <br />
                <span className="text-[var(--color-accent)]">Archive</span>
              </h1>
            </div>

            <div className="xl:col-span-4 xl:pb-2">
              <div
                data-hero-item
                className="theme-animate max-w-[22rem] xl:ml-auto"
              >
                <div className="mb-4 flex items-center justify-between gap-4 border-b border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pb-4">
                  <span className="font-display text-[10px] font-black uppercase tracking-[0.18em] text-[color:color-mix(in_srgb,var(--color-fg)_42%,transparent)]">
                    Projects
                  </span>
                  <span className="font-display text-[clamp(1.2rem,2vw,1.7rem)] font-black uppercase leading-none tracking-[-0.04em] text-[var(--color-accent)]">
                    {String(projects.length).padStart(2, '0')}
                  </span>
                </div>

                <p className="font-sans text-[0.96rem] font-medium leading-[1.9] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_56%,transparent)]">
                  A selected archive of digital products, visual systems, and immersive
                  interfaces presented as a continuous browsing field.
                </p>
              </div>
            </div>
          </div>

          <div
            data-hero-item
            className="theme-animate mt-10 grid grid-cols-1 gap-4 border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pt-5 md:grid-cols-3"
          >
            <div className="font-display text-[10px] font-black uppercase tracking-[0.18em] text-[color:color-mix(in_srgb,var(--color-fg)_42%,transparent)]">
              Interactive archive of selected studies
            </div>

            <div className="font-display text-[10px] font-black uppercase tracking-[0.18em] text-[color:color-mix(in_srgb,var(--color-fg)_42%,transparent)] md:text-center">
              Categories · Web · App · Motion · 3D
            </div>

            <div className="font-display text-[10px] font-black uppercase tracking-[0.18em] text-[var(--color-accent)] md:text-right">
              Scroll Horizontally Through Work
            </div>
          </div>
        </section>
      </div>

      <section className="theme-animate hidden bg-[var(--color-bg)] text-[var(--color-fg)] lg:block">
        <div
          ref={horizontalRef}
          className="theme-animate relative h-screen overflow-hidden bg-[var(--color-bg)]"
        >
          <div ref={trackRef} className="flex h-full w-max">
            {projects.map((project, index) => (
              <article
                key={project.id}
                ref={(el) => {
                  if (el) panelRefs.current[index] = el
                }}
                className="theme-animate relative h-screen w-[100vw] shrink-0 overflow-hidden border-r border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] bg-[var(--color-bg)] text-[var(--color-fg)]"
              >
                <div className="relative grid h-full grid-cols-12 px-[clamp(1.5rem,4vw,4rem)] py-[clamp(1.5rem,4vw,3rem)]">
                  <div className="theme-animate relative z-20 col-span-3 flex flex-col justify-between pt-2">
                    <div>
                      <div className="theme-animate mb-4 font-display text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-accent)]">
                        {project.label}
                      </div>

                      <div className="theme-animate font-display text-[10px] font-black uppercase tracking-[0.18em] text-[color:color-mix(in_srgb,var(--color-fg)_48%,transparent)]">
                        {project.year}
                      </div>

                      <div className="theme-animate mt-4 font-display text-[clamp(2.2rem,3vw,3.2rem)] font-black uppercase leading-none tracking-[-0.06em] text-[var(--color-accent)] opacity-90">
                        {project.id}
                      </div>
                    </div>

                    <div className="max-w-[14rem]">
                      <p className="theme-animate font-sans text-[0.9rem] font-medium leading-[1.85] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_50%,transparent)]">
                        {project.tech.slice(0, 3).join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="relative col-span-6 flex items-center justify-center">
                    <Link to={`/cases/${project.slug}`} className="group relative block w-full">
                      <div
                        className={`theme-animate relative z-10 mx-auto overflow-hidden bg-[var(--color-bg)] ${
                          index % 2 === 0
                            ? 'aspect-[11/14] w-[76%]'
                            : 'aspect-[15/10] w-[88%] translate-y-[7vh]'
                        }`}
                      >
                        <img
                          src={project.image}
                          alt={project.title}
                          data-panel-image
                          className="h-full w-full object-cover"
                        />

                        <div
                          data-panel-overlay
                          className="theme-animate pointer-events-none absolute inset-0 z-20 origin-left bg-[var(--color-accent)] will-change-transform"
                        />

                        <div className="theme-animate absolute inset-0 z-10 bg-[linear-gradient(to_top,color-mix(in_srgb,black_46%,transparent),transparent_58%)]" />
                      </div>
                    </Link>
                  </div>

                  <div className="theme-animate relative z-20 col-span-3 flex flex-col justify-end pb-[8vh]">
                    <div className="theme-animate mb-3 font-display text-[10px] font-black uppercase tracking-[0.18em] text-[var(--color-accent)]">
                      Case Study
                    </div>

                    <h2 className="theme-animate m-0 max-w-[8ch] font-display text-[clamp(2.8rem,4.8vw,5.4rem)] uppercase leading-[0.86] tracking-[-0.055em]">
                      {project.title}
                    </h2>

                    <p className="theme-animate mt-5 max-w-[24rem] font-sans text-[0.98rem] font-medium leading-[1.9] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_58%,transparent)]">
                      {project.impact}
                    </p>

                    <Link
                      to={`/cases/${project.slug}`}
                      className="theme-animate group relative mt-8 inline-flex w-fit items-center gap-4 overflow-hidden bg-[var(--color-accent)] px-8 py-4 font-display text-xs uppercase tracking-[0.18em] text-[var(--color-button-text)] [clip-path:polygon(0_0,100%_0,100%_calc(100%_-_8px),calc(100%_-_8px)_100%,0_100%)] transition-all duration-300 hover:brightness-95 active:scale-[0.98]"
                    >
                      <span className="translate-y-[0.05em]">Open Case</span>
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
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto block w-full max-w-7xl px-[clamp(1.5rem,6vw,6rem)] lg:hidden">
        <section className="theme-animate bg-[var(--color-bg)] pb-20 pt-8 text-[var(--color-fg)]">
          <div className="grid grid-cols-1 gap-10">
            {projects.map((project) => (
              <article
                key={project.id}
                data-mobile-panel
                className="theme-animate border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pt-6"
              >
                <Link to={`/cases/${project.slug}`} className="group block">
                  <div className="theme-animate relative aspect-[4/5] overflow-hidden bg-[var(--color-bg)]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                    <div className="theme-animate absolute inset-0 bg-[linear-gradient(to_top,color-mix(in_srgb,black_46%,transparent),transparent_62%)]" />

                    <div className="theme-animate absolute left-4 top-4 font-display text-[10px] font-black uppercase tracking-[0.18em] text-[var(--color-accent)]">
                      {project.id}
                    </div>

                    <div className="theme-animate absolute right-4 top-4 bg-[color:color-mix(in_srgb,var(--color-bg)_82%,transparent)] px-3 py-1 font-display text-[10px] font-black uppercase tracking-[0.16em] text-[var(--color-fg)] backdrop-blur-sm">
                      {project.year}
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <div className="mb-2 font-display text-[10px] font-black uppercase tracking-[0.18em] text-[color:color-mix(in_srgb,white_72%,transparent)]">
                        {project.label}
                      </div>
                      <h2 className="m-0 max-w-[10ch] font-display text-[clamp(1.9rem,6vw,3rem)] uppercase leading-[0.9] tracking-[-0.04em] text-white">
                        {project.title}
                      </h2>
                    </div>
                  </div>
                </Link>

                <p className="theme-animate mt-5 max-w-[34rem] font-sans text-[0.97rem] font-medium leading-[1.85] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_58%,transparent)]">
                  {project.impact}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="theme-animate border border-[color:color-mix(in_srgb,var(--color-fg)_14%,transparent)] px-3 py-[5px] font-display text-[9px] font-black uppercase tracking-[0.16em] text-[color:color-mix(in_srgb,var(--color-fg)_48%,transparent)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <Link
                  to={`/cases/${project.slug}`}
                  className="theme-animate group relative mt-6 inline-flex w-fit items-center gap-4 overflow-hidden bg-[var(--color-accent)] px-7 py-3.5 font-display text-[10px] font-black uppercase tracking-[0.18em] text-[var(--color-button-text)] [clip-path:polygon(0_0,100%_0,100%_calc(100%_-_8px),calc(100%_-_8px)_100%,0_100%)] transition-all duration-300 hover:brightness-95 active:scale-[0.98]"
                >
                  <span className="translate-y-[0.05em]">Open Case</span>
                  <svg
                    className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                  </svg>
                </Link>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}