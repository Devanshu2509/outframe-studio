import React, { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import CtaButton from '../ui/CtaButton'
import TransitionLink from '../transitions/TransitionLink'
import { usePageTransition } from '../transitions/PageTransitionProvider'

gsap.registerPlugin(ScrollTrigger)

export default function Footer() {
  const footerRef = useRef(null)
  const ctaRef = useRef(null)
  const giantTextRef = useRef(null)

  const { isTransitioning } = usePageTransition()

  useLayoutEffect(() => {
    const footer = footerRef.current
    const cta = ctaRef.current
    const giantText = giantTextRef.current

    if (isTransitioning) return
    if (!footer) return

    const ctx = gsap.context(() => {
      // 1. CTA Reveal Animation
      if (cta) {
        gsap.fromTo(
          cta.children,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cta,
              start: 'top 85%',
              refreshPriority: -1,
            },
          }
        )
      }

      // 2. Footer Columns Stagger
      gsap.fromTo(
        '.footer-column',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.footer-column-container',
            start: 'top 90%',
            refreshPriority: -1,
          },
        }
      )

      // 3. Giant OUTFRAME Text Reveal
      if (giantText) {
        gsap.fromTo(
          giantText,
          { opacity: 0, y: 100, scale: 0.95, rotationX: 10 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotationX: 0,
            duration: 1.4,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: giantText,
              start: 'top 95%',
              refreshPriority: -1,
            },
          }
        )
      }

      // 4. Infinite Loading Bar Animation (Left to Right)
      const loaderTl = gsap.timeline({ repeat: -1 })
      loaderTl
        .fromTo(
          '.loading-bar',
          { opacity: 0.15 }, 
          { 
            opacity: 1,      
            duration: 0.05,  
            stagger: 0.1,   
            ease: 'none'
          }
        )
        .to({}, { duration: 0.8 })

    }, footer)

    return () => ctx.revert()
  }, [isTransitioning])

  return (
    <footer 
      ref={footerRef}
      className="theme-animate relative flex min-h-[100svh] w-[calc(100%+126px)] ml-[-126px] max-[900px]:w-[calc(100%+94px)] max-[900px]:ml-[-94px] max-[640px]:w-[calc(100%+66px)] max-[640px]:ml-[-66px] flex-col justify-between overflow-hidden bg-[var(--color-bg)] text-[var(--color-fg)] pt-24 pb-4 transition-colors duration-700"
    >
      {/* BACKGROUND IMAGE & GRADIENTS */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img 
          src="/footer.webp"
          alt="City wireframe background" 
          className="h-full w-full object-cover object-bottom opacity-30 dark:opacity-40 transition-all duration-700 dark:mix-blend-screen mix-blend-multiply dark:invert-0 invert"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[color-mix(in_srgb,var(--color-accent)_8%,transparent)] to-[color-mix(in_srgb,var(--color-accent)_20%,transparent)] dark:via-[#3a0000]/40 dark:to-[#990000]/80 transition-all duration-700" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--color-bg)_100%)] opacity-80 transition-all duration-700" />
      </div>

      {/* TOP CTA SECTION */}
      <div ref={ctaRef} className="relative z-10 flex flex-col items-center justify-start text-center pt-12 pl-[126px] pr-8 max-[900px]:pl-[94px] max-[900px]:pr-6 max-[640px]:pl-[66px] max-[640px]:pr-4 max-[900px]:pt-0">
        <h2 
          className="font-display text-[clamp(2.5rem,8vw,6.5rem)] leading-none tracking-tight uppercase"
          style={{ textShadow: '0 0 40px color-mix(in_srgb, var(--color-fg) 20%, transparent)' }}
        >
          TAKE IT OUT OF THE FRAME
        </h2>
        
        <p className="mt-6 max-w-2xl text-[clamp(1rem,1.5vw,1.15rem)] font-light text-[var(--color-fg)]/80">
          Outframe Studio. We design and engineer interfaces, brands and<br className="hidden sm:block" /> motion that people remember.
        </p>

        <div className="mt-10">
          <CtaButton to="/contact">
            Start a Project
          </CtaButton>
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div className="relative z-10 mt-auto flex w-full flex-col justify-end">
        
        {/* The Grid Links */}
        <div className="footer-column-container absolute bottom-[clamp(7rem,14vw,11rem)] right-8 z-20 flex w-full max-w-[640px] justify-between gap-4 border-t border-[var(--color-line)] pt-6 max-[1024px]:relative max-[1024px]:bottom-0 max-[1024px]:right-0 max-[1024px]:mb-8 max-[1024px]:px-8 max-[1024px]:grid max-[1024px]:grid-cols-2 max-[1024px]:gap-y-12">
          
          <div className="footer-column flex flex-col text-xs font-mono text-[var(--color-fg)]/50 max-[1024px]:hidden">
            <span className="mb-2 uppercase text-[var(--color-accent)]">Outframe.Corp®</span>
            <span>Digital Studio</span>
            <span>2026</span>
          </div>

          <FooterColumn title="Menu" links={[{ label: 'Services', to: '/services' }, { label: 'Cases', to: '/cases' }, { label: 'About', to: '/about' }, { label: 'Contact', to: '/contact' }]} />
          <FooterColumn title="Social" links={[{ label: 'Instagram', href: 'https://instagram.com/' }, { label: 'LinkedIn', href: 'https://linkedin.com/' }, { label: 'X', href: 'https://x.com/' }]} />
        </div>

        {/* 
          Massive 3D OUTFRAME Text 
        */}
        <div 
          className="relative z-10 flex w-[100vw] justify-center overflow-visible leading-none" 
          ref={giantTextRef}
        >
          <h1 
            className="font-display text-[22.5vw] font-black uppercase leading-[0.5] tracking-[-0.04em] text-[var(--color-accent)] transition-all duration-700 whitespace-nowrap opacity-60"
            style={{
              textShadow: `
                0px 1px 0px #7b0e0eff,
                0px 2px 0px #7b0e0eff,
                0px 3px 0px #7b0e0eff,
                0px 4px 0px #7b0e0eff,
                0px 5px 0px #7b0e0eff,
                0px 6px 0px #7b0e0eff,
                0px 7px 0px #7b0e0eff,
                0px 8px 0px #7b0e0eff,
                0px 9px 0px #7b0e0eff,
                0px 10px 0px #7b0e0eff,
                0px 11px 0px #610000,
                0px 12px 0px #610000,
                0px 13px 0px #610000,
                0px 14px 0px #610000,
                0px 15px 0px #610000,
                0px 16px 0px #470000,
                0px 17px 0px #470000,
                0px 18px 0px #470000,
                0px 19px 0px #470000,
                0px 20px 0px #470000,
                0px 21px 0px #2e0000,
                0px 22px 0px #2e0000,
                0px 23px 0px #2e0000,
                0px 24px 0px #2e0000,
                0px 25px 0px #140000,
                0px 30px 20px rgba(0,0,0,0.8),
                0px 40px 40px rgba(0,0,0,0.6)
              `
            }}
          >
            OUTFRAME
          </h1>
        </div>

        {/* legal strip */}
        <div className="relative z-20 mt-4 flex items-center justify-between px-8 pl-[126px] max-[900px]:pl-[94px] max-[640px]:pl-[66px] text-[10px] font-mono uppercase tracking-widest text-[var(--color-fg)]/50">
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="loading-bar h-2 w-1.5 bg-[var(--color-accent)] opacity-15" />
              ))}
            </div>
            <span className="ml-2">Stop putting it off</span>
          </div>

          <div className="flex gap-4">
            <TransitionLink to="/privacy" className="hover:text-[var(--color-fg)] transition-colors">Privacy</TransitionLink>
            <span>|</span>
            <TransitionLink to="/terms" className="hover:text-[var(--color-fg)] transition-colors">Terms</TransitionLink>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({ title, links }) {
  return (
    <div className="footer-column flex flex-col">
      <div className="mb-4 inline-flex px-2 py-0.5 bg-[var(--color-accent)] font-display text-[10px] font-bold uppercase tracking-widest text-[var(--color-bg)] self-start">
        {title}
      </div>
      <ul className="flex flex-col gap-2">
        {links.map((link) => (
          <li key={link.label}>
            {link.to ? (
              <TransitionLink 
                to={link.to} 
                className="text-base font-light tracking-wide text-[var(--color-fg)]/80 transition-colors hover:text-[var(--color-accent)]"
              >
                {link.label}
              </TransitionLink>
            ) : (
              <a 
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base font-light tracking-wide text-[var(--color-fg)]/80 transition-colors hover:text-[var(--color-accent)]"
              >
                {link.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}