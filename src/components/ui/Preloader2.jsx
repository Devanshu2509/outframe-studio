import { useEffect, useState, useRef } from 'react'
import gsap from 'gsap'

const ASSETS_TO_PRELOAD = [
  '/lumia.jpg',
  '/vertex.jpg',
  '/koan.jpg',
  '/forma.jpg',
  '/echo.jpg',
  '/nova.jpg'
]

const VIDEOS_TO_PRELOAD = [
  '/videos/brand-strategy.mp4',
  '/videos/brand-identity.mp4',
  '/videos/website.mp4',
  '/videos/digital-product.mp4',
  '/videos/ecommerce.mp4',
  '/videos/content-design.mp4'
]

export default function Preloader2({ onExitStart, onComplete }) {
  const [progress, setProgress] = useState(0)
  const preloaderRef = useRef(null)
  
  const lineTopRef = useRef(null)
  const lineRightRef = useRef(null)
  const lineBottomRef = useRef(null)
  const lineLeftRef = useRef(null)
  
  const progressProxy = useRef({ value: 0 })
  const introCompletedRef = useRef(false)
  const loadingCompleteRef = useRef(false)
  const hasExitedRef = useRef(false)

  // Use refs to store props so they do not trigger useEffect re-runs
  const onExitStartRef = useRef(onExitStart)
  const onCompleteRef = useRef(onComplete)

  // Keep references to functions updated on every render
  useEffect(() => {
    onExitStartRef.current = onExitStart
    onCompleteRef.current = onComplete
  }, [onExitStart, onComplete])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const progress = progressProxy.current

    let progressTimeout = null
    let fallbackTimer = null
    let isCleanedUp = false

    // 1. Define the exit animation as a standard local function
    const triggerExit = () => {
      if (hasExitedRef.current) return
      hasExitedRef.current = true

      // Trigger app mount immediately so it reveals as preloader fades out
      if (onExitStartRef.current) onExitStartRef.current()

      // Fade out and scale up (matching original preloader exit sequence)
      gsap.to(preloaderRef.current, {
        opacity: 0,
        scale: 1.02,
        duration: 0.8,
        ease: 'power3.inOut',
        onComplete: () => {
          document.body.style.overflow = ''
          if (onCompleteRef.current) onCompleteRef.current()
        }
      })
    }

    // 2. Setup the GSAP context for the entry animations
    const ctx = gsap.context(() => {
      // Initialize GSAP states directly to avoid conflict with Tailwind styles
      gsap.set('.char', { yPercent: 100, opacity: 0 })
      gsap.set('.logo-dot', { scale: 0, opacity: 0 })

      // Intro Animation Timeline
      const tl = gsap.timeline({
        onComplete: () => {
          introCompletedRef.current = true
          if (loadingCompleteRef.current) {
            triggerExit()
          }
        }
      })

      // Draw border lines clockwise sequentially
      tl.to(lineTopRef.current, { scaleX: 1, duration: 0.35, ease: 'power2.inOut' })
        .to(lineRightRef.current, { scaleY: 1, duration: 0.35, ease: 'power2.inOut' })
        .to(lineBottomRef.current, { scaleX: 1, duration: 0.35, ease: 'power2.inOut' })
        .to(lineLeftRef.current, { scaleY: 1, duration: 0.35, ease: 'power2.inOut' })

      // Pop corner dots
      tl.to('.logo-dot', {
        scale: 1,
        opacity: 1,
        duration: 0.4,
        stagger: 0.06,
        ease: 'back.out(2)',
      }, '-=0.2')

      // Stagger characters inside (flipping/sliding up)
      tl.to('.char', {
        yPercent: 0,
        opacity: 1,
        duration: 0.55,
        stagger: 0.05,
        ease: 'power3.out',
      }, '-=0.35')
    }, preloaderRef)

    // 3. Progress counter animation
    const animateProgressTo = (targetPercentage) => {
      if (isCleanedUp) return
      gsap.to(progressProxy.current, {
        value: targetPercentage,
        duration: 1.6,
        ease: 'power1.inOut',
        onUpdate: () => {
          const currentVal = Math.round(progressProxy.current.value)
          setProgress(currentVal)
          
          if (currentVal >= 100) {
            loadingCompleteRef.current = true
            if (introCompletedRef.current) {
              triggerExit()
            }
          }
        }
      })
    }

    // 4. Asset loading logic (or fallback to simulated progress loop)
    const totalAssets = ASSETS_TO_PRELOAD.length + VIDEOS_TO_PRELOAD.length
    if (totalAssets > 0) {
      let loadedAssets = 0

      // Fallback timer: resolve loading after 7.5s even if an asset fails/hangs (videos take longer)
      fallbackTimer = setTimeout(() => {
        if (!isCleanedUp) {
          animateProgressTo(100)
        }
      }, 7500)

      const handleAssetLoaded = () => {
        if (isCleanedUp) return
        loadedAssets++
        const percentComplete = (loadedAssets / totalAssets) * 100
        animateProgressTo(percentComplete)
        
        if (loadedAssets === totalAssets) {
          clearTimeout(fallbackTimer)
        }
      }

      // Preload images
      ASSETS_TO_PRELOAD.forEach(src => {
        const img = new Image()
        img.onload = img.onerror = handleAssetLoaded
        img.src = src
      })

      // Preload videos
      VIDEOS_TO_PRELOAD.forEach(src => {
        const video = document.createElement('video')
        video.preload = 'auto'
        video.muted = true
        video.playsInline = true
        
        // Listen to canplaythrough/error to count it as ready
        video.oncanplaythrough = video.onerror = () => {
          video.oncanplaythrough = video.onerror = null
          handleAssetLoaded()
        }
        video.src = src
        video.load()
      })
    } else {
      // Fallback loop if no assets
      let currentProgress = 0
      const runProgressLoop = () => {
        if (isCleanedUp) return
        if (currentProgress >= 99) {
          animateProgressTo(100)
          return
        }
        
        const remaining = 99 - currentProgress
        const maxStep = Math.max(1, Math.min(8, Math.floor(remaining / 6)))
        const step = Math.floor(Math.random() * maxStep) + 1
        currentProgress = Math.min(99, currentProgress + step)
        
        animateProgressTo(currentProgress)
        
        const delay = Math.floor(Math.random() * 100) + 40 
        progressTimeout = setTimeout(runProgressLoop, delay)
      }
      runProgressLoop()
    }

    return () => {
      isCleanedUp = true
      clearTimeout(progressTimeout)
      clearTimeout(fallbackTimer)
      gsap.killTweensOf(progress)
      ctx.revert()
      document.body.style.overflow = ''
    }
  }, []) // Empty dependency array ensures this runs exactly once on mount

  return (
    <div 
      ref={preloaderRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0a0a0c] text-[#f0efec] select-none overflow-hidden"
    >
      <div className="relative flex flex-col items-center">
        {/* Logo Container Box */}
        <div className="relative grid h-[120px] w-[120px] place-items-center bg-[#0a0a0c]/80 backdrop-blur-[4px] will-change-transform">
          {/* Border lines representing the box borders */}
          <div 
            ref={lineTopRef} 
            className="absolute left-0 top-0 h-[1.5px] w-full bg-[#f0efec]/40 origin-left scale-x-0 will-change-transform" 
          />
          <div 
            ref={lineRightRef} 
            className="absolute right-0 top-0 h-full w-[1.5px] bg-[#f0efec]/40 origin-top scale-y-0 will-change-transform" 
          />
          <div 
            ref={lineBottomRef} 
            className="absolute left-0 bottom-0 h-[1.5px] w-full bg-[#f0efec]/40 origin-right scale-x-0 will-change-transform" 
          />
          <div 
            ref={lineLeftRef} 
            className="absolute left-0 top-0 h-full w-[1.5px] bg-[#f0efec]/40 origin-bottom scale-y-0 will-change-transform" 
          />

          {/* Corner Dots */}
          <div className="absolute -left-[3px] -top-[3px] h-[6px] w-[6px] rounded-full bg-[var(--color-accent)] logo-dot will-change-transform" />
          <div className="absolute -right-[3px] -top-[3px] h-[6px] w-[6px] rounded-full bg-[var(--color-accent)] logo-dot will-change-transform" />
          <div className="absolute -left-[3px] -bottom-[3px] h-[6px] w-[6px] rounded-full bg-[var(--color-accent)] logo-dot will-change-transform" />
          <div className="absolute -right-[3px] -bottom-[3px] h-[6px] w-[6px] rounded-full bg-[var(--color-accent)] logo-dot will-change-transform" />

          {/* Brand Mark Typography */}
          <div className="font-display text-center text-[1.62rem] leading-[0.82] select-none flex flex-col items-center justify-center">
            <div className="overflow-hidden flex">
              <span className="char inline-block will-change-transform">O</span>
              <span className="char inline-block will-change-transform">U</span>
              <span className="char inline-block will-change-transform">T</span>
            </div>
            <div className="overflow-hidden flex">
              <span className="char inline-block will-change-transform">F</span>
              <span className="char inline-block will-change-transform">R</span>
              <span className="char inline-block will-change-transform">A</span>
            </div>
            <div className="overflow-hidden flex">
              <span className="char inline-block will-change-transform">M</span>
              <span className="char inline-block will-change-transform">E</span>
            </div>
          </div>
        </div>

        {/* Monospace progress details */}
        <div className="flex flex-col items-center gap-2 mt-10 font-mono text-[9px] tracking-[0.25em] text-[color:color-mix(in_srgb,#f0efec_50%,transparent)]">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)] animate-pulse" />
            <span>INITIALIZING SYSTEM</span>
          </div>
          <div className="text-[12px] font-bold text-[#f0efec] tracking-normal mt-0.5">
            {String(progress).padStart(3, '0')}%
          </div>
        </div>
      </div>
    </div>
  )
}
