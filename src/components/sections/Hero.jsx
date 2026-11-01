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

    const plusEl = textGroup.querySelector('div')
    const CONTAINER_PADDING = 48
    const GAP = 12

    const measureWidths = () => {
      const plusWidth = plusEl ? plusEl.getBoundingClientRect().width : 0
      return words.map((wordObj) => {
        measure.textContent = wordObj.text
        const wordWidth = measure.getBoundingClientRect().width
        const exactWidth = CONTAINER_PADDING + plusWidth + GAP + (wordWidth * wordObj.scale)
        return Math.ceil(exactWidth) + 4
      })
    }

    let widths = measureWidths()
    let currentIndex = 0

    // Widths depend on the web font and on viewport-based font sizes, so re-measure when either changes
    const remeasure = () => {
      widths = measureWidths()
      gsap.set([container, overlay], { width: widths[currentIndex] })
    }

    let resizeFrame
    const handleResize = () => {
      cancelAnimationFrame(resizeFrame)
      resizeFrame = requestAnimationFrame(remeasure)
    }

    let disposed = false
    document.fonts?.ready.then(() => {
      if (!disposed) remeasure()
    })
    window.addEventListener('resize', handleResize)

    gsap.set(container, { width: widths[0] })
    gsap.set(overlay, { width: widths[0], scaleX: 0, transformOrigin: 'left center' })
    gsap.set(textGroup, { opacity: 0 })
    textSpan.textContent = words[0].text
    gsap.set(textSpan, { scale: words[0].scale, transformOrigin: 'left center' })

    gsap.set(headingOverlay, { scaleX: 0, transformOrigin: 'left center' })
    gsap.set(headingGroup, { opacity: 0 })
    if (introLine) gsap.set(introLine, { scaleX: 0, transformOrigin: 'left center' })
    if (subTag) gsap.set(subTag, { opacity: 0, y: -10 })
    if (mouseIcon) gsap.set(mouseIcon, { opacity: 0 })

    const introTl = gsap.timeline()

    introTl
      .to({}, { duration: 0.2 })
      .to(subTag, { opacity: 0.7, y: 0, duration: 0.5, ease: 'power2.out' })
      .add('revealStart', '-=0.2')
      .to(headingOverlay, { scaleX: 1, duration: 0.6, ease: 'power2.inOut' }, 'revealStart')
      .set(headingGroup, { opacity: 1 }, 'revealStart+=0.6')
      .set(headingOverlay, { transformOrigin: 'right center' }, 'revealStart+=0.6')
      .to(headingOverlay, { scaleX: 0, duration: 0.68, ease: 'power3.out' }, 'revealStart+=0.6')
      .set(overlay, { transformOrigin: 'left center' }, 'revealStart+=0.4')
      .to(overlay, { scaleX: 1, duration: 0.6, ease: 'power2.inOut' }, 'revealStart+=0.4')
      .set(textGroup, { opacity: 1 }, 'revealStart+=1.0')
      .set(overlay, { transformOrigin: 'right center' }, 'revealStart+=1.0')
      .to(overlay, { scaleX: 0, duration: 0.68, ease: 'power3.out' }, 'revealStart+=1.0')
      .to(introLine, { scaleX: 1, duration: 0.8, ease: 'power3.out' }, 'revealStart+=0.5')
      .to(mouseIcon, { opacity: 0.8, duration: 0.5, ease: 'power2.out' }, 'revealStart+=1.3')

    const masterTl = gsap.timeline({ repeat: -1 })

    words.forEach((currentWordObj, index) => {
      const nextIndex = (index + 1) % words.length
      const nextWord = words[nextIndex].text
      const nextScale = words[nextIndex].scale

      masterTl
        .to({}, { duration: 2.2 })
        .to(textGroup, { opacity: 0, duration: 0.2, ease: 'power2.out' })
        .add(() => {
          currentIndex = nextIndex
          gsap.set([container, overlay], { width: widths[nextIndex] })
          textSpan.textContent = nextWord
          gsap.set(textSpan, { scale: nextScale })
        })
        .set(overlay, { transformOrigin: 'left center' })
        .to(overlay, { scaleX: 1, duration: 0.6, ease: 'power2.inOut' })
        .add(() => {
          gsap.set(textGroup, { opacity: 1 })
        })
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
        pointerEvents: targetOpacity === 0 ? 'none' : 'auto',
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      disposed = true
      cancelAnimationFrame(resizeFrame)
      window.removeEventListener('resize', handleResize)
      introTl.kill()
      masterTl.kill()
      wheelTl?.kill()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden max-[900px]:min-h-[70svh]"
    >
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-40 dark:opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(to right, color-mix(in srgb, var(--color-fg) 6%, transparent) 1px, transparent 1px),
            linear-gradient(to bottom, color-mix(in srgb, var(--color-fg) 6%, transparent) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      <HeroBlob />

      <div className="relative z-2 flex w-full justify-center px-6 py-12 max-[900px]:px-5 min-[901px]:justify-start min-[901px]:py-24 min-[901px]:pl-[clamp(18rem,18.5vw,25.5rem)] min-[901px]:pr-[clamp(2rem,4vw,4rem)]">
        <div className="mt-0 flex w-full max-w-280 flex-col items-center text-center min-[901px]:mt-[2.8vh] min-[901px]:items-start min-[901px]:text-left">
          <span
            ref={subTagRef}
            className="theme-animate block font-display text-[clamp(1.55rem,1vw+1rem,2.1rem)] tracking-[0.17em] text-[color:color-mix(in_srgb,var(--color-fg)_70%,transparent)] min-[901px]:ml-[0.3rem]"
          >
            {'<HELLO WORLD/>'}
          </span>

          <div className="mt-3 flex w-full items-center justify-center gap-4 min-[901px]:justify-start min-[901px]:gap-[clamp(1.4rem,2.2vw,1.95rem)]">
            <div className="relative inline-flex items-center overflow-hidden">
              <div ref={headingOverlayRef} className="reveal-overlay z-[3]" />
              <h1
                ref={headingGroupRef}
                className="theme-animate m-0 font-display text-[clamp(4.2rem,9.5vw,5.5rem)] leading-[0.9] tracking-[-0.04em] will-change-opacity min-[901px]:text-[clamp(5.9rem,8.7vw,9.4rem)]"
              >
                OUTFRAME
              </h1>
            </div>

            <div
              ref={introLineRef}
              className="theme-animate hidden h-px w-[clamp(11rem,17vw,16rem)] translate-y-2.75 bg-[var(--color-line)] will-change-transform min-[901px]:block"
            />
          </div>

          <div className="mt-[-0.1rem] flex w-full justify-center min-[901px]:justify-start">
            <div
              ref={containerRef}
              className="relative inline-flex min-h-[clamp(3rem,8vw,4rem)] items-center justify-center gap-3 overflow-hidden px-4 py-[0.18em] will-change-[width] max-w-full min-[641px]:min-h-[clamp(4.2rem,9vw,6.2rem)] min-[901px]:min-h-[clamp(6.2rem,8.4vw,8.6rem)] min-[901px]:justify-start min-[901px]:px-6"
            >
              <div
                ref={overlayRef}
                className="reveal-overlay inset-y-0 left-0 right-auto z-[3]"
              />

              <div
                ref={textGroupRef}
                className="relative z-[2] flex items-center justify-center gap-3 overflow-visible will-change-opacity min-[901px]:justify-start"
              >
                <div className="theme-animate translate-y-[-0.05em] font-display text-[clamp(1.8rem,6.5vw,2.4rem)] leading-[1.08] text-[color:color-mix(in_srgb,var(--color-fg)_40%,transparent)] min-[641px]:text-[clamp(2.5rem,6vw,4rem)] min-[901px]:text-[clamp(4rem,5vw,5.9rem)]">
                  +
                </div>

                <span
                  ref={textSpanRef}
                  className="theme-animate block whitespace-nowrap pb-[0.12em] font-display text-[clamp(2rem,7vw,2.5rem)] leading-[1.12] tracking-[-0.035em] min-[641px]:text-[clamp(3rem,8vw,5rem)] min-[901px]:text-[clamp(4.8rem,6.4vw,7.1rem)]"
                />
              </div>
            </div>

            <span
              ref={measureRef}
              className="pointer-events-none absolute left-0 top-0 invisible block whitespace-nowrap pb-[0.12em] font-display text-[clamp(1.8rem,7vw,2.5rem)] leading-[1.12] tracking-[-0.035em] opacity-0 min-[641px]:text-[clamp(3rem,8vw,5rem)] min-[901px]:text-[clamp(4.8rem,6.4vw,7.1rem)]"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      <div
        ref={mouseIconRef}
        className="theme-animate absolute bottom-[2.2rem] left-1/2 h-[42px] w-[24px] -translate-x-1/2 rounded-full border border-[color:color-mix(in_srgb,var(--color-fg)_28%,transparent)] transition-opacity duration-300 will-change-opacity max-[900px]:hidden"
      >
        <div
          ref={scrollIndicatorRef}
          className="absolute left-1/2 top-2 h-[9px] w-[3px] -translate-x-1/2 rounded-full bg-[color:color-mix(in_srgb,var(--color-fg)_56%,transparent)]"
        />
      </div>
    </section>
  )
}