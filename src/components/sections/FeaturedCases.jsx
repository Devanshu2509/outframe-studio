import { useLayoutEffect, useRef } from 'react'
import TransitionLink from '../transitions/TransitionLink'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const cases = [
  {
    id: '01',
    title: 'Lumina Brand',
    category: 'Brand Identity · Web',
    year: '2024',
    href: '/cases/lumina-brand',
    image:
      'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1600&q=80',
    span: 'large',
  },
  {
    id: '02',
    title: 'Vertex SaaS',
    category: 'Platform · Dashboard',
    year: '2024',
    href: '/cases/vertex-saas',
    image:
      'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1400&q=80',
    span: 'small',
  },
  {
    id: '03',
    title: 'Kōan Studio',
    category: 'Portfolio · Motion',
    year: '2023',
    href: '/cases/koan-studio',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80',
    span: 'wide',
  },
  {
    id: '04',
    title: 'Forma Health',
    category: 'App · Design System',
    year: '2023',
    href: '/cases/forma-health',
    image:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1400&q=80',
    span: 'small',
  },
]

export default function FeaturedCases() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const itemsRef = useRef([])

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const cleanups = []

    const ctx = gsap.context(() => {
      gsap.fromTo(
        [titleRef.current, subtitleRef.current],
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 74%',
            toggleActions: 'play none none none',
          },
        }
      )

      itemsRef.current.forEach((item) => {
        if (!item) return

        const media = item.querySelector('[data-case-media]')
        const image = item.querySelector('[data-case-image]')
        const content = item.querySelector('[data-case-content]')
        const overlay = item.querySelector('[data-case-overlay]')

        gsap.set(media, { opacity: 1 })
        gsap.set(overlay, { xPercent: -101 })
        gsap.set(image, { opacity: 0, scale: 1.08 })
        gsap.set(content, { y: 18, opacity: 0 })

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        })

        tl.to(overlay, {
          xPercent: 0,
          duration: 0.48,
          ease: 'power2.inOut',
        })
          .set(image, { opacity: 1 })
          .to(overlay, {
            xPercent: 101,
            duration: 0.56,
            ease: 'power2.out',
          })
          .to(
            image,
            {
              scale: 1,
              duration: 0.78,
              ease: 'power2.out',
            },
            '-=0.56'
          )
          .to(
            content,
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              ease: 'power2.out',
            },
            '-=0.38'
          )

        const handleEnter = () => {
          gsap.to(image, {
            scale: 1.02,
            duration: 0.5,
            ease: 'power3.out',
          })

          gsap.to(content, {
            y: -2,
            duration: 0.35,
            ease: 'power3.out',
          })
        }

        const handleLeave = () => {
          gsap.to(image, {
            scale: 1,
            duration: 0.5,
            ease: 'power3.out',
          })

          gsap.to(content, {
            y: 0,
            duration: 0.35,
            ease: 'power3.out',
          })
        }

        item.addEventListener('mouseenter', handleEnter)
        item.addEventListener('mouseleave', handleLeave)

        cleanups.push(() => {
          item.removeEventListener('mouseenter', handleEnter)
          item.removeEventListener('mouseleave', handleLeave)
        })
      })
    }, section)

    return () => {
      cleanups.forEach((cleanup) => cleanup())
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="cases-preview"
      className="theme-animate relative w-full overflow-hidden bg-[var(--color-bg)] px-[clamp(1.5rem,6vw,6rem)] py-[clamp(5rem,9vw,8rem)] text-[var(--color-fg)]"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-8">
          <div>
            <div className="mb-5 flex items-center gap-4">
              <div className="theme-animate relative hidden md:block">
                <div className="h-px w-20 bg-[var(--color-accent)]" />
                <div className="absolute left-0  h-[10px] w-14 bg-[var(--color-accent)] [clip-path:polygon(0_-1px,100%_-1px,calc(100%_-_10px)_100%,10px_100%)]" />
              </div>

              <span className="theme-animate font-display text-[10px] font-black uppercase tracking-[0.28em] text-[var(--color-accent)]">
                02 — Featured Cases
              </span>
            </div>

            <h2
              ref={titleRef}
              className="theme-animate m-0 font-display text-[clamp(3rem,5vw,5.5rem)] uppercase leading-[0.94] tracking-[-0.04em] text-[var(--color-fg)]"
            >
              Selected
              <br />
              Work
            </h2>
          </div>

          <p
            ref={subtitleRef}
            className="theme-animate max-w-[26rem] font-sans text-[clamp(0.92rem,1.02vw,1rem)] font-medium uppercase leading-[1.8] tracking-[0.12em] text-[color:color-mix(in_srgb,var(--color-fg)_50%,transparent)]"
          >
            A tighter edit of projects shaped through code, restraint, and visual precision.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-12">
          {cases.map((item, i) => {
            const layoutClass =
              item.span === 'large'
                ? 'md:col-span-7'
                : item.span === 'wide'
                  ? 'md:col-span-7'
                  : 'md:col-span-5'

            const mediaHeightClass =
              item.span === 'large'
                ? 'aspect-[4/4.8] md:aspect-[4/4.7]'
                : item.span === 'wide'
                  ? 'aspect-[16/10]'
                  : 'aspect-[4/5]'

            return (
              <TransitionLink
                key={item.id}
                to={item.href}
                ref={(el) => (itemsRef.current[i] = el)}
                className={`theme-animate group block ${layoutClass}`}
              >
                <article className="relative">
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <span className="font-display text-[10px] font-black uppercase tracking-[0.24em] text-[var(--color-accent)]">
                      {item.id}
                    </span>
                    <span className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[color:color-mix(in_srgb,var(--color-fg)_42%,transparent)]">
                      {item.year}
                    </span>
                  </div>

                  <div
                    data-case-media
                    className={`theme-animate relative overflow-hidden bg-[var(--color-surface)] opacity-100 ${mediaHeightClass}`}
                  >
                    <img
                      data-case-image
                      src={item.image}
                      alt={item.title}
                      className="absolute inset-0 h-full w-full object-cover will-change-transform"
                      loading="lazy"
                    />

                    <div
                      data-case-overlay
                      className="pointer-events-none absolute inset-0 z-10 bg-[var(--color-accent)] will-change-transform"
                    />

                    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.18),rgba(0,0,0,0.04)_42%,transparent)]" />

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/20" />
                  </div>

                  <div data-case-content className="pt-5">
                    <div className="mb-2 flex items-center gap-3">
                      <div className="relative h-[10px] w-8 bg-[var(--color-accent)] [clip-path:polygon(0_0,100%_0,calc(100%_-_8px)_100%,0_100%)]" />
                      <span className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[color:color-mix(in_srgb,var(--color-fg)_42%,transparent)]">
                        {item.category}
                      </span>
                    </div>

                    <h3 className="theme-animate m-0 font-display text-[clamp(1.45rem,2vw,2.4rem)] uppercase leading-[1] tracking-[0.02em] text-[var(--color-fg)] transition-colors duration-300 group-hover:text-[var(--color-accent)]">
                      {item.title}
                    </h3>
                  </div>
                </article>
              </TransitionLink>
            )
          })}
        </div>
      </div>
    </section>
  )
}