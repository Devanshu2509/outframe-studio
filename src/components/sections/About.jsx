import React, { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import CtaButton from '../ui/CtaButton'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef(null)
  const imageContainerRef = useRef(null)
  const imageOverlayRef = useRef(null)
  const imageRef = useRef(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      const overlay = imageOverlayRef.current
      const img = imageRef.current
      const container = imageContainerRef.current

      if (!overlay || !img || !container) return

      gsap.set(container, {
        overflow: 'hidden',
      })

      gsap.set([overlay, img], {
        willChange: 'transform, opacity',
        force3D: true,
      })

      gsap.set(overlay, {
        x: '-101%',
      })

      gsap.set(img, {
        opacity: 0,
        scale: 1.04,
        transformOrigin: 'center center',
      })

      const revealTl = gsap.timeline({
        defaults: {
          ease: 'power2.out',
        },
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          toggleActions: 'play none none none',
          once: true,
        },
      })

      revealTl
        .to(overlay, {
          x: '0%',
          duration: 0.45,
          ease: 'power2.inOut',
        })
        .set(img, {
          opacity: 1,
        })
        .to(overlay, {
          x: '101%',
          duration: 0.5,
          ease: 'power2.out',
        })
        .to(
          img,
          {
            scale: 1,
            duration: 0.65,
            ease: 'power2.out',
          },
          '-=0.5'
        )
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-shell section-shell--centered py-20"
    >
      <div className="content-wrap grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="theme-animate flex flex-col items-start justify-center lg:col-span-6">
          <h2 className="heading-section heading-section--about">
            OUTFRAME
          </h2>

          <p className="body-about mb-8">
            WE DO NOT USE WEBSITE BUILDERS LIKE WORDPRESS, WIX OR OTHER LIMITED PLATFORMS. WE WORK WITH CODE AND ADVANCED FRAMEWORKS LIKE{' '}
            <span className="theme-animate inline-block border-b border-[color:color-mix(in_oklab,var(--color-accent)_30%,transparent)] font-black text-[var(--color-accent)]">
              NEXT.JS AND OTHER TECHNOLOGIES
            </span>
            . WHICH ALLOWS US TO DELIVER FASTER, SCALABLE AND CUSTOMIZED SOLUTIONS WITH MUCH BETTER RESULTS.
          </p>

          <p className="body-about mb-10">
            OUTFRAME IS A BRAND FOCUSED ON CREATING UNIQUE WEB SOLUTIONS – FROM WEBSITES TO COMPLETE SYSTEMS – DESIGNED TO TAKE YOUR BUSINESS TO A NEW DIGITAL LEVEL. EACH PROJECT IS CUSTOM-MADE, WITH STRATEGIC CODE AND DESIGN ALIGNED WITH YOUR BRAND'S IDENTITY. HERE, EVERY DETAIL IS THOUGHT OUT TO GO BEYOND THE FRAME, BEYOND THE CODE.
          </p>

          <CtaButton href="#contact" className="mt-2">
            Contact Us
          </CtaButton>
        </div>

        <div className="theme-animate relative mb-6 flex w-full flex-col items-start self-end lg:col-span-6 lg:mt-12">
          <div className="eyebrow mb-6">
            <div className="eyebrow-mark max-[640px]:hidden">
              <div className="eyebrow-line" />
              <div className="eyebrow-notch" />
            </div>

            <span className="eyebrow-text eyebrow-text--sans translate-y-[-1px]">
              BEYOND THE FRAME, BEYOND THE CODE
            </span>
          </div>

          <div className="theme-animate relative flex w-full items-stretch gap-6">
            <div
              ref={imageContainerRef}
              className="media-frame relative overflow-hidden"
            >
              <div
                ref={imageOverlayRef}
                className="media-reveal pointer-events-none absolute inset-0 z-[3] will-change-transform"
              />

              <img
                ref={imageRef}
                src="/bird.jpg"
                alt="Profile"
                className="media-fill will-change-transform"
              />
            </div>

            <div className="media-aside">
              <span
                className="media-aside-text"
                style={{ writingMode: 'vertical-rl', textOrientation: 'upright' }}
              >
                プロフィール
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}