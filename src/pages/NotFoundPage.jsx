import { useLocation } from 'react-router-dom'
import CtaButton from '../components/ui/CtaButton'
import TransitionLink from '../components/transitions/TransitionLink'

export default function NotFoundPage() {
  const location = useLocation()
  const displayPath = location.pathname

  return (
    <div className="theme-animate relative min-h-[100svh] overflow-hidden bg-[var(--color-bg)] text-[var(--color-fg)]">
      <div className="mx-auto flex min-h-[100svh] w-full max-w-[1720px] items-center pl-7 px-[clamp(1.5rem,6vw,6rem)] py-24">
        <section className="relative w-full">
          <div className="mx-auto flex max-w-[820px] flex-col items-center text-center">
            <div className="theme-animate mb-8 inline-flex items-center rounded-full border border-[color:color-mix(in_srgb,var(--color-accent)_38%,transparent)] px-5 py-1.5">
              <span className="font-display text-[10px] font-black uppercase tracking-[0.24em] text-[var(--color-accent)]">
                Error 404 // Signal Lost
              </span>
            </div>

            <div className="relative">
              <h1
                className="theme-animate not-found-glitch relative m-0 font-display text-[clamp(6rem,18vw,13rem)] font-black uppercase leading-[0.84] tracking-[0.03em] text-[var(--color-fg)]"
                data-text="404"
              >
                404
              </h1>
            </div>

            <div className="mt-6 flex flex-col items-center">
              <h2 className="theme-animate m-0 font-display text-[clamp(1.5rem,3.4vw,2.5rem)] font-black uppercase leading-[0.9] tracking-[0.04em] text-[var(--color-fg)]">
                Out of Frame
              </h2>

              <p className="theme-animate mt-5 max-w-[34rem] font-sans text-[clamp(0.98rem,1.1vw,1.08rem)] font-medium leading-[1.9] tracking-[0.02em] text-[color:color-mix(in_srgb,var(--color-fg)_58%,transparent)]">
                This page went out of frame — or it never existed. The signal was lost beyond the frame.
              </p>

              <div className="theme-animate mt-7 flex w-full max-w-[520px] items-center gap-2 overflow-hidden border border-[color:color-mix(in_srgb,var(--color-fg)_10%,transparent)] bg-[color:color-mix(in_srgb,var(--color-fg)_2%,transparent)] px-4 py-3 font-mono text-[10px]">
                <span className="shrink-0 text-[var(--color-accent)]">visitor@outframe</span>
                <span className="shrink-0 text-[color:color-mix(in_srgb,var(--color-fg)_34%,transparent)]">~$</span>
                <span className="shrink-0 text-[color:color-mix(in_srgb,var(--color-fg)_64%,transparent)]">locate</span>
                <span className="truncate text-[var(--color-fg)]">{displayPath}</span>
                <span className="ml-auto shrink-0 text-[color:color-mix(in_srgb,var(--color-fg)_34%,transparent)]">
                  Route not found
                </span>
                <span className="ml-1 inline-block h-3 w-[5px] animate-pulse bg-[var(--color-accent)]" />
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <CtaButton to="/">Back to Top</CtaButton>

              <TransitionLink
                to="/cases"
                className="theme-animate inline-flex h-[52px] items-center justify-center gap-3 border border-[color:color-mix(in_srgb,var(--color-fg)_16%,transparent)] px-8 font-display text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-fg)] transition-all duration-300 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] max-[640px]:h-[46px]"
              >
                View Projects
                <svg
                  className="h-3 w-3"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </TransitionLink>
            </div>
          </div>
        </section>
      </div>

      <style>{`
        .not-found-glitch {
          text-shadow:
            0 0 18px color-mix(in_srgb, var(--color-fg) 10%, transparent),
            0 0 40px color-mix(in_srgb, var(--color-accent) 8%, transparent);
        }

        .not-found-glitch::before,
        .not-found-glitch::after {
          content: attr(data-text);
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: 0;
        }

        .not-found-glitch::before {
          color: color-mix(in_srgb, var(--color-accent) 82%, var(--color-fg));
          transform: translate3d(0, 0, 0);
          animation: outframe-glitch-1 3.6s infinite steps(1, end);
        }

        .not-found-glitch::after {
          color: color-mix(in_srgb, var(--color-fg) 88%, var(--color-accent));
          transform: translate3d(0, 0, 0);
          animation: outframe-glitch-2 4.2s infinite steps(1, end);
        }

        @keyframes outframe-glitch-1 {
          0%, 88%, 100% {
            opacity: 0;
            transform: translate3d(0, 0, 0);
            clip-path: inset(0 0 0 0);
          }
          89% {
            opacity: 0.9;
            transform: translate3d(-2px, 0, 0);
            clip-path: inset(8% 0 58% 0);
          }
          90% {
            opacity: 0.75;
            transform: translate3d(2px, 0, 0);
            clip-path: inset(62% 0 12% 0);
          }
          91% {
            opacity: 0.35;
            transform: translate3d(-1px, 0, 0);
            clip-path: inset(38% 0 34% 0);
          }
        }

        @keyframes outframe-glitch-2 {
          0%, 92%, 100% {
            opacity: 0;
            transform: translate3d(0, 0, 0);
            clip-path: inset(0 0 0 0);
          }
          93% {
            opacity: 0.7;
            transform: translate3d(2px, 0, 0);
            clip-path: inset(14% 0 66% 0);
          }
          94% {
            opacity: 0.55;
            transform: translate3d(-3px, 0, 0);
            clip-path: inset(70% 0 8% 0);
          }
          95% {
            opacity: 0.3;
            transform: translate3d(1px, 0, 0);
            clip-path: inset(42% 0 28% 0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .not-found-glitch::before,
          .not-found-glitch::after {
            animation: none;
          }
        }
      `}</style>
    </div>
  )
}