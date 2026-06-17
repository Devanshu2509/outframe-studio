import { useId, useRef, useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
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
  
  const sidebarRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 })

      const logoEl = sidebarRef.current.querySelector('.brand-logo')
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

    return () => ctx.revert()
  }, [])

  return (
    <div className="theme-stage relative min-h-screen bg-[var(--color-bg)] text-[var(--color-fg)]">
      <aside 
        ref={sidebarRef}
        className="pointer-events-none fixed left-[90px] top-1/2 z-40 flex w-[82px] -translate-y-1/2 flex-col items-center overflow-hidden bg-transparent max-[900px]:left-[24px] max-[900px]:w-[68px] max-[640px]:left-[14px] max-[640px]:w-[56px]"
      >
        <div className="sidebar-frame pointer-events-none absolute inset-0 z-[-1] rounded-[10px] border-[0.5px] border-[color:color-mix(in_srgb,var(--color-fg)_40%,transparent)] opacity-0" />

        <div className="brand-logo pointer-events-auto shrink-0">
          <BrandMark />
        </div>

        <nav className="pointer-events-auto my-auto flex flex-col gap-[30px] max-[900px]:gap-[20px] max-[640px]:gap-[16px]">
          {navItems.map((item) => {
            const isActive = location.pathname === item.to ||
              (item.to !== '/' && location.pathname.startsWith(item.to))

            return (
              <div key={item.to} className="nav-item opacity-0 relative flex flex-col items-center gap-[7px]">
                <TransitionLink
                  to={item.to}
                  className={`theme-animate origin-center font-display rotate-180 uppercase tracking-[0.1em] [writing-mode:vertical-rl] scale-x-[0.96] transition-all duration-300 max-[900px]:text-[0.84rem] max-[640px]:text-[0.72rem] ${
                    isActive
                      ? 'text-[var(--color-accent)] text-[1.45rem] scale-100 '
                      : 'text-[color:color-mix(in_srgb,var(--color-fg)_64%,transparent)] text-[1.4rem] hover:text-[var(--color-fg)]'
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
                    background: isActive ? 'var(--color-accent)' : 'color-mix(in_srgb, var(--color-fg) 24%, transparent)',
                    boxShadow: isActive
                      ? '0 0 0 2px color-mix(in_srgb, var(--color-accent) 30%, transparent), 0 0 8px var(--color-accent)'
                      : 'none',
                  }}
                />
              </div>
            )
          })}
        </nav>

        <div className="sidebar-footer pointer-events-auto mb-2 flex flex-col items-center gap-[16px] opacity-0 max-[900px]:mb-0 max-[640px]:mb-0">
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
              className="theme-animate text-[color:color-mix(in_srgb,var(--color-fg)_88%,transparent)] transition-colors duration-200 hover:text-[var(--color-accent)] max-[640px]:h-[16px] max-[640px]:w-[16px]"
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
              className="theme-animate text-[color:color-mix(in_srgb,var(--color-fg)_88%,transparent)] transition-colors duration-200 hover:text-[var(--color-accent)] max-[640px]:h-[16px] max-[640px]:w-[16px]"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>

          <div className="theme-animate rounded-[0.24rem] border border-[color:color-mix(in_srgb,var(--color-fg)_32%,transparent)] px-[0.34rem] py-[0.16rem] font-display text-[0.89rem] leading-none text-[color:color-mix(in_srgb,var(--color-fg)_82%,transparent)] max-[640px]:text-[0.5rem]">
            EN
          </div>
        </div>
      </aside>

      <button
        className="theme-animate fixed right-[30px] top-[30px] z-[60] mt-12 grid h-[50px] w-[50px] cursor-pointer place-items-center text-[var(--color-fg)] max-[640px]:right-[16px] max-[640px]:top-[16px] max-[640px]:h-[46px] max-[640px]:w-[46px]"
        onClick={toggleTheme}
        aria-label="Toggle theme"
      >
        <ThemeIcon theme={theme} />
      </button>

      <main className="relative min-h-screen">
        <div className="relative min-h-screen pl-[126px] max-[900px]:pl-[94px] max-[640px]:pl-[66px]">
          {children}
        </div>
      </main>
    </div>
  )
}