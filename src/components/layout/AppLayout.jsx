import { useId, useRef, useLayoutEffect, useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useLenis } from 'lenis/react'
import { useTheme } from '../../hooks/useTheme'
import TransitionLink from '../transitions/TransitionLink'
import gsap from 'gsap'

function BrandMark() {
  return (
    <TransitionLink
      to="/"
      skipTransition
      className="theme-animate relative grid h-[74px] w-[74px] place-items-center border border-[color:color-mix(in_srgb,var(--color-fg)_56%,transparent)] bg-[color:color-mix(in_srgb,var(--color-bg)_55%,transparent)] text-[var(--color-fg)] backdrop-blur-[2px] before:absolute before:left-[-2px] before:top-[-2px] before:h-[4px] before:w-[4px] before:rounded-full before:bg-current before:shadow-[70px_0_0_currentColor,0_70px_0_currentColor,70px_70px_0_currentColor] max-[900px]:h-[62px] max-[900px]:w-[62px] max-[900px]:before:shadow-[58px_0_0_currentColor,0_58px_0_currentColor,58px_58px_0_currentColor] max-[640px]:h-[56px] max-[640px]:w-[56px] max-[640px]:before:shadow-[52px_0_0_currentColor,0_52px_0_currentColor,52px_52px_0_currentColor]"
    >
      <div className="font-display text-center text-[0.92rem] leading-[0.82] max-[900px]:text-[0.8rem] max-[640px]:text-[0.72rem]">
        OUT
        <br />
        FRA
        <br />
        ME
      </div>
    </TransitionLink>
  )
}

