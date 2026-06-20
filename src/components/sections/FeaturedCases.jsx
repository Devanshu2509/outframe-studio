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
      '/lumia.jpg',
    span: 'large',
  },
  {
    id: '02',
    title: 'Vertex SaaS',
    category: 'Platform · Dashboard',
    year: '2024',
    href: '/cases/vertex-saas',
    image:
      '/vertex.jpg',
    span: 'small',
  },
  {
    id: '03',
    title: 'Kōan Studio',
    category: 'Portfolio · Motion',
    year: '2023',
    href: '/cases/koan-studio',
    image:
      '/koan.jpg',
    span: 'wide',
  },
  {
    id: '04',
    title: 'Forma Health',
    category: 'App · Design System',
    year: '2023',
    href: '/cases/forma-health',
    image:
      '/forma.jpg',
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
    <section ref={sectionRef} id="cases-preview" className="section-shell section-shell--comfortable">
      <div className="content-wrap">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-8">
          <div>
            <div className="eyebrow mb-5">
              <div className="eyebrow-mark">
                <div className="eyebrow-line" />
                <div className="eyebrow-notch" />
              </div>

              <span className="eyebrow-text">02 — Featured Cases</span>
            </div>

            <h2 ref={titleRef} className="heading-section heading-section--cases">
              Selected
              <br />
              Work
            </h2>
          </div>

          <p
            ref={subtitleRef}
            className="body-lead max-w-[26rem] tracking-[0.12em] text-[color:color-mix(in_srgb,var(--color-fg)_50%,transparent)]"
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
                    <span className="label-muted tracking-[0.24em] text-[var(--color-accent)]">
                      {item.id}
                    </span>
                    <span className="label-muted tracking-[0.18em]">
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
                      className="media-cover"
                      loading="lazy"
                    />

                    <div data-case-overlay className="media-reveal z-10" />

                    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.18),rgba(0,0,0,0.04)_42%,transparent)]" />

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/20" />
                  </div>

                  <div data-case-content className="pt-5">
                    <div className="mb-2 flex items-center gap-3">
                      <div className="eyebrow-notch--category" />
                      <span className="label-muted tracking-[0.18em]">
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