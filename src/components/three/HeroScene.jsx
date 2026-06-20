import { useRef, useEffect, useState } from 'react'

// ─── Shape constants & Random Phase/Frequency arrays ─────────────────────────
// We tile the original 14 peaks to N = 56 to preserve the peak density on the 360-degree circle
const BASE_TOOTH_AMPS = [2, 5, 3, 8, 5, 11, 7, 10, 5, 8, 3, 5, 2, 4]
const N = 56
const TOOTH_AMPS = Array.from({ length: N }, (_, i) => BASE_TOOTH_AMPS[i % BASE_TOOTH_AMPS.length])

const _r        = () => Math.random()
const peakPhase = Array.from({ length: N },     _r).map(v => v * Math.PI * 2)
const peakFreq  = Array.from({ length: N },     _r).map(v => 0.28 + v * 0.32)
const valPhase  = Array.from({ length: N + 1 }, _r).map(v => v * Math.PI * 2)
const valFreq   = Array.from({ length: N + 1 }, _r).map(v => 0.20 + v * 0.20)

// ── Rotation pivot — the top-right corner of the viewport ──────────────────
// All path points rotate around this fixed anchor so the corner stays filled.
const PIVOT = [103, -2]

// Global size scale factor (1.0 = original, 0.88 = 12% smaller)
const SCALE = 0.78

// Build the full SVG path string for a 360-degree circle.
function buildPath(t, resolution) {
  const rotAngle = t * 0.04; // Slower, elegant rotation
  const pts = [];
  const isMobile = resolution < 60;
  
  for (let i = 0; i < resolution; i++) {
    const thetaLocal = (i / resolution) * 2 * Math.PI;
    const thetaPhysical = thetaLocal + rotAngle;
    
    const baseR = (61.5 - 13.5 * Math.sin(thetaPhysical - Math.PI * 0.92)) * SCALE;
    
    let noise;
    if (isMobile) {
      // Cheaper and smoother calculation for mobile
      noise = (
        Math.sin(thetaLocal * 3 + t * 0.4) * 4.5 +
        Math.cos(thetaLocal * 5 - t * 0.3) * 2.5 +
        Math.sin(thetaLocal * 12 + t * 0.8) * 1.2
      ) * SCALE;
    } else {
      // Full detail noise for desktop
      noise = (
        Math.sin(thetaLocal * 21 + t * 0.8) * 1.8 +
        Math.sin(thetaLocal * 37 - t * 1.1) * 0.9 +
        Math.cos(thetaLocal * 53 + t * 1.4) * 0.5 +
        Math.sin(thetaLocal * 3 + t * 0.4) * 4.5 +
        Math.cos(thetaLocal * 5 - t * 0.3) * 2.5
      ) * SCALE;
    }
    
    const finalR = baseR + noise;

    pts.push([
      PIVOT[0] + finalR * Math.cos(thetaPhysical),
      PIVOT[1] + finalR * Math.sin(thetaPhysical)
    ]);
  }

  // Use Quad Beziers (Q) through midpoints. 
  // This turns chaotic noise into beautifully smooth organic ripples.
  let d = `M ${(pts[0][0] + pts[resolution-1][0])/2} ${(pts[0][1] + pts[resolution-1][1])/2}`;
  for (let i = 0; i < resolution; i++) {
    const p1 = pts[i];
    const p2 = pts[(i + 1) % resolution];
    const mid = [ (p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2 ];
    d += ` Q ${p1[0]} ${p1[1]} ${mid[0]} ${mid[1]}`;
  }
  d += ' Z';
  
  return d;
}

export default function HeroScene() {
  const lightPathRef = useRef(null)
  const darkPathRef  = useRef(null)
  const [isDark, setIsDark] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [resolution, setResolution] = useState(80)

  // ── Scale resolution and detect mobile device size ──────────────────────────
  useEffect(() => {
    const handleResize = () => {
      setResolution(window.innerWidth < 768 ? 40 : 80)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // ── Watch data-theme attribute on <html> ───────────────────────────────────
  useEffect(() => {
    let timer
    const check = () => {
      setIsDark(document.documentElement.getAttribute('data-theme') === 'dark')
      setIsTransitioning(true)
      clearTimeout(timer)
      timer = setTimeout(() => setIsTransitioning(false), 800)
    }
    check()
    const obs = new MutationObserver(check)
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    return () => {
      obs.disconnect()
      clearTimeout(timer)
    }
  }, [])

  // ── Animation loop ─────────────────────────────────────────────────────────
  useEffect(() => {
    const lightEl = lightPathRef.current
    const darkEl  = darkPathRef.current
    if (!lightEl || !darkEl) return

    // Set initial static shape immediately for mobile and fast paint
    const initialD = buildPath(0, resolution)
    lightEl.setAttribute('d', initialD)
    darkEl.setAttribute('d', initialD)

    // Skip frame loop on mobile sizes to conserve CPU
    if (window.innerWidth < 900) return

    let rafId

    const frame = (ts) => {
      const d = buildPath(ts * 0.001, resolution)
      if (isDark || isTransitioning) {
        darkEl.setAttribute('d', d)
      }
      if (!isDark || isTransitioning) {
        lightEl.setAttribute('d', d)
      }
      rafId = requestAnimationFrame(frame)
    }

    rafId = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(rafId)
  }, [isDark, isTransitioning, resolution])

  const isMobileSize = resolution < 60;

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      aria-hidden="true"
    >
      <defs>
        {/* Light mode: flat vibrant red */}
        <linearGradient id="blob-light" x1="30" y1="0" x2="103" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#a80000" stopOpacity="0.82" />
          <stop offset="30%"  stopColor="#d40a08" stopOpacity="0.95" />
          <stop offset="55%"  stopColor="#e20a0a" />
          <stop offset="100%" stopColor="#e20a0a" />
        </linearGradient>

        {/* Dark mode: radial glow from corner → near-black at tips */}
        <radialGradient id="blob-dark" cx="103" cy="-2" r="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#e00a0a" />
          <stop offset="22%"  stopColor="#a50000" />
          <stop offset="50%"  stopColor="#4a0000" />
          <stop offset="75%"  stopColor="#1c0000" stopOpacity="0.97" />
          <stop offset="100%" stopColor="#050000" stopOpacity="0.90" />
        </radialGradient>

        {/* Soft bloom haze + rich drop shadow for dark mode */}
        <filter id="dark-bloom" x="-50%" y="-50%" width="200%" height="200%">
          {/* Black shadow offset towards bottom-left */}
          <feDropShadow dx="-5" dy="8" stdDeviation="10" floodColor="#000000" floodOpacity="0.95" result="shadow" />
          {/* Blur for the bloom effect */}
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="shadow" />
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Light path — fades out on dark theme */}
      <path
        ref={lightPathRef}
        fill="url(#blob-light)"
        style={{
          opacity: isDark ? 0 : 1,
          visibility: isDark && !isTransitioning ? 'hidden' : 'visible',
          transition: 'opacity 0.75s cubic-bezier(0.4, 0, 0.2, 1)',
          willChange: 'opacity, visibility',
        }}
      />

      {/* Dark path with bloom & shadow — fades in on dark theme */}
      <path
        ref={darkPathRef}
        fill="url(#blob-dark)"
        filter={isMobileSize ? "none" : "url(#dark-bloom)"}
        style={{
          opacity: isDark ? 1 : 0,
          visibility: !isDark && !isTransitioning ? 'hidden' : 'visible',
          transition: 'opacity 0.75s cubic-bezier(0.4, 0, 0.2, 1)',
          willChange: 'opacity, visibility',
        }}
      />
    </svg>
  )
}