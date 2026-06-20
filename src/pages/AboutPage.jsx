import { useLayoutEffect, useRef } from 'react'
import CtaButton from '../components/ui/CtaButton'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import TeamSection from '../components/sections/TeamSection'
import AboutFinalCTA from '../components/sections/AboutFinalCTA'
import Footer from '../components/sections/Footer'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: '4+', label: 'Years of craft' },
  { value: '60+', label: 'Projects shipped' },
  { value: '100%', label: 'Custom code' },
  { value: '∞', label: 'Iterations' },
]

export default function AboutPage() {
  const pageRef = useRef(null)
  const heroRef = useRef(null)
  const statsRef = useRef([])
  const quoteRef = useRef(null)
  const manifestoRef = useRef(null)
  const imageRef = useRef(null)
  const imageOverlayRef = useRef(null)

  statsRef.current = []

  useLayoutEffect(() => {
    const page = pageRef.current
    if (!page) return

    const ctx = gsap.context(() => {
      const heroItems = heroRef.current?.querySelectorAll('[data-hero-item]')
      if (heroItems?.length) {
        gsap.fromTo(
          heroItems,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.08,
            ease: 'power3.out',
          }
        )
      }

      const validStats = statsRef.current.filter(Boolean)
      if (validStats.length) {
        gsap.fromTo(
          validStats,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: validStats[0],
              start: 'top 84%',
              toggleActions: 'play none none none',
            },
          }
        )
      }

      if (quoteRef.current) {
        gsap.fromTo(
          quoteRef.current,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: quoteRef.current,
              start: 'top 78%',
              toggleActions: 'play none none none',
            },
          }
        )
      }

      if (manifestoRef.current) {
        const manifestoItems = manifestoRef.current.querySelectorAll('[data-manifesto-item]')
        gsap.fromTo(
          manifestoItems,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: manifestoRef.current,
              start: 'top 76%',
              toggleActions: 'play none none none',
            },
          }
        )
      }

      const overlay = imageOverlayRef.current
      const img = imageRef.current
      if (overlay && img) {
        gsap.set(overlay, { xPercent: -101 })
        gsap.set(img, { opacity: 0, scale: 1.05 })

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: img,
            start: 'top 74%',
            toggleActions: 'play none none none',
          },
        })

        tl.to(overlay, { xPercent: 0, duration: 0.48, ease: 'power2.inOut' })
          .set(img, { opacity: 1 })
          .to(overlay, { xPercent: 101, duration: 0.56, ease: 'power2.out' })
          .to(img, { scale: 1, duration: 0.78, ease: 'power2.out' }, '-=0.56')
      }
    }, page)

    return () => ctx.revert()
  }, [])

  return (
    <>
      <div ref={pageRef} className="page-shell">
        <div className="page-container">
          <section className="page-hero overflow-visible">
            <div ref={heroRef} className="relative z-10">
              <div className="grid grid-cols-1 gap-10 xl:grid-cols-12 xl:items-end">
                <div className="xl:col-span-8">
                  <div data-hero-item className="eyebrow mb-6">
                    <div className="eyebrow-mark">
                      <div className="eyebrow-line" />
                      <div className="eyebrow-notch" />
                    </div>

                    <span className="eyebrow-text">02 — Who We Are</span>
                  </div>

                  <h1 data-hero-item className="heading-page heading-page--hero max-w-[10ch] tracking-[-0.025em]">
                    Beyond The
                    <br />
                    <span className="text-[var(--color-accent)]">Frame</span>
                  </h1>
                </div>

                <div className="xl:col-span-4 xl:pb-2">
                  <div data-hero-item className="max-w-[24rem] xl:ml-auto">
                    <div className="hero-stat">
                      <span className="hero-stat-label">Studio</span>
                      <span className="hero-stat-value hero-stat-value--loose">Since 2021</span>
                    </div>

                    <p className="body-copy body-copy--sm max-w-[24rem]">
                      Outframe builds digital systems where design, motion, and engineering move with the same intent.
                    </p>
                  </div>
                </div>
              </div>

              <div data-hero-item className="hero-meta">
                <div className="hero-meta-item">Design, motion, systems, engineering</div>
                <div className="hero-meta-item hero-meta-item--center">Built for clarity, originality, and long-term use</div>
                <div className="hero-meta-item hero-meta-item--accent">A studio practice in motion</div>
              </div>
            </div>
          </section>
        </div>

        <section className="border-fade-b py-8">
          <div className="content-wrap--inset">
            <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4 md:gap-x-12">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  ref={(el) => (statsRef.current[i] = el)}
                  className="flex flex-col items-start gap-2"
                >
                  <span className="font-display text-[clamp(2.4rem,4vw,4rem)] leading-none tracking-[-0.04em] text-[var(--color-accent)]">
                    {s.value}
                  </span>
                  <span className="label-muted tracking-[0.2em]">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="content-wrap--inset">
          <section className="grid grid-cols-1 gap-14 py-24 md:grid-cols-12 md:gap-12 lg:gap-20">
            <div
              ref={quoteRef}
              className="flex items-start md:col-span-5"
            >
              <div className="max-w-[20rem] border-l border-[var(--color-accent)] pl-5 md:pl-6">
                <div className="label-kicker mb-3 tracking-[0.24em]">Studio Note</div>
                <p className="m-0 font-display text-[clamp(1.6rem,2.6vw,2.8rem)] uppercase leading-[1] tracking-[-0.03em] text-[var(--color-fg)]">
                  We don’t ship templates.
                  <br />
                  We build authored systems.
                </p>
              </div>
            </div>

            <div
              ref={manifestoRef}
              className="grid grid-cols-1 gap-0 pt-8 md:col-span-7"
            >
              <div data-manifesto-item className="grid grid-cols-1 gap-5 py-6 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-3">
                  <span className="label-kicker tracking-[0.22em]">
                    Code first
                  </span>
                </div>
                <div className="md:col-span-9">
                  <p className="m-0 max-w-[38rem] font-sans text-[clamp(1rem,1.1vw,1.08rem)] font-medium leading-[1.9] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_60%,transparent)]">
                    We don’t rely on builders or rigid templates. Everything is designed and developed around the actual needs of the brand, the product, and the user journey.
                  </p>
                </div>
              </div>

              <div data-manifesto-item className="grid grid-cols-1 gap-5 border-fade-t py-6 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-3">
                  <span className="label-kicker tracking-[0.22em]">
                    Design with structure
                  </span>
                </div>
                <div className="md:col-span-9">
                  <p className="m-0 max-w-[38rem] font-sans text-[clamp(1rem,1.1vw,1.08rem)] font-medium leading-[1.9] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_60%,transparent)]">
                    Our work lives between clarity and character — strong typography, considered motion, and visual systems that feel specific instead of generic.
                  </p>
                </div>
              </div>

              <div data-manifesto-item className="grid grid-cols-1 gap-5 border-fade-t py-6 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-3">
                  <span className="label-kicker tracking-[0.22em]">
                    Built to evolve
                  </span>
                </div>
                <div className="md:col-span-9">
                  <p className="m-0 max-w-[38rem] font-sans text-[clamp(1rem,1.1vw,1.08rem)] font-medium leading-[1.9] tracking-[0.03em] text-[color:color-mix(in_srgb,var(--color-fg)_60%,transparent)]">
                    From websites to full digital products, every system is made to scale, adapt, and stay sharp long after launch.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-1 gap-10 pb-24 md:grid-cols-12 md:items-end">
            <div className="relative md:col-span-8">
              <div className="eyebrow mb-4">
                <div className="eyebrow-mark relative">
                  <div className="eyebrow-line" />
                  <div className="eyebrow-notch top-[8px]" />
                </div>
                <span className="label-kicker tracking-[0.22em]">
                  Beyond the frame, beyond the code
                </span>
              </div>

              <div className="media-frame--plain relative w-full">
                <div ref={imageOverlayRef} className="media-reveal z-[3]" />
                <img
                  ref={imageRef}
                  src="/bird.jpg"
                  alt="Outframe studio visual"
                  className="media-fill"
                />
              </div>
            </div>

            <div className="md:col-span-4 md:pl-6">
              <div className="pt-6">
                <p className="body-copy body-copy--sm m-0 max-w-[20rem]">
                  Every detail is shaped to carry brand meaning through layout, interaction, and performance.
                </p>

                <CtaButton to="/contact" className="mt-8">
                  Contact Us
                </CtaButton>
              </div>
            </div>
          </section>
        </div>
      </div>

      <TeamSection />
     
      {/* <AboutFinalCTA /> */}
       <Footer />
    </>
  )
}