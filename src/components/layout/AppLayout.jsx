import { useId } from 'react'
import { useTheme } from '../../hooks/useTheme'

function BrandMark() {
  return (
    <div className="theme-animate relative grid h-[74px] w-[74px] place-items-center border border-[color:color-mix(in_srgb,var(--color-fg)_56%,transparent)] text-[var(--color-fg)] before:absolute before:left-[-2px] before:top-[-2px] before:h-1 before:w-1 before:rounded-full before:bg-current before:shadow-[70px_0_0_currentColor,0_70px_0_currentColor,70px_70px_0_currentColor] max-[900px]:h-[58px] max-[900px]:w-[58px] max-[900px]:before:shadow-[54px_0_0_currentColor,0_54px_0_currentColor,54px_54px_0_currentColor]">
      <div className="font-display text-center text-[0.96rem] leading-[0.82] max-[900px]:text-[0.82rem]">
        OUT
        <br />
        FRA
        <br />
        ME
      </div>
    </div>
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
              transform: isDark ? 'translate3d(0,0,0)' : 'translate3d(100%,-100%,0)',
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
  { href: '#servicos', label: 'Serviços' },
  { href: '#cases', label: 'Cases' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#contato', label: 'Contato' },
]

export default function AppLayout({ children }) {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="theme-stage relative min-h-screen bg-[var(--color-bg)] text-[var(--color-fg)]">
      <aside className="fixed inset-y-[30px] left-[30px] z-40 flex w-[92px] flex-col items-center max-[900px]:w-[66px] max-[640px]:inset-y-[16px] max-[640px]:left-[16px] max-[640px]:w-[56px]">
        <div className="mt-[2px] flex flex-col items-center gap-[3.1rem]">
          <BrandMark />
        </div>

        <div className="flex flex-1 items-center">
          <nav className="flex flex-col gap-[1.9rem] max-[900px]:gap-[1.55rem] max-[640px]:gap-[1.35rem]">
            {navItems.map(item => (
              <a
                key={item.href}
                href={item.href}
                className="theme-animate font-display rotate-180 text-[0.8rem] uppercase tracking-[0.11em] text-[color:color-mix(in_srgb,var(--color-fg)_82%,transparent)] transition-colors duration-200 hover:text-[var(--color-fg)] [writing-mode:vertical-rl] max-[900px]:text-[0.64rem] max-[640px]:text-[0.58rem]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mb-[3px] flex flex-col items-center gap-[0.78rem]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="theme-animate text-[var(--color-fg)]"
          >
            <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
          </svg>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="theme-animate text-[var(--color-fg)]"
          >
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
          </svg>

          <div className="theme-animate rounded-[0.28rem] border border-[color:color-mix(in_srgb,var(--color-fg)_36%,transparent)] px-[0.4rem] py-[0.16rem] font-display text-[0.66rem] leading-none">
            EN
          </div>
        </div>
      </aside>

      <button
        className="theme-animate fixed right-[30px] top-[30px] z-[60] grid h-[50px] w-[50px] place-items-center text-[var(--color-fg)] max-[640px]:right-[16px] max-[640px]:top-[16px] max-[640px]:h-[46px] max-[640px]:w-[46px]"
        onClick={toggleTheme}
        aria-label="Toggle theme"
      >
        <ThemeIcon theme={theme} />
      </button>

      <div className="relative ml-[132px] min-h-screen max-[900px]:ml-[96px] max-[640px]:ml-[72px]">
        <div className="relative min-h-screen">{children}</div>
      </div>
    </div>
  )
}