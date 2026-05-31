import { Link } from 'react-router-dom'

export default function AboutFinalCTA() {
  return (
    <section className="theme-animate relative overflow-hidden bg-[var(--color-bg)] text-[var(--color-fg)]">
      <div className="mx-auto w-full max-w-7xl px-[clamp(1.5rem,6vw,6rem)] py-24 md:py-32">
        <div className="border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pt-10 md:pt-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <div className="mb-6 flex items-center gap-4">
                <div className="theme-animate relative hidden md:block">
                  <div className="h-px w-20 bg-[var(--color-accent)]" />
                  <div className="absolute left-0 top-[6px] h-[10px] w-14 bg-[var(--color-accent)] [clip-path:polygon(0_-1px,100%_-1px,calc(100%_-_10px)_100%,10px_100%)]" />
                </div>

                <span className="font-display text-[10px] font-black uppercase tracking-[0.28em] text-[var(--color-accent)]">
                  04 — Start Something
                </span>
              </div>

              <h2 className="m-0 max-w-5xl font-display text-[clamp(3.2rem,7vw,7rem)] uppercase leading-[0.86] tracking-[-0.055em] text-[var(--color-fg)]">
                Let’s Build
                <br />
                <span className="text-[var(--color-accent)]">What Matters</span>
              </h2>
            </div>

            <div className="md:col-span-4">
              <p className="m-0 max-w-[24rem] font-sans text-[clamp(0.96rem,1vw,1rem)] font-medium leading-[1.9] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_58%,transparent)]">
                From brand-led websites to full digital products, we design and build systems that stay sharp in motion, in code, and in use.
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pt-8 md:mt-14 md:grid-cols-12 md:gap-12 md:pt-10">
            <div className="md:col-span-7">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
                <div className="border-l border-[var(--color-accent)] pl-5">
                  <div className="mb-2 font-display text-[10px] font-black uppercase tracking-[0.22em] text-[var(--color-accent)]">
                    Best for
                  </div>
                  <p className="m-0 max-w-[18rem] font-sans text-[0.98rem] font-medium leading-[1.9] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_60%,transparent)]">
                    Founders, studios, and teams that want something authored — not off-the-shelf.
                  </p>
                </div>

                <div className="border-l border-[color:color-mix(in_srgb,var(--color-fg)_10%,transparent)] pl-5">
                  <div className="mb-2 font-display text-[10px] font-black uppercase tracking-[0.22em] text-[var(--color-accent)]">
                    Scope
                  </div>
                  <p className="m-0 max-w-[18rem] font-sans text-[0.98rem] font-medium leading-[1.9] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_60%,transparent)]">
                    Brand systems, marketing sites, product design, frontend builds, and motion-led experiences.
                  </p>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 md:pl-6">
              <div className="flex flex-col items-start gap-5">
                <Link
                  to="/contact"
                  className="theme-animate group relative inline-flex w-fit items-center gap-4 overflow-hidden bg-[var(--color-accent)] px-8 py-4 font-display text-xs uppercase tracking-[0.18em] text-[var(--color-button-text)] [clip-path:polygon(0_0,100%_0,100%_calc(100%_-_8px),calc(100%_-_8px)_100%,0_100%)] transition-all duration-300 hover:brightness-95 active:scale-[0.98]"
                >
                  <svg
                    className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                  </svg>
                  <span className="translate-y-[0.05em]">Start a Project</span>
                </Link>

                <p className="m-0 max-w-[21rem] font-sans text-[0.92rem] font-medium leading-[1.9] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_48%,transparent)]">
                  Tell us what you’re building. We’ll reply with a clear next step, scope direction, and whether we’re the right fit.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}