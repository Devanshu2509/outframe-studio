import { useLayoutEffect, useMemo, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '../data/projects'

gsap.registerPlugin(ScrollTrigger)

export default function CaseStudyPage() {
  const { slug } = useParams()
  const pageRef = useRef(null)
  const railRef = useRef(null)

  const project = useMemo(
    () => projects.find((p) => p.slug === slug),
    [slug]
  )

  const currentIndex = useMemo(
    () => projects.findIndex((p) => p.slug === slug),
    [slug]
  )

  const previousProject =
    currentIndex > 0 ? projects[currentIndex - 1] : null

  const nextProject =
    currentIndex >= 0 && currentIndex < projects.length - 1
      ? projects[currentIndex + 1]
      : null

  const frames = useMemo(() => {
    if (!project) return []

    return [
      {
        id: '01',
        type: 'image',
        label: 'Overview',
        title: project.title,
        text: project.impact,
        image: project.image,
        align: 'left',
      },
      {
        id: '02',
        type: 'text',
        label: 'Intro',
        title: project.label,
        text: project.intro,
        align: 'right',
      },
      {
        id: '03',
        type: 'text',
        label: 'Challenge',
        title: 'Challenge',
        text: project.challenge,
        align: 'left',
      },
      {
        id: '04',
        type: 'image',
        label: 'Approach',
        title: 'Approach',
        text: project.approach,
        image: project.image,
        align: 'right',
      },
      {
        id: '05',
        type: 'text',
        label: 'Outcome',
        title: 'Outcome',
        text: project.outcome,
        align: 'left',
      },
    ]
  }, [project])

  useLayoutEffect(() => {
    const page = pageRef.current
    if (!page || !project) return

    const mm = gsap.matchMedia()

    const ctx = gsap.context(() => {
      const heroItems = page.querySelectorAll('[data-hero-item]')
      const railItems = page.querySelectorAll('[data-rail-item]')
      const framesEls = page.querySelectorAll('[data-frame]')

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(
          [
            heroItems,
            railItems,
            framesEls,
            page.querySelectorAll('[data-frame-content]'),
            page.querySelectorAll('[data-frame-image-wrap]'),
            page.querySelectorAll('[data-frame-image]'),
            page.querySelectorAll('[data-frame-overlay]'),
            page.querySelectorAll('[data-frame-count]'),
          ],
          { clearProps: 'all', opacity: 1 }
        )
      })

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (heroItems.length) {
          gsap.fromTo(
            heroItems,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.78,
              stagger: 0.06,
              ease: 'power3.out',
              clearProps: 'opacity,transform',
            }
          )
        }

        if (railItems.length) {
          ScrollTrigger.batch(railItems, {
            start: 'top 90%',
            once: true,
            onEnter: (batch) =>
              gsap.fromTo(
                batch,
                { opacity: 0, x: -18 },
                {
                  opacity: 1,
                  x: 0,
                  duration: 0.62,
                  stagger: 0.06,
                  ease: 'power3.out',
                  clearProps: 'opacity,transform',
                }
              ),
          })
        }

        framesEls.forEach((frame, index) => {
          const content = frame.querySelector('[data-frame-content]')
          const imageWrap = frame.querySelector('[data-frame-image-wrap]')
          const image = frame.querySelector('[data-frame-image]')
          const overlay = frame.querySelector('[data-frame-overlay]')
          const count = frame.querySelector('[data-frame-count]')

          if (content) {
            gsap.fromTo(
              content,
              {
                opacity: 0,
                x: index % 2 === 0 ? 26 : -26,
              },
              {
                opacity: 1,
                x: 0,
                duration: 0.72,
                ease: 'power3.out',
                clearProps: 'opacity,transform',
                scrollTrigger: {
                  trigger: frame,
                  start: 'top 80%',
                  once: true,
                },
              }
            )
          }

          if (imageWrap) {
            gsap.fromTo(
              imageWrap,
              { opacity: 0, y: 20 },
              {
                opacity: 1,
                y: 0,
                duration: 0.74,
                ease: 'power3.out',
                clearProps: 'opacity,transform',
                scrollTrigger: {
                  trigger: frame,
                  start: 'top 80%',
                  once: true,
                },
              }
            )
          }

          if (overlay) {
            gsap.set(overlay, {
              scaleX: 1,
              transformOrigin: 'left center',
              autoAlpha: 1,
            })

            gsap.to(overlay, {
              scaleX: 0,
              duration: 0.88,
              ease: 'power3.inOut',
              onComplete: () => gsap.set(overlay, { autoAlpha: 0 }),
              scrollTrigger: {
                trigger: frame,
                start: 'top 76%',
                once: true,
              },
            })
          }

          if (count) {
            gsap.fromTo(
              count,
              { opacity: 0, y: 14 },
              {
                opacity: 0.1,
                y: 0,
                duration: 0.7,
                ease: 'power3.out',
                clearProps: 'transform',
                scrollTrigger: {
                  trigger: frame,
                  start: 'top 82%',
                  once: true,
                },
              }
            )
          }

          if (image) {
            gsap.fromTo(
              image,
              { scale: 1.06 },
              {
                scale: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: frame,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.9,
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
  }, [project, slug])

  if (!project) {
    return (
      <div className="theme-animate min-h-screen bg-[var(--color-bg)] text-[var(--color-fg)]">
        <div className="mx-auto max-w-7xl px-[clamp(1.5rem,6vw,6rem)] py-32">
          <p className="font-display text-[clamp(2rem,4vw,4rem)] uppercase">
            Case not found
          </p>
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
      className="theme-animate relative min-h-screen bg-[var(--color-bg)] text-[var(--color-fg)]"
    >
      <div className="mx-auto w-full max-w-[1720px] px-[clamp(1.5rem,6vw,6rem)]">
        <section className="relative overflow-visible border-b border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pb-12 pt-28 md:pb-14 md:pt-32">
          <div className="relative z-10 grid grid-cols-1 gap-8 xl:grid-cols-12 xl:items-end">
            <div className="xl:col-span-8">
              <div data-hero-item className="mb-6 flex items-center gap-4">
                <div className="relative hidden md:block">
                  <div className="h-px w-20 bg-[var(--color-accent)]" />
                  <div className="absolute left-0 h-[10px] w-14 bg-[var(--color-accent)] [clip-path:polygon(0_-1px,100%_-1px,calc(100%_-_10px)_100%,10px_100%)]" />
                </div>

                <span className="font-display text-[10px] font-black uppercase tracking-[0.28em] text-[var(--color-accent)]">
                  {project.id} — Case Study
                </span>
              </div>

              <h1
                data-hero-item
                className="m-0 max-w-6xl font-display text-[clamp(3.5rem,8vw,8.6rem)] uppercase leading-[0.8] tracking-[-0.065em]"
              >
                {project.title}
              </h1>
            </div>

            <div className="xl:col-span-4 xl:pb-2">
              <div data-hero-item className="max-w-[27rem] xl:ml-auto">
                <div className="mb-4 flex items-center justify-between gap-4 border-b border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pb-4">
                  <span className="font-display text-[10px] font-black uppercase tracking-[0.18em] text-[color:color-mix(in_srgb,var(--color-fg)_42%,transparent)]">
                    Project
                  </span>
                  <span className="font-display text-[clamp(1.15rem,2vw,1.7rem)] font-black uppercase leading-none tracking-[-0.04em] text-[var(--color-accent)]">
                    {project.year}
                  </span>
                </div>

                <p className="font-sans text-[clamp(0.98rem,1vw,1.05rem)] font-medium leading-[1.9] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_58%,transparent)]">
                  {project.label} · A restrained filmstrip narrative with only key visual frames, so the page stays cinematic without feeling repetitive.
                </p>
              </div>
            </div>
          </div>

          <div
            data-hero-item
            className="theme-animate mt-10 grid grid-cols-1 gap-4 border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pt-5 md:grid-cols-3"
          >
            <div className="font-display text-[10px] font-black uppercase tracking-[0.18em] text-[color:color-mix(in_srgb,var(--color-fg)_42%,transparent)]">
              Narrative structure across key project frames
            </div>

            <div className="font-display text-[10px] font-black uppercase tracking-[0.18em] text-[color:color-mix(in_srgb,var(--color-fg)_42%,transparent)] md:text-center">
              Overview · Challenge · Approach · Outcome
            </div>

            <div className="font-display text-[10px] font-black uppercase tracking-[0.18em] text-[var(--color-accent)] md:text-right">
              Scroll through the case
            </div>
          </div>
        </section>

        <section className="relative">
          <div className="grid grid-cols-1 gap-10 xl:grid-cols-12 xl:gap-12">
            <aside ref={railRef} className="relative xl:col-span-3">
              <div className="xl:sticky xl:top-20 xl:min-h-screen xl:py-12">
                <div className="flex flex-col gap-8 xl:pr-8 xl:pt-6">
                  <div data-rail-item>
                    <div className="mb-3 font-display text-[10px] font-black uppercase tracking-[0.22em] text-[var(--color-accent)]">
                      Impact
                    </div>
                    <p className="m-0 max-w-[20rem] font-sans text-[1rem] font-medium leading-[1.9] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_60%,transparent)]">
                      {project.impact}
                    </p>
                  </div>

                  <div
                    data-rail-item
                    className="border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pt-6"
                  >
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

                  <div
                    data-rail-item
                    className="border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pt-6"
                  >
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

                  <div
                    data-rail-item
                    className="border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pt-6"
                  >
                    <Link
                      to="/cases"
                      className="inline-flex items-center gap-3 font-display text-[10px] font-black uppercase tracking-[0.2em] text-[color:color-mix(in_srgb,var(--color-fg)_54%,transparent)] transition-colors duration-300 hover:text-[var(--color-accent)]"
                    >
                      Back to cases
                      <span className="h-px w-8 bg-current" />
                    </Link>
                  </div>
                </div>
              </div>
            </aside>

            <div className="xl:col-span-9 xl:py-12">
              <div className="grid grid-cols-1 gap-20 md:gap-24">
                {frames.map((frame, index) => (
                  <article
                    key={frame.id}
                    data-frame
                    className="relative grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center"
                  >
                    <div
                      data-frame-count
                      className="pointer-events-none absolute right-0 top-[-2.5rem] z-0 font-display text-[clamp(5rem,11vw,9rem)] font-black uppercase leading-none tracking-[-0.08em] text-[var(--color-accent)] opacity-0"
                    >
                      {frame.id}
                    </div>

                    {frame.type === 'image' ? (
                      frame.align === 'left' ? (
                        <>
                          <div className="md:col-span-7">
                            <div
                              data-frame-image-wrap
                              className="relative overflow-hidden bg-[color:color-mix(in_srgb,var(--color-fg)_4%,transparent)]"
                            >
                              <img
                                src={frame.image}
                                alt={frame.title}
                                data-frame-image
                                className="aspect-[16/10] w-full object-cover"
                              />
                              <div
                                data-frame-overlay
                                className="pointer-events-none absolute inset-0 z-20 origin-left bg-[var(--color-accent)]"
                              />
                              <div className="absolute inset-0 bg-[linear-gradient(to_top,color-mix(in_srgb,black_44%,transparent),transparent_60%)]" />
                            </div>
                          </div>

                          <div className="md:col-span-5 md:pl-4">
                            <div data-frame-content className="relative z-10">
                              <div className="mb-3 font-display text-[10px] font-black uppercase tracking-[0.22em] text-[var(--color-accent)]">
                                {frame.label}
                              </div>
                              <h2 className="m-0 max-w-[10ch] font-display text-[clamp(2rem,4vw,4.2rem)] uppercase leading-[0.88] tracking-[-0.045em]">
                                {frame.title}
                              </h2>
                              <p className="mt-5 max-w-[28rem] font-sans text-[1rem] font-medium leading-[1.92] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_58%,transparent)]">
                                {frame.text}
                              </p>
                            </div>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="md:col-span-5 md:order-1 md:pr-4">
                            <div data-frame-content className="relative z-10">
                              <div className="mb-3 font-display text-[10px] font-black uppercase tracking-[0.22em] text-[var(--color-accent)]">
                                {frame.label}
                              </div>
                              <h2 className="m-0 max-w-[10ch] font-display text-[clamp(2rem,4vw,4.2rem)] uppercase leading-[0.88] tracking-[-0.045em]">
                                {frame.title}
                              </h2>
                              <p className="mt-5 max-w-[28rem] font-sans text-[1rem] font-medium leading-[1.92] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_58%,transparent)]">
                                {frame.text}
                              </p>
                            </div>
                          </div>

                          <div className="md:col-span-7 md:order-2">
                            <div
                              data-frame-image-wrap
                              className="relative overflow-hidden bg-[color:color-mix(in_srgb,var(--color-fg)_4%,transparent)]"
                            >
                              <img
                                src={frame.image}
                                alt={frame.title}
                                data-frame-image
                                className="aspect-[16/10] w-full object-cover"
                              />
                              <div
                                data-frame-overlay
                                className="pointer-events-none absolute inset-0 z-20 origin-left bg-[var(--color-accent)]"
                              />
                              <div className="absolute inset-0 bg-[linear-gradient(to_top,color-mix(in_srgb,black_44%,transparent),transparent_60%)]" />
                            </div>
                          </div>
                        </>
                      )
                    ) : frame.align === 'left' ? (
                      <>
                        <div className="md:col-span-8">
                          <div
                            data-frame-content
                            className="relative z-10 border-t border-[color:color-mix(in_srgb,var(--color-fg)_10%,transparent)] pt-6"
                          >
                            <div className="mb-3 font-display text-[10px] font-black uppercase tracking-[0.22em] text-[var(--color-accent)]">
                              {frame.label}
                            </div>
                            <h2 className="m-0 max-w-[11ch] font-display text-[clamp(2.1rem,4.2vw,4.4rem)] uppercase leading-[0.88] tracking-[-0.045em]">
                              {frame.title}
                            </h2>
                            <p className="mt-5 max-w-[40rem] font-sans text-[clamp(1rem,1.05vw,1.06rem)] font-medium leading-[1.95] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_58%,transparent)]">
                              {frame.text}
                            </p>
                          </div>
                        </div>
                        <div className="hidden md:block md:col-span-4" />
                      </>
                    ) : (
                      <>
                        <div className="hidden md:block md:col-span-4" />
                        <div className="md:col-span-8">
                          <div
                            data-frame-content
                            className="relative z-10 border-t border-[color:color-mix(in_srgb,var(--color-fg)_10%,transparent)] pt-6"
                          >
                            <div className="mb-3 font-display text-[10px] font-black uppercase tracking-[0.22em] text-[var(--color-accent)]">
                              {frame.label}
                            </div>
                            <h2 className="m-0 max-w-[11ch] font-display text-[clamp(2.1rem,4.2vw,4.4rem)] uppercase leading-[0.88] tracking-[-0.045em]">
                              {frame.title}
                            </h2>
                            <p className="mt-5 max-w-[40rem] font-sans text-[clamp(1rem,1.05vw,1.06rem)] font-medium leading-[1.95] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_58%,transparent)]">
                              {frame.text}
                            </p>
                          </div>
                        </div>
                      </>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] py-14 md:py-16">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:items-end">
            <div className="border-b border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pb-5 md:border-b-0 md:pb-0">
              {previousProject ? (
                <Link to={`/cases/${previousProject.slug}`} className="group block">
                  <div className="mb-3 font-display text-[10px] font-black uppercase tracking-[0.22em] text-[color:color-mix(in_srgb,var(--color-fg)_34%,transparent)]">
                    Previous Case
                  </div>
                  <h3 className="m-0 font-display text-[clamp(1.8rem,3vw,3rem)] uppercase leading-[0.92] tracking-[-0.04em] transition-colors duration-300 group-hover:text-[var(--color-accent)]">
                    {previousProject.title}
                  </h3>
                  <p className="mt-3 max-w-[26rem] font-sans text-[0.95rem] font-medium leading-[1.8] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_56%,transparent)]">
                    {previousProject.label}
                  </p>
                </Link>
              ) : (
                <div className="opacity-40">
                  <div className="mb-3 font-display text-[10px] font-black uppercase tracking-[0.22em] text-[color:color-mix(in_srgb,var(--color-fg)_34%,transparent)]">
                    Previous Case
                  </div>
                  <h3 className="m-0 font-display text-[clamp(1.8rem,3vw,3rem)] uppercase leading-[0.92] tracking-[-0.04em]">
                    —
                  </h3>
                </div>
              )}
            </div>

            <div className="flex justify-start md:justify-center">
              <Link
                to="/cases"
                className="group inline-flex items-center gap-4 bg-[var(--color-accent)] px-8 py-4 font-display text-xs uppercase tracking-[0.18em] text-[var(--color-button-text)] [clip-path:polygon(0_0,100%_0,100%_calc(100%_-_8px),calc(100%_-_8px)_100%,0_100%)] transition-all duration-300 hover:brightness-95 active:scale-[0.98]"
              >
                <span className="translate-y-[0.05em]">All Cases</span>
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

            <div className="border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pt-5 md:border-t-0 md:pt-0 md:text-right">
              {nextProject ? (
                <Link to={`/cases/${nextProject.slug}`} className="group block">
                  <div className="mb-3 font-display text-[10px] font-black uppercase tracking-[0.22em] text-[color:color-mix(in_srgb,var(--color-fg)_34%,transparent)]">
                    Next Case
                  </div>
                  <h3 className="m-0 font-display text-[clamp(1.8rem,3vw,3rem)] uppercase leading-[0.92] tracking-[-0.04em] transition-colors duration-300 group-hover:text-[var(--color-accent)]">
                    {nextProject.title}
                  </h3>
                  <p className="mt-3 ml-auto max-w-[26rem] font-sans text-[0.95rem] font-medium leading-[1.8] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_56%,transparent)]">
                    {nextProject.label}
                  </p>
                </Link>
              ) : (
                <div className="opacity-40 md:text-right">
                  <div className="mb-3 font-display text-[10px] font-black uppercase tracking-[0.22em] text-[color:color-mix(in_srgb,var(--color-fg)_34%,transparent)]">
                    Next Case
                  </div>
                  <h3 className="m-0 font-display text-[clamp(1.8rem,3vw,3rem)] uppercase leading-[0.92] tracking-[-0.04em]">
                    —
                  </h3>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}