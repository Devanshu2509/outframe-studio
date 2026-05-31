import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef(null)
  const imageContainerRef = useRef(null)
  const imageOverlayRef = useRef(null)
  const imageRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const overlay = imageOverlayRef.current
    const img = imageRef.current

    if (!section || !overlay || !img) return

    gsap.set(overlay, { xPercent: -101 })
    gsap.set(img, { opacity: 0, scale: 1.08 }) 

    const revealTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 65%',
        toggleActions: 'play none none none',
      }
    })

    revealTl
      .to(overlay, {
        xPercent: 0,
        duration: 0.5,
        ease: 'power2.inOut',
      })
     
      .set(img, { opacity: 1 })
      
      .to(overlay, {
        xPercent: 101,
        duration: 0.55,
        ease: 'power2.out',
      })
      .to(img, {
        scale: 1,
        duration: 0.75,
        ease: 'power2.out'
      }, '-=0.55')

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  return (
    <section 
      id="about"
      ref={sectionRef}
      className="theme-animate relative flex min-h-screen w-full items-center overflow-hidden bg-[var(--color-bg)] px-[clamp(1.5rem,6vw,6rem)] py-20 text-[var(--color-text)]"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        
        {/* LEFT COLUMN: TEXT CONTENT */}
        <div className="theme-animate flex flex-col items-start justify-center lg:col-span-6">
          <h2 className="theme-animate mb-8 m-0 font-display text-[clamp(2rem,3.2vw,2.8rem)] font-black uppercase tracking-wider text-[var(--color-text)]">
            OUTFRAME
          </h2>

          <p className="theme-animate mb-8 m-0 text-justify font-sans text-[clamp(0.9rem,1.1vw,1.05rem)] font-bold uppercase leading-[1.7] tracking-wider text-[var(--color-text)]">
            WE DO NOT USE WEBSITE BUILDERS LIKE WORDPRESS, WIX OR OTHER LIMITED PLATFORMS. WE WORK WITH CODE AND ADVANCED FRAMEWORKS LIKE{' '}
            <span className="theme-animate inline-block border-b border-[color:color-mix(in_oklab,var(--color-accent)_30%,transparent)] font-black text-[var(--color-accent)]">
              NEXT.JS AND OTHER TECHNOLOGIES
            </span>
            . WHICH ALLOWS US TO DELIVER FASTER, SCALABLE AND CUSTOMIZED SOLUTIONS WITH MUCH BETTER RESULTS.
          </p>

          <p className="theme-animate mb-10 m-0 text-justify font-sans text-[clamp(0.9rem,1.1vw,1.05rem)] font-bold uppercase leading-[1.7] tracking-wider text-[var(--color-text)]">
            OUTFRAME IS A BRAND FOCUSED ON CREATING UNIQUE WEB SOLUTIONS – FROM WEBSITES TO COMPLETE SYSTEMS – DESIGNED TO TAKE YOUR BUSINESS TO A NEW DIGITAL LEVEL. EACH PROJECT IS CUSTOM-MADE, WITH STRATEGIC CODE AND DESIGN ALIGNED WITH YOUR BRAND'S IDENTITY. HERE, EVERY DETAIL IS THOUGHT OUT TO GO BEYOND THE FRAME, BEYOND THE CODE.
          </p>

          <a
            href="#contact"
            className="theme-animate group relative mt-2 inline-flex items-center justify-between gap-4 overflow-hidden bg-[var(--color-accent)] px-7 py-4 font-sans text-sm font-black uppercase tracking-[0.16em] text-[var(--color-button-text)] no-underline [clip-path:polygon(0_0,100%_0,100%_calc(100%_-_8px),calc(100%_-_8px)_100%,0_100%)] transition-all duration-300 hover:brightness-95 active:scale-[0.98]"
          >
            <svg
              className="theme-animate h-4 w-4 shrink-0 translate-y-[0.02em] text-[var(--color-button-text)] transition-transform duration-300 group-hover:translate-x-1"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
            <span className="theme-animate translate-y-[0.05em] text-[var(--color-button-text)]">
              Contact Us
            </span>
          </a>
        </div>

        {/* RIGHT COLUMN: ASSETS & DESIGN ELEMENTS */}
        <div className="theme-animate relative mb-6 flex w-full flex-col items-start self-end lg:col-span-6 lg:mt-12">
          
          {/* Sub-tag Section Indicator */}
          <div className="theme-animate mb-6 flex items-center gap-4">
            <div className="theme-animate relative hidden max-[640px]:hidden md:block">
              <div className="theme-animate h-px w-20 bg-[var(--color-accent)]" />
              <div
                className="theme-animate absolute left-0 h-[10px] w-14 bg-[var(--color-accent)] [clip-path:polygon(0_-1px,100%_-1px,calc(100%_-_10px)_100%,10px_100%)]"
              />
            </div>

            <span className="theme-animate translate-y-[-1px] font-sans text-[10px] font-black uppercase tracking-[0.18em] text-[var(--color-accent)]">
              BEYOND THE FRAME, BEYOND THE CODE
            </span>
          </div>

          {/* Media Wrap with Japanese Vertical Banner */}
          <div className="theme-animate relative flex w-full items-stretch gap-6">
            
            {/* Animated Image Wrapper Container */}
            <div 
              ref={imageContainerRef}
              className="theme-animate relative flex aspect-[16/10] flex-grow items-center justify-center overflow-hidden rounded-sm bg-[var(--color-surface-offset)] shadow-lg"
            >
              {/* Sliding Block-Reveal Overlay Mask */}
              <div
                ref={imageOverlayRef}
                className="pointer-events-none absolute inset-0 z-[3] w-full h-full bg-[var(--color-accent)] will-change-transform"
              />

              <img
                ref={imageRef}
                src="/bird.jpg"
                alt="Profile"
                className="h-full w-full object-cover will-change-transform"
              />
            </div>

            {/* Vertical Asian Calligraphy Asset */}
            <div className="theme-animate pointer-events-none flex select-none items-center justify-center pr-2">
              <span
                className="theme-animate font-display text-[clamp(2rem,3.8vw,3.2rem)] font-black uppercase leading-none tracking-widest text-[var(--color-text)]"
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