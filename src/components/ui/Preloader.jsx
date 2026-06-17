import React, { useEffect, useState, useRef } from 'react'
import gsap from 'gsap'


const ASSETS_TO_PRELOAD = [
  // '/footer.webp',
  // '/images/hero-bg.jpg',
]

export default function Preloader({ onExitStart, onComplete }) {
  const [progress, setProgress] = useState(0)
  const preloaderRef = useRef(null)
  
  // Refs for animating values smoothly
  const progressProxy = useRef({ value: 0 }) 
  const barRef = useRef(null)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    let isComplete = false

    const finishSequence = () => {
      if (isComplete) return
      isComplete = true
      
      // Trigger App mount underneath
      if (onExitStart) onExitStart()

      // Exit transition
      gsap.to(preloaderRef.current, {
        opacity: 0,
        scale: 1.02,
        duration: 0.8,
        ease: 'power3.inOut',
        onComplete: () => {
          document.body.style.overflow = ''
          if (onComplete) onComplete()
        }
      })
    }

    const animateProgressTo = (targetPercentage) => {
      gsap.to(progressProxy.current, {
        value: targetPercentage,
        duration: 0.5, 
        ease: 'power2.out',
        onUpdate: () => {
          const currentVal = Math.round(progressProxy.current.value)
          setProgress(currentVal)
          
          if (currentVal >= 100) {
            gsap.delayedCall(0.3, finishSequence) 
          }
        }
      })
    }

    // --- DYNAMIC ASSET LOADING ---
    if (ASSETS_TO_PRELOAD.length > 0) {
      let loadedAssets = 0
      
      const fallbackTimer = setTimeout(() => {
        animateProgressTo(100)
      }, 4000)

      ASSETS_TO_PRELOAD.forEach(src => {
        const img = new Image()
        img.onload = img.onerror = () => {
          loadedAssets++
          const percentComplete = (loadedAssets / ASSETS_TO_PRELOAD.length) * 100
          animateProgressTo(percentComplete)
          
          if (loadedAssets === ASSETS_TO_PRELOAD.length) {
            clearTimeout(fallbackTimer)
          }
        }
        img.src = src
      })
    } else {
      // Simulated organic load if no assets are provided
      let currentProgress = 0
      const runProgressLoop = () => {
        if (currentProgress >= 99) {
          animateProgressTo(100)
          return
        }
        
        const remaining = 99 - currentProgress
        const maxStep = Math.max(1, Math.min(8, Math.floor(remaining / 6)))
        const step = Math.floor(Math.random() * maxStep) + 1
        currentProgress = Math.min(99, currentProgress + step)
        
        animateProgressTo(currentProgress)
        
        const delay = Math.floor(Math.random() * 150) + 50 
        setTimeout(runProgressLoop, delay)
      }
      runProgressLoop()
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [onExitStart, onComplete])

  return (
    <div 
      ref={preloaderRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black text-[#E62B1E] select-none"
    >
      {/* 1. TOP KANJI & LINE */}
      <div className="flex flex-col items-center absolute top-0 pt-16">
        <div className="h-16 w-[1px] bg-gradient-to-b from-transparent to-[#E62B1E]/40 mb-3" />
        <div 
          className="font-sans text-[clamp(1rem,2vw,1.4rem)] font-light opacity-90"
          style={{ textShadow: '0 0 8px rgba(230, 43, 30, 0.6)' }}
        >
          枠
        </div>
      </div>

      {/* 2. MAIN TITLE (Cleaned up glow) */}
      <div 
        className="font-display flex flex-col items-center justify-center mt-[-40px]"
      >
        <div 
          className="text-[clamp(2.5rem,7vw,5.5rem)] font-black uppercase tracking-[-0.03em] leading-[0.85] text-center"
          style={{ 
            textShadow: '0 0 15px rgba(230, 43, 30, 0.5)' 
          }}
        >
          OUTFRAME
          <br />
          STARTING
        </div>
      </div>

      {/* 3. DYNAMIC BRACKET PROGRESS BAR */}
      <div className="relative mt-10 flex flex-col items-center">
        {/* Frame Brackets Container */}
        <div className="relative flex items-center justify-center px-4 py-2.5 h-[34px] w-[280px]">
          {/* Left corner bracket */}
          <div className="absolute left-0 top-0 h-2 w-1.5 border-t-2 border-l-2 border-[#E62B1E] opacity-90" />
          <div className="absolute left-0 bottom-0 h-2 w-1.5 border-b-2 border-l-2 border-[#E62B1E] opacity-90" />
          
          {/* Right corner bracket */}
          <div className="absolute right-0 top-0 h-2 w-1.5 border-t-2 border-r-2 border-[#E62B1E] opacity-90" />
          <div className="absolute right-0 bottom-0 h-2 w-1.5 border-b-2 border-r-2 border-[#E62B1E] opacity-90" />

          {/* Segmented Loading Blocks (Dynamically tied to GSAP progress state) */}
          <div className="flex gap-2 w-full justify-center px-1">
            {Array.from({ length: 10 }).map((_, idx) => {
              const threshold = (idx + 1) * 10
              const isActive = progress >= threshold
              return (
                <div
                  key={idx}
                  className={`h-4.5 w-4.5 rounded-[1px] transition-all duration-200 ${
                    isActive 
                      ? 'bg-[#E62B1E] shadow-[0_0_10px_rgba(230,43,30,0.8)] opacity-100' 
                      : 'bg-[#E62B1E]/10 opacity-20'
                  }`}
                />
              )
            })}
          </div>
        </div>

        {/* Loading percentage label aligned to bottom-right */}
        <div className="w-[280px] flex justify-end mt-2 text-[9px] font-mono text-[#E62B1E]/90 tracking-widest">
          {progress}%
        </div>
      </div>

      {/* 4. BOTTOM HUD */}
      <div className="absolute bottom-12 flex flex-col items-center gap-6">
        <div className="text-[9px] font-mono text-[#E62B1E]/60 tracking-[0.25em] uppercase opacity-75">
          ····· SOUND: OFF
        </div>

        {/* Decorative Indicator Ticks */}
        <div className="flex gap-[4px] items-center opacity-85">
          {Array.from({ length: 14 }).map((_, idx) => (
            <div 
              key={idx} 
              className={`h-2.5 w-[2px] ${
                idx >= 6 && idx <= 8 
                  ? 'bg-[#E62B1E] shadow-[0_0_5px_rgba(230,43,30,0.5)]' 
                  : 'bg-[#E62B1E]/20'
              }`} 
            />
          ))}
        </div>
      </div>
    </div>
  )
}