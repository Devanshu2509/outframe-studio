import CtaButton from '../ui/CtaButton'

export default function AboutFinalCTA() {
  return (
    <section className="section-shell section-shell--flush">
      <div className="content-wrap--inset py-24 md:py-32">
        <div className="pt-10 md:pt-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <div className="eyebrow mb-6">
                <div className="eyebrow-mark">
                  <div className="eyebrow-line" />
                  <div className="eyebrow-notch" />
                </div>

                <span className="eyebrow-text">04 — Start Something</span>
              </div>

              <h2 className="heading-page heading-page--cta-block">
                Let’s Build
                <br />
                <span className="text-[var(--color-accent)]">What Matters</span>
              </h2>
            </div>

            <div className="md:col-span-4">
              <p className="body-copy body-copy--sm m-0 max-w-[24rem]">
                From brand-led websites to full digital products, we design and build systems that stay sharp in motion, in code, and in use.
              </p>
            </div>
          </div>

          <div className="border-fade-t mt-12 grid grid-cols-1 gap-10 pt-8 md:mt-14 md:grid-cols-12 md:gap-12 md:pt-10">
            <div className="md:col-span-7">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
                <div className="border-l border-[var(--color-accent)] pl-5">
                  <div className="label-kicker mb-2">Best for</div>
                  <p className="body-copy m-0 max-w-[18rem] text-[0.98rem] text-[color:color-mix(in_srgb,var(--color-fg)_60%,transparent)]">
                    Founders, studios, and teams that want something authored — not off-the-shelf.
                  </p>
                </div>

                <div className="border-l border-[color:color-mix(in_srgb,var(--color-fg)_10%,transparent)] pl-5">
                  <div className="label-kicker mb-2">Scope</div>
                  <p className="body-copy m-0 max-w-[18rem] text-[0.98rem] text-[color:color-mix(in_srgb,var(--color-fg)_60%,transparent)]">
                    Brand systems, marketing sites, product design, frontend builds, and motion-led experiences.
                  </p>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 md:pl-6">
              <div className="flex flex-col items-start gap-5">
                <CtaButton to="/contact">Start a Project</CtaButton>

                <p className="body-copy m-0 max-w-[21rem] text-[0.92rem] text-[color:color-mix(in_srgb,var(--color-fg)_48%,transparent)]">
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
