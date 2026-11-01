import { useLayoutEffect, useMemo, useRef } from 'react'
import { useParams } from 'react-router-dom'
import TransitionLink from '../components/transitions/TransitionLink'
import CtaButton from '../components/ui/CtaButton'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '../data/projects'
import Footer from '../components/sections/Footer'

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
          ],
          { clearProps: 'all', opacity: 1 }
        )
        // Overlays are never animated away here, so hide them instead of leaving images covered
        gsap.set(page.querySelectorAll('[data-frame-overlay]'), { autoAlpha: 0 })
        gsap.set(page.querySelectorAll('[data-frame-count]'), { opacity: 0.1 })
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
      <div className="page-shell">
        <div className="content-wrap--inset py-32">
          <p className="font-display text-[clamp(2rem,4vw,4rem)] uppercase">
            Case not found
          </p>
          <TransitionLink
            to="/cases"
            className="text-link-back mt-6"
          >
            Back to cases
            <span className="h-px w-8 bg-current" />
          </TransitionLink>
        </div>
      </div>
    )
  }

  return (
    <>
    <div ref={pageRef} className="page-shell relative">
      <div className="page-container--wide">
        <section className="page-hero overflow-visible">
          <div className="relative z-10 grid grid-cols-1 gap-8 xl:grid-cols-12 xl:items-end">
            <div className="xl:col-span-8">
              <div data-hero-item className="eyebrow mb-6">
                <div className="eyebrow-mark">
                  <div className="eyebrow-line" />
                  <div className="eyebrow-notch" />
                </div>

                <span className="eyebrow-text">
                  {project.id} — Case Study
                </span>
              </div>

              <h1 data-hero-item className="heading-page heading-page--case-study">
                {project.title}
              </h1>
            </div>

            <div className="xl:col-span-4 xl:pb-2">
              <div data-hero-item className="max-w-[27rem] xl:ml-auto">
                <div className="hero-stat">
                  <span className="hero-stat-label">Project</span>
                  <span className="hero-stat-value">{project.year}</span>
                </div>

                <p className="body-copy body-copy--sm">
                  {project.label} · A restrained filmstrip narrative with only key visual frames, so the page stays cinematic without feeling repetitive.
                </p>
              </div>
            </div>
          </div>

          <div data-hero-item className="hero-meta">
            <div className="hero-meta-item">Narrative structure across key project frames</div>
            <div className="hero-meta-item hero-meta-item--center">Overview · Challenge · Approach · Outcome</div>
            <div className="hero-meta-item hero-meta-item--accent">Scroll through the case</div>
          </div>
        </section>

        <section className="relative">
          <div className="grid grid-cols-1 gap-10 xl:grid-cols-12 xl:gap-12">
            <aside ref={railRef} className="relative xl:col-span-3">
              <div className="xl:sticky xl:top-20 xl:min-h-screen xl:py-12">
                <div className="flex flex-col gap-8 xl:pr-8 xl:pt-6">
                  <div data-rail-item>
                    <div className="frame-label">Impact</div>
                    <p className="frame-body m-0 max-w-[20rem]">
                      {project.impact}
                    </p>
                  </div>

                  <div
                    data-rail-item
                    className="border-fade-t pt-6"
                  >
                    <div className="frame-label">Deliverables</div>
                    <div className="flex flex-wrap gap-2">
                      {project.deliverables.map((item) => (
                        <span
                          key={item}
                          className="tag-chip"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    data-rail-item
                    className="border-fade-t pt-6"
                  >
                    <div className="frame-label">Stack</div>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((item) => (
                        <span
                          key={item}
                          className="tag-chip"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    data-rail-item
                    className="border-fade-t pt-6"
                  >
                    <TransitionLink
                      to="/cases"
                      className="text-link-back"
                    >
                      Back to cases
                      <span className="h-px w-8 bg-current" />
                    </TransitionLink>
                  </div>
                </div>
              </div>
            </aside>

            <div className="xl:col-span-9 xl:py-12">
              <div className="grid grid-cols-1 gap-20 md:gap-24">
                {frames.map((frame) => (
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
                                className="reveal-overlay z-20 origin-left"
                              />
                              <div className="absolute inset-0 bg-[linear-gradient(to_top,color-mix(in_srgb,black_44%,transparent),transparent_60%)]" />
                            </div>
                          </div>

                          <div className="md:col-span-5 md:pl-4">
                            <div data-frame-content className="relative z-10">
                              <div className="frame-label">{frame.label}</div>
                              <h2 className="m-0 max-w-[10ch] font-display text-[clamp(2rem,4vw,4.2rem)] uppercase leading-[0.88] tracking-[-0.025em]">
                                {frame.title}
                              </h2>
                              <p className="frame-body mt-5 max-w-[28rem]">
                                {frame.text}
                              </p>
                            </div>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="md:col-span-5 md:order-1 md:pr-4">
                            <div data-frame-content className="relative z-10">
                              <div className="frame-label">{frame.label}</div>
                              <h2 className="m-0 max-w-[10ch] font-display text-[clamp(2rem,4vw,4.2rem)] uppercase leading-[0.88] tracking-[-0.025em]">
                                {frame.title}
                              </h2>
                              <p className="frame-body mt-5 max-w-[28rem]">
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
                                className="reveal-overlay z-20 origin-left"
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
                            <h2 className="m-0 max-w-[11ch] font-display text-[clamp(2.1rem,4.2vw,4.4rem)] uppercase leading-[0.88] tracking-[-0.025em]">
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
                            <h2 className="m-0 max-w-[11ch] font-display text-[clamp(2.1rem,4.2vw,4.4rem)] uppercase leading-[0.88] tracking-[-0.025em]">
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

        <section className="border-fade-t py-14 md:py-16">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:items-end">
            <div className="border-b border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pb-5 md:border-b-0 md:pb-0">
              {previousProject ? (
                <TransitionLink to={`/cases/${previousProject.slug}`} className="group block">
                  <div className="label-kicker--soft mb-3">Previous Case</div>
                  <h3 className="m-0 font-display text-[clamp(1.8rem,3vw,3rem)] uppercase leading-[0.92] tracking-[-0.04em] transition-colors duration-300 group-hover:text-[var(--color-accent)]">
                    {previousProject.title}
                  </h3>
                  <p className="mt-3 max-w-[26rem] font-sans text-[0.95rem] font-medium leading-[1.8] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_56%,transparent)]">
                    {previousProject.label}
                  </p>
                </TransitionLink>
              ) : (
                <div className="opacity-40">
                  <div className="label-kicker--soft mb-3">Previous Case</div>
                  <h3 className="m-0 font-display text-[clamp(1.8rem,3vw,3rem)] uppercase leading-[0.92] tracking-[-0.04em]">
                    —
                  </h3>
                </div>
              )}
            </div>

            <div className="flex justify-start md:justify-center">
              <CtaButton to="/cases">All Cases</CtaButton>
            </div>

            <div className="border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pt-5 md:border-t-0 md:pt-0 md:text-right">
              {nextProject ? (
                <TransitionLink to={`/cases/${nextProject.slug}`} className="group block">
                  <div className="label-kicker--soft mb-3">Next Case</div>
                  <h3 className="m-0 font-display text-[clamp(1.8rem,3vw,3rem)] uppercase leading-[0.92] tracking-[-0.04em] transition-colors duration-300 group-hover:text-[var(--color-accent)]">
                    {nextProject.title}
                  </h3>
                  <p className="mt-3 ml-auto max-w-[26rem] font-sans text-[0.95rem] font-medium leading-[1.8] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_56%,transparent)]">
                    {nextProject.label}
                  </p>
                </TransitionLink>
              ) : (
                <div className="opacity-40 md:text-right">
                  <div className="label-kicker--soft mb-3">Next Case</div>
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
    <Footer />
    </>
  )
}