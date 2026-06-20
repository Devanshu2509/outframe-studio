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
      className="section-shell section-shell--centered py-16"
    >
      <div className="content-wrap grid grid-cols-1 items-center gap-y-14 gap-x-10 md:grid-cols-12">
        <div className="relative z-10 flex flex-col items-start md:col-span-5">
          <div className="eyebrow mb-6">
            <div className="eyebrow-mark">
              <div className="eyebrow-line" />
              <div className="eyebrow-notch" />
            </div>

            <span className="eyebrow-text translate-y-[-1px]">
              01 — Services
            </span>
          </div>

          <h2 className="heading-section heading-section--services">
            Digital
            <br />
            Systems
          </h2>

          <p className="body-lead mt-6">
            Structured web experiences built with motion, clarity, and performance
            in mind — from brand-led websites to interactive systems that feel
            precise, modern, and distinctly authored.
          </p>

          <CtaButton to="/services" className="mt-10">
            View All Services
          </CtaButton>
        </div>

        <div className="theme-animate relative flex w-full flex-col items-start md:col-span-7 md:pl-4 lg:pl-10">
          <div className="relative flex w-full items-stretch gap-6">
            <div ref={mediaWrapRef} className="media-frame">
              <div ref={mediaOverlayRef} className="media-reveal" />

              <video
                ref={videoRef}
                className="media-cover z-[1]"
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

            <div className="media-aside">
              <span
                className="media-aside-text"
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
