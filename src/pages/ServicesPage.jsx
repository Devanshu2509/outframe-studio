import { useLayoutEffect, useRef } from 'react'
import { usePageTransition } from '../components/transitions/PageTransitionProvider'
import CtaButton from '../components/ui/CtaButton'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Footer from '../components/sections/Footer'

gsap.registerPlugin(ScrollTrigger)

const serviceList = [
  {
    num: '01',
    title: 'Brand Strategy',
    subtitle: 'Your brand’s compass.',
    description:
      'It defines purpose, sharpens positioning, and ensures every decision resonates with your audience while driving meaningful business growth.',
    services: [
      'Research & Insights',
      'Go-to-Market Strategy (GTM)',
      'Brand Architecture',
      'Purpose, Mission, Vision',
      'Value Proposition',
      'Communication Strategy',
      'Verbal Identity',
      'Naming',
    ],
    video: '/videos/brand-strategy.mp4',
    poster: '/bird.jpg',
  },
  {
    num: '02',
    title: 'Brand Identity',
    subtitle: 'The visual heartbeat of your brand.',
    description:
      'We shape a distinct visual language that turns heads, stirs emotion, and makes your brand unforgettable across every touchpoint.',
    services: [
      'Logotype & Symbol Design',
      'Typography & Color Systems',
      'Brand Book & Guidelines',
      'Illustrations & 3D Visuals',
      'Motion Graphics & Storytelling',
      'Art Direction',
      'Packaging Design',
    ],
    video: '/videos/brand-identity.mp4',
    poster: '/bird.jpg',
  },
  {
    num: '03',
    title: 'Website',
    subtitle: 'The digital face of your brand.',
    description:
      'We create websites that captivate, connect, and leave a lasting impression through clarity, motion, and performance.',
    services: [
      'UX Design',
      'Interactive UI Design',
      'Information Architecture',
      'Custom Web Development',
      'Scroll Based Animations & 3D',
      'Editorial Design & CMS',
      'Performance Optimization',
      'Website Maintenance & Support',
    ],
    video: '/videos/website.mp4',
    poster: '/bird.jpg',
  },
  {
    num: '04',
    title: 'Digital Product',
    subtitle: 'The engine of your digital experience.',
    description:
      'We design SaaS products and mobile apps that are functional, scalable, and always one step ahead of user expectations.',
    services: [
      'UX Design',
      'User Research & Testing',
      'Interactive Prototypes',
      'Mobile App UI Design',
      'Software UI Design',
      'Web App Design',
      'Interaction & Motion Design',
    ],
    video: '/videos/digital-product.mp4',
    poster: '/bird.jpg',
  },
  {
    num: '05',
    title: 'E-commerce',
    subtitle: 'Your brand’s digital marketplace.',
    description:
      'We build e-commerce experiences that feel effortless to shop, technically robust to run, and memorable enough to bring customers back.',
    services: [
      'Consulting & Strategy',
      'Custom Storefront Design & UX',
      'Technical & Compliances',
      'Engineering & Execution',
      'Optimisation & Growth',
      'Maintenance & Support',
    ],
    video: '/videos/ecommerce.mp4',
    poster: '/bird.jpg',
  },
  {
    num: '06',
    title: 'Content Design',
    subtitle: 'Turning ideas into captivating visuals and stories.',
    description:
      'We produce top-tier content with impact, whether for a campaign, a commercial, or a brand story that needs to move people.',
    services: [
      'Concept Development',
      'Social Media Content',
      'Motion Graphics & CGI',
      'Photography',
      'Video & Post-Production',
      'Content & Copywriting',
      '360 Campaign Design',
    ],
    video: '/videos/content-design.mp4',
    poster: '/bird.jpg',
  },
]

