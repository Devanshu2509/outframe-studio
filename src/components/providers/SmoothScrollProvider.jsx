import { ReactLenis } from 'lenis/react'

const lenisOptions = {
  duration: 1.1,
  lerp: 0.085,
  wheelMultiplier: 0.9,
  smoothWheel: true,
  syncTouch: false,
}

export default function SmoothScrollProvider({ children }) {
  return (
    <ReactLenis root options={lenisOptions}>
      {children}
    </ReactLenis>
  )
}