function ThemeIcon({ theme }) {
  const maskId = useId()
  const isDark = theme === 'dark'

  return (
    <svg aria-hidden="true" width="38" height="38" viewBox="0 0 38 38">
      <defs>
        <mask id={maskId}>
          <circle cx="19" cy="19" r="13" fill="white" />
          <circle
            cx="25"
            cy="14"
            r="9"
            fill="black"
            style={{
              transform: isDark
                ? 'translate3d(0,0,0)'
                : 'translate3d(100%,-100%,0)',
              transformOrigin: 'center',
              transition: 'transform 400ms cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          />
        </mask>
      </defs>

      <path
        d="M19 3v7M19 35v-7M32.856 11l-6.062 3.5M5.144 27l6.062-3.5M5.144 11l6.062 3.5M32.856 27l-6.062-3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        style={{
          strokeDasharray: '7 7',
          strokeDashoffset: isDark ? 7 : 0,
          opacity: isDark ? 0 : 1,
          transition:
            'stroke-dashoffset 400ms cubic-bezier(0.4, 0, 0.2, 1), opacity 400ms cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      />

      <circle
        cx="19"
        cy="19"
        r="12"
        fill="currentColor"
        mask={`url(#${maskId})`}
        style={{
          transform: isDark ? 'scale(1)' : 'scale(0.62)',
          transformOrigin: 'center',
          transition: 'transform 400ms cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      />
    </svg>
  )
}

const navItems = [
  { to: '/services', label: 'Services' },
  { to: '/cases', label: 'Cases' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function AppLayout({ children }) {
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const lenis = useLenis()

  const sidebarRef = useRef(null)

  // Disable scroll when mobile menu is open (Lenis ignores body overflow, so stop it too)
  useEffect(() => {
    if (!menuOpen) return

    document.body.style.overflow = 'hidden'
    lenis?.stop()

    return () => {
      document.body.style.overflow = ''
      lenis?.start()
    }
  }, [menuOpen, lenis])

  // Close the mobile menu on Escape or when the viewport grows into the desktop layout
  useEffect(() => {
    if (!menuOpen) return

    const desktopQuery = window.matchMedia('(min-width: 900px)')
    const close = () => setMenuOpen(false)
    const handleKey = (e) => {
      if (e.key === 'Escape') close()
    }
    const handleQuery = (e) => {
      if (e.matches) close()
    }

    window.addEventListener('keydown', handleKey)
    desktopQuery.addEventListener('change', handleQuery)
    return () => {
      window.removeEventListener('keydown', handleKey)
      desktopQuery.removeEventListener('change', handleQuery)
    }
  }, [menuOpen])

  useLayoutEffect(() => {
    // Desktop sidebar only — matchMedia also runs it if the viewport is resized up later
    const mm = gsap.matchMedia()

    mm.add('(min-width: 900px)', () => {
      const tl = gsap.timeline({ delay: 0.2 })

      const logoEl = sidebarRef.current?.querySelector('.brand-logo')
      const startHeight = logoEl ? logoEl.offsetHeight : 74

      // 1. Fade IN the border/frame immediately
      tl.fromTo(
        '.sidebar-frame',
        { opacity: 0 },
        { opacity: 1, duration: 0.4, ease: 'power2.out' }
      )

      tl.fromTo(
        sidebarRef.current,
        { height: startHeight },
        {
          height: 'calc(100dvh - 200px)', 
          duration: 1.8,
          ease: 'power4.inOut',
        },
        "<" 
      )

      // 3. Stagger reveal nav items
      tl.fromTo(
        '.nav-item',
        { opacity: 0, y: 15, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
        },
        "-=0.9" 
      )

      // 4. Reveal footer
      tl.fromTo(
        '.sidebar-footer',
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
        },
        "<+=0.2"
      )

      // 5. Fade OUT the border/frame at the very end
      tl.to(
        '.sidebar-frame',
        { opacity: 0, duration: 0.6, ease: 'power2.inOut' },
        "-=0.5"
      )

    }, sidebarRef)

    return () => mm.revert()
  }, [])

  return (
    <div className="theme-stage relative min-h-screen bg-[var(--color-bg)] text-[var(--color-fg)]">
      {/* DESKTOP SIDEBAR */}
      <aside 
        ref={sidebarRef}
        className="pointer-events-none fixed left-[90px] top-1/2 z-40 hidden min-[900px]:flex w-[82px] -translate-y-1/2 flex-col items-center overflow-hidden bg-transparent"
      >
        <div className="sidebar-frame pointer-events-none absolute inset-0 z-[-1] rounded-[10px] border-[0.5px] border-[color:color-mix(in_srgb,var(--color-fg)_40%,transparent)] opacity-0" />

        <div className="brand-logo pointer-events-auto shrink-0">
          <BrandMark />
        </div>

        <nav className="pointer-events-auto my-auto flex flex-col gap-[30px]">
          {navItems.map((item) => {
            const isActive = location.pathname === item.to ||
              (item.to !== '/' && location.pathname.startsWith(item.to))

            return (
              <div key={item.to} className="nav-item opacity-0 relative flex flex-col items-center gap-[7px]">
                <TransitionLink
                  to={item.to}
                  className={`theme-animate origin-center font-display rotate-180 uppercase tracking-[0.1em] [writing-mode:vertical-rl] scale-x-[0.96] transition-all duration-300 text-[1.2rem] ${
                    isActive
                      ? 'text-[var(--color-accent)] scale-100'
                      : 'text-[color:color-mix(in_srgb,var(--color-fg)_64%,transparent)] hover:text-[var(--color-fg)]'
                  }`}
                >
                  {item.label}
                </TransitionLink>
                 {/* Active dot indicator */}
                <span
                  className="block rounded-full transition-all duration-500"
                  style={{
                    width: isActive ? '5px' : '3px',
                    height: isActive ? '5px' : '3px',
                    background: isActive ? 'var(--color-accent)' : 'color-mix(in srgb, var(--color-fg) 24%, transparent)',
                    boxShadow: isActive
                      ? '0 0 0 2px color-mix(in srgb, var(--color-accent) 30%, transparent), 0 0 8px var(--color-accent)'
                      : 'none',
                  }}
                />
              </div>
            )
          })}
        </nav>

        <div className="sidebar-footer pointer-events-auto mb-2 flex flex-col items-center gap-[16px] opacity-0">
          <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="theme-animate text-[color:color-mix(in_srgb,var(--color-fg)_88%,transparent)] transition-colors duration-200 hover:text-[var(--color-accent)]"
            >
              <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
            </svg>
          </a>

          <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="theme-animate text-[color:color-mix(in_srgb,var(--color-fg)_88%,transparent)] transition-colors duration-200 hover:text-[var(--color-accent)]"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>

          <div className="theme-animate rounded-[0.24rem] border border-[color:color-mix(in_srgb,var(--color-fg)_32%,transparent)] px-[0.34rem] py-[0.16rem] font-display text-[0.89rem] leading-none text-[color:color-mix(in_srgb,var(--color-fg)_82%,transparent)]">
            EN
          </div>
        </div>
      </aside>

      {/* MOBILE HEADER */}
      <header className="theme-animate fixed left-0 right-0 top-0 z-[60] flex h-[74px] items-center justify-between bg-[color-mix(in_srgb,var(--color-bg)_82%,transparent)] px-6 text-[var(--color-fg)] backdrop-blur-md border-b border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] min-[900px]:hidden">
        <TransitionLink to="/" className="font-display text-[1rem] leading-none tracking-widest text-[var(--color-fg)] uppercase">
          OUT<span className="text-[var(--color-accent)]">FRAME</span>
        </TransitionLink>

        <div className="flex items-center gap-2">
          {/* Theme Toggle Button for Mobile */}
          <button
            className="theme-animate grid h-[46px] w-[46px] cursor-pointer place-items-center text-[var(--color-fg)]"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            <ThemeIcon theme={theme} />
          </button>

          {/* Hamburger Menu Button */}
          <button
            className="theme-animate grid h-[46px] w-[46px] cursor-pointer place-items-center text-[var(--color-fg)]"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <line 
                x1="3" y1="6" x2="21" y2="6" 
                style={{ 
                  transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none', 
                  transformOrigin: 'center', 
                  transition: 'transform 0.3s' 
                }} 
              />
              <line 
                x1="3" y1="12" x2="21" y2="12" 
                style={{ 
                  opacity: menuOpen ? 0 : 1, 
                  transition: 'opacity 0.2s' 
                }} 
              />
              <line 
                x1="3" y1="18" x2="21" y2="18" 
                style={{ 
                  transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none', 
                  transformOrigin: 'center', 
                  transition: 'transform 0.3s' 
                }} 
              />
            </svg>
          </button>
        </div>
      </header>

      {/* MOBILE FULLSCREEN MENU OVERLAY */}
      <div
        inert={!menuOpen}
        className="theme-animate fixed inset-0 z-50 flex flex-col justify-between bg-[var(--color-bg)] text-[var(--color-fg)] px-8 pb-12 pt-28 transition-colors duration-700 min-[900px]:hidden"
        style={{
          transform: menuOpen ? 'translateY(0)' : 'translateY(-100%)',
          transition: 'transform 0.48s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.75s ease',
        }}
      >
        <nav className="mt-8 flex flex-col gap-6">
          {navItems.map((item) => {
            const isActive = location.pathname === item.to ||
              (item.to !== '/' && location.pathname.startsWith(item.to))

            return (
              <TransitionLink
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={`font-display text-[clamp(2.5rem,6vw,4rem)] uppercase tracking-tight leading-none transition-colors duration-300 ${
                  isActive 
                    ? 'text-[var(--color-accent)]' 
                    : 'text-[color:color-mix(in_srgb,var(--color-fg)_72%,transparent)] hover:text-[var(--color-fg)]'
                }`}
              >
                {item.label}
              </TransitionLink>
            )
          })}
        </nav>

        <div className="flex flex-col gap-6 border-t border-[var(--color-line)] pt-8">
          <div className="flex items-center gap-6">
            <a 
              href="https://wa.me/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-display text-xs uppercase tracking-widest text-[color:color-mix(in_srgb,var(--color-fg)_72%,transparent)] hover:text-[var(--color-accent)] transition-colors duration-300"
            >
              WhatsApp
            </a>
            <a 
              href="https://instagram.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-display text-xs uppercase tracking-widest text-[color:color-mix(in_srgb,var(--color-fg)_72%,transparent)] hover:text-[var(--color-accent)] transition-colors duration-300"
            >
              Instagram
            </a>
          </div>
          <span className="font-mono text-[9px] tracking-wider text-[color:color-mix(in_srgb,var(--color-fg)_40%,transparent)]">
            © 2026 OUTFRAME Corp®
          </span>
        </div>
      </div>

      {/* DESKTOP FIXED THEME TOGGLE */}
      <button
        className="theme-animate fixed right-[30px] top-[30px] z-[60] mt-12 hidden min-[900px]:grid h-[50px] w-[50px] cursor-pointer place-items-center text-[var(--color-fg)]"
        onClick={toggleTheme}
        aria-label="Toggle theme"
      >
        <ThemeIcon theme={theme} />
      </button>

      <main className="relative min-h-screen">
        <div className="relative min-h-screen pl-[126px] max-[900px]:pl-0 max-[900px]:pt-[74px]">
          {children}
        </div>
      </main>
    </div>
  )
}