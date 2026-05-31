import React, { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import CtaButton from '../ui/CtaButton'

gsap.registerPlugin(ScrollTrigger)

export default function Services() {
  const sectionRef = useRef(null)
  const mediaWrapRef = useRef(null)
  const mediaOverlayRef = useRef(null)
  const videoRef = useRef(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const mediaWrap = mediaWrapRef.current
    const overlay = mediaOverlayRef.current
    const video = videoRef.current

    if (!section || !mediaWrap || !overlay || !video) return

    const ctx = gsap.context(() => {
      gsap.set(overlay, { xPercent: -101 })
      gsap.set(video, {
        opacity: 0,
        scale: 1.08,
      })

      const revealTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 65%',
          toggleActions: 'play none none none',
        },
      })

      revealTl
        .to(overlay, {
          xPercent: 0,
          duration: 0.5,
          ease: 'power2.inOut',
        })
        .set(video, { opacity: 1 })
        .to(overlay, {
          xPercent: 101,
          duration: 0.55,
          ease: 'power2.out',
        })
        .to(
          video,
          {
            scale: 1,
            duration: 0.75,
            ease: 'power2.out',
          },
          '-=0.55'
        )
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="services"
      ref={sectionRef}
      className="theme-animate relative flex min-h-screen w-full items-center overflow-hidden bg-[var(--color-bg)] px-[clamp(1.5rem,6vw,6rem)] py-16 text-[var(--color-fg)]"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-y-14 gap-x-10 md:grid-cols-12">
        <div className="relative z-10 flex flex-col items-start md:col-span-5">
          <div className="mb-6 flex items-center gap-4">
            <div className="theme-animate relative hidden md:block">
              <div className="h-px w-20 bg-[var(--color-accent)]" />
              <div className="absolute left-0 h-[10px] w-14 bg-[var(--color-accent)] [clip-path:polygon(0_-1px,100%_-1px,calc(100%_-_10px)_100%,10px_100%)]" />
            </div>

            <span className="theme-animate translate-y-[-1px] font-display text-[10px] font-black uppercase tracking-[0.28em] text-[var(--color-accent)]">
              01 — Services
            </span>
          </div>

          <h2 className="theme-animate m-0 break-words font-display text-[clamp(2.5rem,4.6vw,4.8rem)] font-bold uppercase leading-[0.95] tracking-[0.05em] text-[var(--color-fg)]">
            Digital
            <br />
            Systems
          </h2>

          <p className="theme-animate mt-6 max-w-[30rem] font-sans text-[clamp(0.94rem,1.1vw,1.05rem)] font-medium uppercase leading-[1.7] tracking-[0.14em] text-[color:color-mix(in_srgb,var(--color-fg)_52%,transparent)]">
            Structured web experiences built with motion, clarity, and performance
            in mind — from brand-led websites to interactive systems that feel
            precise, modern, and distinctly authored.
          </p>

          <CtaButton to="/services" className="mt-10">
            View All Services
          </CtaButton>
        </div>

        <div className="theme-animate relative flex w-full flex-col items-start md:col-span-7 md:pl-4 lg:pl-10">
          <div className="theme-animate relative flex w-full items-stretch gap-6">
            <div
              ref={mediaWrapRef}
              className="theme-animate relative flex aspect-[16/10] w-full flex-grow items-center justify-center overflow-hidden rounded-sm bg-[var(--color-surface-offset)] shadow-lg"
            >
              <div
                ref={mediaOverlayRef}
                className="pointer-events-none absolute inset-0 z-[4] bg-[var(--color-accent)] will-change-transform"
              />

              <video
                ref={videoRef}
                className="absolute inset-0 z-[1] h-full w-full object-cover will-change-transform"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/images/digital-systems-poster.jpg"
              >
                <source src="/vid.mp4" type="video/mp4" />
              </video>

            </div>

            <div className="theme-animate pointer-events-none flex select-none items-center justify-center pr-2">
              <span
                className="theme-animate font-display text-[clamp(2rem,3.8vw,3.2rem)] font-black uppercase leading-none tracking-widest text-[var(--color-text)]"
                style={{ writingMode: 'vertical-rl', textOrientation: 'upright' }}
              >
                システム
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}