export default function ServicesPage() {
  const pageRef = useRef(null)
  const heroRef = useRef(null)
  const stackRef = useRef(null)
  const cardsRef = useRef([])
  const mediaRef = useRef([])

  const { isTransitioning } = usePageTransition()

  cardsRef.current = []
  mediaRef.current = []

 useLayoutEffect(() => {
    const page = pageRef.current
    const cards = cardsRef.current.filter(Boolean)
    if (window.innerWidth < 900) {
      gsap.set(cards, { clearProps: 'all' })
    } else {
      cards.forEach((card, i) => {
        gsap.set(card, { yPercent: i === 0 ? 0 : 100, zIndex: i })
      })
    }

    const heroItems = heroRef.current?.querySelectorAll('[data-hero-item]')
    if (!heroItems?.length) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroItems,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
        }
      )
    }, page)

    return () => ctx.revert()
  }, [])

  useLayoutEffect(() => {
    if (isTransitioning || window.innerWidth < 900) return

    const page = pageRef.current
    const stack = stackRef.current
    const cards = cardsRef.current.filter(Boolean)
    const mediaItems = mediaRef.current.filter(Boolean)

    if (!page || !stack || !cards.length) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stack,
          start: 'top top',
          end: `+=${100 * (cards.length - 1)}%`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 1,
        },
      })

      cards.forEach((card, index) => {
        if (index === 0) return

        const media = mediaItems[index]

        tl.to(
          card,
          {
            yPercent: 0,
            duration: 0.55,
            ease: 'none',
          },
          index - 1
        )

        if (media) {
          tl.fromTo(
            media,
            {
              yPercent: 12,
              scale: 1.06,
            },
            {
              yPercent: 0,
              scale: 1,
              duration: 0.55,
              ease: 'none',
            },
            index - 1
          )
        }
      })
    }, page)

    return () => ctx.revert()
  }, [isTransitioning])

  return (
    <>
    <div ref={pageRef} className="page-shell relative z-10">
      <div className="page-container py-24 md:py-28">
        <section ref={heroRef} className="theme-animate relative border-fade-b pb-10 md:pb-12">
          <div className="grid grid-cols-1 gap-10 xl:grid-cols-12 xl:items-end">
            <div className="xl:col-span-8">
              <div data-hero-item className="eyebrow mb-6">
                <div className="eyebrow-mark">
                  <div className="eyebrow-line" />
                  <div className="eyebrow-notch" />
                </div>
                <span className="eyebrow-text">01 — Services</span>
              </div>

              <h1 data-hero-item className="heading-page heading-page--hero-alt max-w-[8ch]">
                Strategy.
                <br />
                Identity.
                <br />
                <span className="theme-animate text-[var(--color-accent)]">Experience.</span>
              </h1>
            </div>

            <div className="xl:col-span-4 xl:pb-2">
              <div data-hero-item className="max-w-[24rem] xl:ml-auto">
                <div className="hero-stat">
                  <span className="hero-stat-label">Capabilities</span>
                  <span className="hero-stat-value text-[clamp(1.2rem,2vw,1.8rem)]">06</span>
                </div>

                <p className="body-copy body-copy--fixed">
                  A focused service ecosystem spanning brand thinking, visual systems, digital products,
                  commerce, and content — designed to move brands with more precision and impact.
                </p>
              </div>
            </div>
          </div>

          <div data-hero-item className="hero-meta">
            <div className="hero-meta-item">Research, design, motion, systems</div>
            <div className="hero-meta-item hero-meta-item--center">Brand · Websites · Products · E-commerce · Content</div>
            <div className="hero-meta-item hero-meta-item--accent">Selected capabilities below</div>
          </div>
        </section>
      </div>

      <section ref={stackRef} className="relative z-10 h-screen w-screen max-w-none -ml-[126px] overflow-hidden max-[900px]:ml-0 max-[900px]:w-full max-[900px]:h-auto max-[900px]:overflow-visible max-[900px]:flex max-[900px]:flex-col max-[900px]:gap-16 max-[900px]:py-10">
        {serviceList.map((service, index) => (
          <article
            key={service.num}
            ref={(el) => (cardsRef.current[index] = el)}
            className={`theme-animate absolute inset-0 flex h-full w-full flex-col justify-center bg-[var(--color-bg)] will-change-transform max-[900px]:relative max-[900px]:inset-auto max-[900px]:h-auto max-[900px]:w-full max-[900px]:py-8 max-[900px]:justify-start ${
              index > 0
                ? 'border-t border-[color:color-mix(in_srgb,var(--color-fg)_10%,transparent)] shadow-[0_-20px_50px_rgba(0,0,0,0.12)] max-[900px]:shadow-none'
                : ''
            }`}
          >
            <div className="mx-auto w-full max-w-[1600px] pl-[calc(126px+clamp(1.5rem,5vw,5rem))] max-[900px]:pl-[clamp(1.5rem,5vw,5rem)] pr-[clamp(1.5rem,5vw,5rem)]">
              <div className="mb-8 flex w-full flex-col md:mb-12">
                <div className="theme-animate mb-4 flex items-center gap-6">
                  <span className="theme-animate font-mono text-[11px] font-semibold tracking-[0.2em] text-[var(--color-accent)]">
                    {service.num} / 0{serviceList.length}
                  </span>
                  <div className="theme-animate h-px w-24 bg-[color:color-mix(in_srgb,var(--color-fg)_10%,transparent)]" />
                </div>

                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                  <h2 className="theme-animate m-0 max-w-[13ch] font-display text-[clamp(2.2rem,4.2vw,4.8rem)] uppercase leading-[0.92] tracking-[-0.032em] text-[var(--color-fg)]">
                    {service.title}
                  </h2>

                  <p className="label-muted m-0 max-w-[220px] pb-1 tracking-[0.2em] md:text-right">
                    {service.subtitle}
                  </p>
                </div>
              </div>

              <div className="grid w-full grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 lg:items-start">
                <div className="lg:col-span-5">
                  <div className="media-frame--video mb-8">
                    <video
                      ref={(el) => (mediaRef.current[index] = el)}
                      className="media-cover"
                      src={service.video}
                      poster={service.poster}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    />
                  </div>
                </div>

                <div className="flex flex-col lg:col-span-6 lg:col-start-7 lg:pt-2">
                  <div className="theme-animate mb-8">
                    <span className="label-field">Services</span>
                  </div>

                  <p className="theme-animate m-0 mb-14 max-w-[29rem] font-sans text-[clamp(0.98rem,1.08vw,1.04rem)] leading-[1.95] tracking-[0.012em] text-[color:color-mix(in_srgb,var(--color-fg)_72%,transparent)]">
                    {service.description}
                  </p>

                  <ul className="theme-animate m-0 grid list-none grid-cols-1 gap-x-10 gap-y-4 p-0 md:grid-cols-2">
                    {service.services.map((item) => (
                      <li
                        key={item}
                        className="theme-animate font-display text-[clamp(1.12rem,1.35vw,1.5rem)] font-medium leading-[1.18] tracking-[-0.012em] text-[var(--color-fg)]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="theme-animate mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
                    <span className="label-muted text-[var(--color-accent)] tracking-[0.18em]">
                      {service.subtitle}
                    </span>
                    <span className="theme-animate font-sans text-[0.76rem] uppercase tracking-[0.18em] text-[color:color-mix(in_srgb,var(--color-fg)_38%,transparent)]">
                      Strategy · Design · Execution
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* <div className="theme-animate mx-auto w-full max-w-[1600px] px-[clamp(1.5rem,5vw,5rem)] pb-20 pt-16 md:pb-24 md:pt-20">
        <section>
          <div className="theme-animate flex flex-wrap items-center justify-between gap-8 border-t border-[color:color-mix(in_srgb,var(--color-fg)_8%,transparent)] pt-10">
            <p className="theme-animate m-0 max-w-[14ch] font-display text-[clamp(1.5rem,2.6vw,2.6rem)] uppercase leading-[0.95] tracking-[-0.02em] text-[var(--color-fg)]">
              Ready to build with clarity?
            </p>
            <CtaButton to="/contact">Start a Project</CtaButton>
          </div>
        </section>
      </div> */}
    </div>

    <Footer />
    </>
  )
}