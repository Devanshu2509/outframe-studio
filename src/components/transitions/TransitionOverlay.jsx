import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { usePageTransition } from './PageTransitionProvider'

export default function TransitionOverlay() {
  const { overlayRef } = usePageTransition()

  useLayoutEffect(() => {
    const overlay = overlayRef.current
    if (!overlay) return

    gsap.set(overlay, { autoAlpha: 0, pointerEvents: 'none', xPercent: -101 })
  }, [overlayRef])

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[200] overflow-hidden"
      aria-hidden="true"
    >
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-[var(--color-accent)] will-change-transform"
      />
    </div>
  )
}
