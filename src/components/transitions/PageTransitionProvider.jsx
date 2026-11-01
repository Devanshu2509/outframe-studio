import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLenis } from 'lenis/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PageTransitionContext = createContext(null)

const COVER_DURATION = 0.72
const REVEAL_DURATION = 0.88
const PAGE_REVEAL_DURATION = 1.05

export function PageTransitionProvider({ children }) {
  const navigate = useNavigate()
  const location = useLocation()
  const lenis = useLenis()

  const overlayRef = useRef(null)
  const pageRef = useRef(null)
  const activeTimelineRef = useRef(null)
  const transitionActiveRef = useRef(false)

  const [isTransitioning, setIsTransitioning] = useState(false)

  const scrollToTop = useCallback(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true })
    } else {
      window.scrollTo(0, 0)
    }

    ScrollTrigger.update()
  }, [lenis])

  const registerPageRef = useCallback((node) => {
    pageRef.current = node
  }, [])

  const killActiveTimeline = () => {
    activeTimelineRef.current?.kill()
    activeTimelineRef.current = null
  }

  const cover = useCallback(() => {
    const overlay = overlayRef.current
    if (!overlay) return Promise.resolve()

    killActiveTimeline()
    gsap.killTweensOf(overlay)

    gsap.set(overlay, { autoAlpha: 1, pointerEvents: 'auto', xPercent: -101 })

    return new Promise((resolve, reject) => {
      const tl = gsap.timeline({
        onComplete: () => {
          activeTimelineRef.current = null
          resolve()
        },
        // Killed mid-cover (e.g. browser back/forward) — reject so transitionTo resets its state
        onInterrupt: () => reject(new Error('Cover transition interrupted')),
      })

      activeTimelineRef.current = tl

      tl.to(overlay, {
        xPercent: 0,
        duration: COVER_DURATION,
        ease: 'power3.inOut',
      })
    })
  }, [])

  const transitionTo = useCallback(
    async (to, options = {}) => {
      const { skipTransition = false } = options

      if (
        isTransitioning ||
        transitionActiveRef.current ||
        typeof to !== 'string' ||
        to === location.pathname
      ) {
        return
      }

      if (skipTransition) {
        scrollToTop()
        navigate(to)
        return
      }

      setIsTransitioning(true)

      try {
        await cover()
        scrollToTop()
        transitionActiveRef.current = true
        navigate(to)
      } catch {
        transitionActiveRef.current = false
        setIsTransitioning(false)
        killActiveTimeline()
      }
    },
    [cover, isTransitioning, location.pathname, navigate, scrollToTop]
  )

  useLayoutEffect(() => {
    scrollToTop()

    const overlay = overlayRef.current
    const page = pageRef.current

    if (!overlay || !page) return

    killActiveTimeline()
    gsap.killTweensOf([overlay, page])

    if (!transitionActiveRef.current) {
      gsap.set(overlay, { autoAlpha: 0, pointerEvents: 'none', xPercent: -101 })
      gsap.set(page, { clearProps: 'opacity' })
      return
    }

    gsap.set(page, { opacity: 0 })

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(overlay, { autoAlpha: 0, pointerEvents: 'none', xPercent: -101 })
        gsap.set(page, { clearProps: 'opacity' })
        transitionActiveRef.current = false
        setIsTransitioning(false)
        activeTimelineRef.current = null
        
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            ScrollTrigger.sort()
            ScrollTrigger.refresh()
          })
        })
      },
    })

    activeTimelineRef.current = tl

    tl.to(overlay, {
      xPercent: 101,
      duration: REVEAL_DURATION,
      ease: 'power3.out',
    }).to(
      page,
      {
        opacity: 1,
        duration: PAGE_REVEAL_DURATION,
        ease: 'power3.out',
      },
      `-=${REVEAL_DURATION}`
    )

    return () => {
      killActiveTimeline()
    }
  }, [location.pathname, scrollToTop])

  const value = useMemo(
    () => ({
      transitionTo,
      isTransitioning,
      registerPageRef,
      overlayRef,
    }),
    [transitionTo, isTransitioning, registerPageRef]
  )

  return (
    <PageTransitionContext.Provider value={value}>
      {children}
    </PageTransitionContext.Provider>
  )
}

export function usePageTransition() {
  const context = useContext(PageTransitionContext)

  if (!context) {
    throw new Error('usePageTransition must be used within PageTransitionProvider')
  }

  return context
}
