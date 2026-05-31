import React from 'react'

export default function Services() {
  return (
    <section
      id="services"
      className="theme-animate relative flex min-h-screen w-full items-center overflow-hidden bg-[var(--color-bg)] px-[clamp(1.5rem,6vw,6rem)] py-16 text-[var(--color-fg)]"
    >
      <div className="pointer-events-none absolute bottom-[-4rem] right-[-2rem] select-none font-display text-[clamp(6rem,14vw,16rem)] font-black uppercase tracking-[0.08em] text-[color:color-mix(in_srgb,var(--color-fg)_4%,transparent)]">
        PROJECT
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-12 md:flex-row md:items-center md:gap-8">
        <div className="relative z-10 flex w-full flex-col items-start md:w-[45%]">
          <div className="mb-6 flex items-center gap-4">
            <div className="theme-animate relative hidden max-[640px]:hidden md:block">
            <div className="h-px w-20 bg-[var(--color-accent)]" />
            <div
                className="absolute left-0  h-[10px] w-14 bg-[var(--color-accent)] [clip-path:polygon(0_-1px,100%_-1px,calc(100%_-_10px)_100%,10px_100%)]"
            />
            </div>

            <span className="theme-animate translate-y-[-1px] font-mono text-xs font-semibold tracking-[0.28em] text-[var(--color-accent)]">
              01
            </span>
          </div>

          <h2 className="theme-animate m-0 break-words font-display text-[clamp(2.2rem,3.8vw,3.8rem)] font-bold uppercase leading-[1.04] tracking-[0.06em] text-[var(--color-fg)]">
            Website
            <br />
            <span className="theme-animate text-[var(--color-fg)]">Development</span>
          </h2>

          <p className="theme-animate mt-6 max-w-[28rem] font-sans text-[clamp(0.92rem,1.1vw,1.05rem)] font-medium uppercase leading-[1.7] tracking-[0.16em] text-[color:color-mix(in_srgb,var(--color-fg)_52%,transparent)]">
            Creation of modern and functional websites for your business
          </p>

          <button className="theme-animate group relative mt-10 inline-flex items-center justify-between gap-6 overflow-hidden bg-[var(--color-accent)] px-8 py-4 font-sans text-xs font-black uppercase tracking-[0.18em] text-[var(--color-button-text)] [clip-path:polygon(0_0,100%_0,100%_calc(100%_-_8px),calc(100%_-_8px)_100%,0_100%)] transition-all duration-300 hover:brightness-95 active:scale-[0.98]">
            <span className="translate-y-[0.05em] text-[var(--color-button-text)]">Learn More</span>

            <svg
                className="h-4 w-4 translate-y-[0.02em] text-[var(--color-button-text)] transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
                aria-hidden="true"
            >
                <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                />
            </svg>
            </button>
        </div>

        <div className="relative flex min-h-[400px] w-full items-center justify-center md:w-[55%]">
          <div className="theme-animate absolute inset-0 flex items-center justify-center rounded-[0.75rem] border border-dashed border-[color:color-mix(in_srgb,var(--color-fg)_10%,transparent)] bg-[color:color-mix(in_srgb,var(--color-fg)_2%,transparent)] opacity-40 pointer-events-none">
            <span className="theme-animate font-mono text-xs uppercase tracking-[0.28em] text-[color:color-mix(in_srgb,var(--color-fg)_34%,transparent)]">
              [ Asset Slot Container ]
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}