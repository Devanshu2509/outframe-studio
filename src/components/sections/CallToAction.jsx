import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function CallToAction() {
  const sectionRef = useRef(null)
  const textRef = useRef(null)
  const btnRef = useRef(null)
  const lineTopRef = useRef(null)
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
        [lineTopRef.current, lineBottomRef.current],
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.1,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 72%',
            toggleActions: 'play none none none',
          },
        }
      )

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
        <div
          ref={lineTopRef}
          className="theme-animate mb-14 h-px origin-left bg-[color:color-mix(in_srgb,var(--color-fg)_14%,transparent)]"
        />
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
            <div className="absolute left-0 top-[6px] h-[10px] w-14 bg-[var(--color-accent)] [clip-path:polygon(0_-1px,100%_-1px,calc(100%_-_10px)_100%,10px_100%)]" />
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
          <Link
            to="/contact"
            className="theme-animate group relative inline-flex items-center gap-5 overflow-hidden bg-[var(--color-accent)] px-10 py-5 font-display text-sm font-black uppercase tracking-[0.18em] text-[var(--color-button-text)] [clip-path:polygon(0_0,100%_0,100%_calc(100%_-_8px),calc(100%_-_8px)_100%,0_100%)] transition-all duration-300 hover:brightness-95 active:scale-[0.98]"
          >
            <span className="translate-y-[0.05em]">Contact Us</span>
            <svg
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>

          <Link
            to="/cases"
            className="theme-animate group inline-flex items-center gap-3 font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[color:color-mix(in_srgb,var(--color-fg)_62%,transparent)] transition-colors duration-200 hover:text-[var(--color-fg)]"
          >
            <span>View All Cases</span>
            <svg
              className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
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