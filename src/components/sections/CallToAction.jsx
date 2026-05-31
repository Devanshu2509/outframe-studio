import { useLayoutEffect, useRef } from 'react'
import CtaButton from '../ui/CtaButton'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function CallToAction() {
  const sectionRef = useRef(null)
  const textRef = useRef(null)
  const btnRef = useRef(null)
  const lineBottomRef = useRef(null)
  const tickerViewportRef = useRef(null)
  const tickerTrackRef = useRef(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const tickerViewport = tickerViewportRef.current
    const track = tickerTrackRef.current
    if (!section || !tickerViewport || !track) return

    const ctx = gsap.context(() => {
     
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 56 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 68%',
            toggleActions: 'play none none none',
          },
        }
      )

      gsap.fromTo(
        btnRef.current,
        { opacity: 0, y: 28, scale: 0.94 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 64%',
            toggleActions: 'play none none none',
          },
        }
      )

      const clone = track.cloneNode(true)
      clone.setAttribute('aria-hidden', 'true')
      tickerViewport.appendChild(clone)

      const totalWidth = track.offsetWidth

      gsap.set(tickerViewport, { x: 0 })
      gsap.to(tickerViewport, {
        x: -totalWidth,
        duration: 24,
        ease: 'none',
        repeat: -1,
      })

      return () => {
        clone.remove()
      }
    }, section)

    return () => ctx.revert()
  }, [])

  const tickerItems = [
    'Start a Project',
    'Get in Touch',
    'Build Together',
    'Beyond the Code',
  ]

  return (
    <section
      ref={sectionRef}
      className="theme-animate relative w-full overflow-hidden bg-[var(--color-bg)] py-[clamp(5rem,10vw,8rem)] text-[var(--color-fg)]"
    >
      <div className="mx-auto w-full max-w-7xl px-[clamp(1.5rem,6vw,6rem)]">
      </div>

      <div className="mb-14 overflow-hidden">
        <div ref={tickerViewportRef} className="flex w-max will-change-transform">
          <div ref={tickerTrackRef} className="flex items-center gap-10 pr-10">
            {tickerItems.map((t, i) => (
              <span key={i} className="flex items-center gap-10">
                <span className="font-display text-[clamp(2.2rem,4.8vw,4.8rem)] uppercase tracking-[-0.035em] text-[color:color-mix(in_srgb,var(--color-fg)_14%,transparent)]">
                  {t}
                </span>
                <span className="text-[var(--color-accent)] text-[clamp(1.1rem,2vw,1.8rem)]">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-[clamp(1.5rem,6vw,6rem)]">
        <div className="mb-10 flex items-center gap-4">
          <div className="theme-animate relative hidden md:block">
            <div className="h-px w-20 bg-[var(--color-accent)]" />
            <div className="absolute left-0  h-[10px] w-14 bg-[var(--color-accent)] [clip-path:polygon(0_-1px,100%_-1px,calc(100%_-_10px)_100%,10px_100%)]" />
          </div>

          <span className="theme-animate font-display text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-accent)]">
            Start Your Next Build
          </span>
        </div>

        <div
          ref={textRef}
          className="mb-12 max-w-5xl"
        >
          <h2 className="theme-animate m-0 font-display text-[clamp(3.25rem,7vw,8rem)] uppercase leading-[0.88] tracking-[-0.04em] text-[var(--color-fg)]">
            Let&apos;s Build
            <br />
            <span className="text-[var(--color-accent)]">Something</span>
            <br />
            Remarkable.
          </h2>
        </div>

        <div
          ref={btnRef}
          className="flex flex-wrap items-center gap-x-8 gap-y-5"
        >
          <CtaButton to="/contact">Contact Us</CtaButton>

          <CtaButton to="/cases">View All Cases</CtaButton>
        </div>

        <div
          ref={lineBottomRef}
          className="theme-animate mt-16 h-px origin-left bg-[color:color-mix(in_srgb,var(--color-fg)_14%,transparent)]"
        />

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <span className="theme-animate font-display text-[10px] font-bold uppercase tracking-[0.22em] text-[color:color-mix(in_srgb,var(--color-fg)_36%,transparent)]">
            © {new Date().getFullYear()} Outframe Studio. All rights reserved.
          </span>
          <span className="theme-animate font-display text-[10px] font-bold uppercase tracking-[0.22em] text-[color:color-mix(in_srgb,var(--color-fg)_36%,transparent)]">
            Beyond the frame, beyond the code.
          </span>
        </div>
      </div>
    </section>
  )
}