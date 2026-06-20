import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import HeroScene from '../three/HeroScene'

const words = [
  { text: 'SYSTEMS', scale: 1 },
  { text: 'SOLUTIONS', scale: 1 },
  { text: 'WEBSITES', scale: 1 },
  { text: 'APPS', scale: 0.85 },
]

function HeroBlob() {
  return (
    <div className="hero-canvas pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <HeroScene />

      <div
        className="theme-animate absolute inset-y-0 right-0 w-[28%] opacity-[0.04] dark:opacity-[0.1]"
        style={{
          background:
            'linear-gradient(90deg, rgba(0,0,0,0.045) 0%, rgba(0,0,0,0.02) 42%, rgba(0,0,0,0) 100%)',
        }}
      />

      <div
        className="theme-animate absolute right-[-8%] top-[-6%] h-[72%] w-[42%] opacity-[0.08] dark:opacity-[0.18]"
        style={{
          background:
            'radial-gradient(circle at 62% 22%, rgba(255,90,90,0.1), transparent 0 22%), radial-gradient(circle at 70% 40%, rgba(255,70,70,0.06), transparent 0 26%)',
          filter: 'blur(16px)',
        }}
      />
    </div>
  )
}



export default function Hero() {
  const headingGroupRef = useRef(null)
  const headingOverlayRef = useRef(null)
  const introLineRef = useRef(null)
  const subTagRef = useRef(null)

  const containerRef = useRef(null)
  const textGroupRef = useRef(null)
  const textSpanRef = useRef(null)
  const overlayRef = useRef(null)
  const measureRef = useRef(null)

  const mouseIconRef = useRef(null)
  const scrollIndicatorRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    const textGroup = textGroupRef.current
    const textSpan = textSpanRef.current
    const overlay = overlayRef.current
    const measure = measureRef.current
    const mouseIcon = mouseIconRef.current
    const scrollIndicator = scrollIndicatorRef.current

    const headingGroup = headingGroupRef.current
    const headingOverlay = headingOverlayRef.current
    const introLine = introLineRef.current
    const subTag = subTagRef.current

    if (!container || !textGroup || !textSpan || !overlay || !measure) return

    // Measure the exact layout components
    const plusEl = textGroup.querySelector('div')
    const plusWidth = plusEl ? plusEl.getBoundingClientRect().width : 0
    const CONTAINER_PADDING = 48
    const GAP = 12

    // Pre-measure loop words properly
    const widths = words.map(wordObj => {
      measure.textContent = wordObj.text
      const wordWidth = measure.getBoundingClientRect().width
      const exactWidth = CONTAINER_PADDING + plusWidth + GAP + (wordWidth * wordObj.scale)
      return Math.ceil(exactWidth) + 4
    })

    // Initialize Infinite word states
    gsap.set(container, { width: widths[0] })
    gsap.set(overlay, { width: widths[0], scaleX: 0, transformOrigin: 'left center' })
    gsap.set(textGroup, { opacity: 0 })
    textSpan.textContent = words[0].text
    gsap.set(textSpan, { scale: words[0].scale, transformOrigin: 'left center' })

    // Initialize Intro heading states
    gsap.set(headingOverlay, { scaleX: 0, transformOrigin: 'left center' })
    gsap.set(headingGroup, { opacity: 0 })
    if (introLine) gsap.set(introLine, { scaleX: 0, transformOrigin: 'left center' })
    if (subTag) gsap.set(subTag, { opacity: 0, y: -10 })
    if (mouseIcon) gsap.set(mouseIcon, { opacity: 0 })

    const introTl = gsap.timeline()

    // --- OVERLAPPED REVEAL ANIMATION ---
    introTl
      .to({}, { duration: 0.2 })
      .to(subTag, { opacity: 0.7, y: 0, duration: 0.5, ease: 'power2.out' })
      .add('revealStart', '-=0.2') // We create a master timestamp label here
      
      // 1. TOP TEXT (OUTFRAME) - Starts exactly at 'revealStart' (0ms)
      .to(headingOverlay, { scaleX: 1, duration: 0.6, ease: 'power2.inOut' }, 'revealStart')
      .set(headingGroup, { opacity: 1 }, 'revealStart+=0.6') 
      .set(headingOverlay, { transformOrigin: 'right center' }, 'revealStart+=0.6')
      .to(headingOverlay, { scaleX: 0, duration: 0.68, ease: 'power3.out' }, 'revealStart+=0.6')

      // 2. BOTTOM TEXT (+ SYSTEMS) - Starts exactly 400ms (0.4s) AFTER 'revealStart'
      .set(overlay, { transformOrigin: 'left center' }, 'revealStart+=0.4')
      .to(overlay, { scaleX: 1, duration: 0.6, ease: 'power2.inOut' }, 'revealStart+=0.4')
      .set(textGroup, { opacity: 1 }, 'revealStart+=1.0') // 0.4s delay + 0.6s duration = 1.0s
      .set(overlay, { transformOrigin: 'right center' }, 'revealStart+=1.0')
      .to(overlay, { scaleX: 0, duration: 0.68, ease: 'power3.out' }, 'revealStart+=1.0')

      // 3. SEPARATOR LINE - Sweeps in smoothly right after the top text covers
      .to(introLine, { scaleX: 1, duration: 0.8, ease: 'power3.out' }, 'revealStart+=0.5')

      // 4. MOUSE ICON - Fades in near the end
      .to(mouseIcon, { opacity: 0.8, duration: 0.5, ease: 'power2.out' }, 'revealStart+=1.3')
    // --- INFINITE TEXT REVEAL LOOP ---
    const masterTl = gsap.timeline({ repeat: -1 })

    words.forEach((currentWordObj, index) => {
      const nextIndex = (index + 1) % words.length
      const nextWidth = widths[nextIndex]
      const nextWord = words[nextIndex].text
      const nextScale = words[nextIndex].scale

      masterTl
        .to({}, { duration: 2.2 })
        .to(textGroup, { opacity: 0, duration: 0.2, ease: 'power2.out' })
        .add(() => {
          gsap.set([container, overlay], { width: nextWidth })
          textSpan.textContent = nextWord
          gsap.set(textSpan, { scale: nextScale })
        })
        .set(overlay, { transformOrigin: 'left center' })
        .to(overlay, { scaleX: 1, duration: 0.6, ease: 'power2.inOut' })
        .add(() => { gsap.set(textGroup, { opacity: 1 }) })
        .set(overlay, { transformOrigin: 'right center' })
        .to(overlay, { scaleX: 0, duration: 0.68, ease: 'power3.out' })
    })

    masterTl.pause()
    introTl.eventCallback('onComplete', () => masterTl.play())

    let wheelTl
    if (scrollIndicator) {
      wheelTl = gsap.timeline({ repeat: -1 })
      wheelTl
        .set(scrollIndicator, { y: 0, opacity: 0 })
        .to(scrollIndicator, { opacity: 1, duration: 0.3 })
        .to(scrollIndicator, { y: 14, duration: 0.9, ease: 'power2.out' }, '-=0.1')
        .to(scrollIndicator, { opacity: 0, duration: 0.3 }, '-=0.3')
        .to({}, { duration: 0.3 })
    }

    const handleScroll = () => {
      if (!mouseIcon || introTl.isActive()) return
      const scrollY = window.scrollY
      const progress = Math.min(scrollY / 120, 1)
      const targetOpacity = (1 - progress) * 0.8

      gsap.set(mouseIcon, { 
        opacity: targetOpacity,
        pointerEvents: targetOpacity === 0 ? 'none' : 'auto'
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      introTl.kill()
      masterTl.kill()
      wheelTl?.kill()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <section id="home" className="relative flex min-h-screen max-[900px]:min-h-[70svh] items-center overflow-hidden">
      {/* Background Grid */}
      <div 
        className="absolute inset-0 z-0 opacity-40 dark:opacity-20 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, color-mix(in_srgb, var(--color-fg) 6%, transparent) 1px, transparent 1px),
            linear-gradient(to bottom, color-mix(in_srgb, var(--color-fg) 6%, transparent) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      <HeroBlob />

      <div className="relative z-2 w-full py-24 max-[900px]:py-12 px-[clamp(2rem,4vw,4rem)] pl-[clamp(25.5rem,18.5vw,18.5rem)] max-[900px]:pl-[clamp(4.8rem,5vw,5rem)] max-[900px]:pr-[clamp(1.5rem,5vw,5rem)]">
        <div className="mt-[2.8vh] w-full max-w-280 max-[640px]:mt-0">
          <span 
            ref={subTagRef}
            className="theme-animate ml-[0.3rem] block font-display text-[clamp(1.55rem,1vw+1rem,2.1rem)] tracking-[0.17em] text-[color:color-mix(in_srgb,var(--color-fg)_70%,transparent)]"
          >
            {'<HELLO WORLD/>'}
          </span>

          <div className="mt-3 flex items-center gap-[clamp(1.4rem,2.2vw,1.95rem)]">
            <div className="relative inline-flex items-center overflow-hidden">
              <div
                ref={headingOverlayRef}
                className="reveal-overlay z-[3]"
              />
              <h1 
                ref={headingGroupRef}
                className="theme-animate m-0 font-display text-[clamp(5.9rem,8.7vw,9.4rem)] leading-[0.9] tracking-[-0.04em] max-[900px]:text-[clamp(4.5rem,9.5vw,5.5rem)] max-[640px]:text-[clamp(4.2rem,9.5vw,3.2rem)] will-change-opacity"
              >
                OUTFRAME
              </h1>
            </div>

            <div 
              ref={introLineRef}
              className="theme-animate h-px w-[clamp(11rem,17vw,16rem)] translate-y-2.75 bg-[var(--color-line)] max-[640px]:hidden will-change-transform" 
            />
          </div>

          <div className="mt-[-0.1rem]">
            <div 
              ref={containerRef} 
              className="relative inline-flex items-center gap-3 px-6 py-[0.18em] min-h-[clamp(6.2rem,8.4vw,8.6rem)] overflow-hidden will-change-[width] max-[900px]:min-h-[clamp(4.2rem,9vw,6.2rem)] max-[640px]:min-h-[clamp(3rem,8vw,4rem)] max-[640px]:px-4"
            >
              <div
                ref={overlayRef}
                className="reveal-overlay inset-y-0 left-0 right-auto z-[3]"
              />

              <div ref={textGroupRef} className="relative z-[2] flex items-center gap-3 overflow-visible will-change-opacity">
                <div className="theme-animate font-display text-[clamp(4rem,5vw,5.9rem)] leading-[1.08] text-[color:color-mix(in_srgb,var(--color-fg)_40%,transparent)] translate-y-[-0.05em] max-[900px]:text-[clamp(2.5rem,6vw,4rem)] max-[640px]:text-[clamp(1.8rem,6.5vw,2.4rem)]">
                  +
                </div>

                <span 
                  ref={textSpanRef} 
                  className="theme-animate block whitespace-nowrap pb-[0.12em] font-display text-[clamp(4.8rem,6.4vw,7.1rem)] leading-[1.12] tracking-[-0.035em] max-[900px]:text-[clamp(3rem,8vw,5rem)] max-[640px]:text-[clamp(2rem,7vw,2.5rem)]"
                />
              </div>
            </div>

            <span
              ref={measureRef}
              className="pointer-events-none absolute left-0 top-0 block whitespace-nowrap pb-[0.12em] font-display text-[clamp(4.8rem,6.4vw,7.1rem)] leading-[1.12] tracking-[-0.035em] max-[900px]:text-[clamp(3rem,8vw,5rem)] max-[640px]:text-[clamp(1.8rem,7vw,2.5rem)] opacity-0 invisible"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      <div 
        ref={mouseIconRef}
        className="theme-animate absolute bottom-[2.2rem] left-1/2 h-[42px] w-[24px] -translate-x-1/2 rounded-full border border-[color:color-mix(in_srgb,var(--color-fg)_28%,transparent)] transition-opacity duration-300 will-change-opacity"
      >
        <div 
          ref={scrollIndicatorRef}
          className="absolute left-1/2 top-2 h-[9px] w-[3px] -translate-x-1/2 rounded-full bg-[color:color-mix(in_srgb,var(--color-fg)_56%,transparent)]" 
        />
      </div>
    </section>
  )
}