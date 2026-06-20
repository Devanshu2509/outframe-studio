import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const pillars = [
  {
    num: '01',
    title: 'Code First',
    body: 'Every pixel is intentional. We write clean, performant code from scratch — no page builders, no compromises.',
  },
  {
    num: '02',
    title: 'Design Sharp',
    body: 'Award-winning aesthetics with obsessive attention to motion, type, and spatial harmony.',
  },
  {
    num: '03',
    title: 'Ship Fast',
    body: 'Agile by nature. We move with precision and velocity — from brief to live without bureaucracy.',
  },
]

export default function Philosophy() {
  const sectionRef = useRef(null)
  const bigTextRef = useRef(null)
  const pillarsRef = useRef([])
  const lineRef = useRef(null)
  const labelRef = useRef(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const cleanups = []

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bigTextRef.current,
        { xPercent: -6, opacity: 0 },
        {
          xPercent: 0,
          opacity: 1,
          duration: 1.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 72%',
            toggleActions: 'play none none none',
          },
        }
      )

      gsap.fromTo(
        lineRef.current,
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 68%',
            toggleActions: 'play none none none',
          },
        }
      )

      gsap.fromTo(
        labelRef.current,
        { opacity: 0, y: -10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 72%',
            toggleActions: 'play none none none',
          },
        }
      )

      gsap.fromTo(
        pillarsRef.current,
        {
          y: 28,
          opacity: 0,
          scale: 0.985,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 66%',
            toggleActions: 'play none none none',
          },
        }
      )

      pillarsRef.current.forEach((card) => {
        if (!card) return

        const content = card.querySelector('[data-card-content]')
        const accentLine = card.querySelector('[data-card-line]')

        const handleEnter = () => {
          gsap.to(card, {
            y: -6,
            duration: 0.38,
            ease: 'power3.out',
          })

          gsap.to(content, {
            y: -2,
            duration: 0.38,
            ease: 'power3.out',
          })

          gsap.to(accentLine, {
            scaleX: 1,
            duration: 0.32,
            ease: 'power2.out',
          })
        }

        const handleLeave = () => {
          gsap.to(card, {
            y: 0,
            duration: 0.38,
            ease: 'power3.out',
          })

          gsap.to(content, {
            y: 0,
            duration: 0.38,
            ease: 'power3.out',
          })

          gsap.to(accentLine, {
            scaleX: 0,
            duration: 0.28,
            ease: 'power2.out',
          })
        }

        card.addEventListener('mouseenter', handleEnter)
        card.addEventListener('mouseleave', handleLeave)

        cleanups.push(() => {
          card.removeEventListener('mouseenter', handleEnter)
          card.removeEventListener('mouseleave', handleLeave)
        })
      })
    }, section)

    return () => {
      cleanups.forEach((cleanup) => cleanup())
      ctx.revert()
    }
  }, [])

  return (
    <section ref={sectionRef} className="section-shell section-shell--comfortable">
      <div className="content-wrap">
        <div ref={labelRef} className="eyebrow mb-8">
          <div className="eyebrow-mark">
            <div className="eyebrow-line" />
            <div className="eyebrow-notch" />
          </div>

          <span className="eyebrow-text">03 — Philosophy</span>
        </div>

        <h2 ref={bigTextRef} className="heading-section heading-section--philosophy">
          Beyond
          <br />
          <span className="text-[var(--color-accent)]">The Frame.</span>
        </h2>

        <div ref={lineRef} className="divider-fade mb-16" />

        <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {pillars.map((p, i) => (
            <article
              key={p.num}
              ref={(el) => (pillarsRef.current[i] = el)}
              className="theme-animate group relative overflow-hidden border border-[color:color-mix(in_srgb,var(--color-fg)_10%,transparent)] bg-[color:color-mix(in_srgb,var(--color-fg)_2.5%,transparent)] p-7 md:p-8"
            >
              <div
                data-card-line
                className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-[var(--color-accent)]"
              />

              <div data-card-content className="relative">
                <div className="theme-animate mb-6 flex items-center justify-between gap-4">
                  <span className="font-display text-[11px] font-black tracking-[0.24em] text-[color:color-mix(in_srgb,var(--color-accent)_78%,transparent)]">
                    {p.num}
                  </span>

                  <div className="eyebrow-mark hidden sm:block">
                    <div className="eyebrow-line w-14 opacity-70 transition-all duration-300 group-hover:w-16" />
                    <div className="eyebrow-notch eyebrow-notch--sm" />
                  </div>
                </div>

                <h3 className="theme-animate m-0 mb-4 font-display text-[clamp(1.5rem,2.1vw,2.1rem)] uppercase leading-[1.02] tracking-[0.04em] text-[var(--color-fg)] transition-colors duration-300 group-hover:text-[var(--color-accent)]">
                  {p.title}
                </h3>

                <p className="theme-animate m-0 max-w-[32ch] font-sans text-[clamp(0.92rem,1.05vw,1.02rem)] font-medium leading-[1.8] tracking-[0.04em] text-[color:color-mix(in_srgb,var(--color-fg)_60%,transparent)]">
                  {p.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}