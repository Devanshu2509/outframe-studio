import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const gridLayout = [
  [1, null,null , 2],
  [null, 3, null, null],
  [4, null, null, 5],
  [null, 6, 7, null],
  [8, null, null, 9],
  [null, null, 10, null],
  [null, 11, null, 12],
  [13, null, 14, null],
  [null, 15, null, null],
  [16, null, null, 17],
]

const teamMembers = [
  { id: 1, name: 'Aarav Mehta', role: 'Creative Director', image: '/team/team-1.jpg', origin: 'right' },
  { id: 2, name: 'Ira Kapoor', role: 'Brand Strategist', image: '/team/team-2.jpg', origin: 'left' },
  { id: 3, name: 'Kabir Sethi', role: 'Design Lead', image: '/team/team-3.jpg', origin: 'left' },
  { id: 4, name: 'Reyansh Malik', role: 'Frontend Engineer', image: '/team/team-4.jpg', origin: 'right' },
  { id: 5, name: 'Myra Khanna', role: 'Motion Designer', image: '/team/team-5.jpg', origin: 'left' },
  { id: 6, name: 'Vihaan Rao', role: 'Experience Designer', image: '/team/team-6.jpg', origin: 'left' },
  { id: 7, name: 'Anaya Batra', role: 'Visual Designer', image: '/team/team-7.jpg', origin: 'right' },
  { id: 8, name: 'Arjun Tandon', role: 'Technical Director', image: '/team/team-8.jpg', origin: 'left' },
  { id: 9, name: 'Siya Nair', role: 'Project Lead', image: '/team/team-9.jpg', origin: 'left' },
  { id: 10, name: 'Ishaan Gupta', role: '3D Artist', image: '/team/team-10.jpg', origin: 'left' },
  { id: 11, name: 'Kiara Sood', role: 'Content Strategist', image: '/team/team-11.jpg', origin: 'left' },
  { id: 12, name: 'Dev Arora', role: 'Interaction Designer', image: '/team/team-12.jpg', origin: 'left' },
  { id: 13, name: 'Rhea Jain', role: 'Producer', image: '/team/team-13.jpg', origin: 'right' },
  { id: 14, name: 'Advik Shah', role: 'WebGL Developer', image: '/team/team-14.jpg', origin: 'left' },
  { id: 15, name: 'Sana Verma', role: 'Client Partner', image: '/team/team-15.jpg', origin: 'left' },
  { id: 16, name: 'Yuvan Desai', role: 'Art Director', image: '/team/team-16.jpg', origin: 'right' },
  { id: 17, name: 'Nitya Bose', role: 'Studio Manager', image: '/team/team-17.jpg', origin: 'left' },
]

const motionPresets = [
  { yStart: 24, yEnd: -16, sStart: 0.58, sMid: 1.12, sEnd: 0.86, rotXStart: 7, rotXEnd: -5, zStart: -120, zEnd: -70 },
  { yStart: 20, yEnd: -18, sStart: 0.62, sMid: 1.1, sEnd: 0.88, rotXStart: 6, rotXEnd: -4, zStart: -100, zEnd: -60 },
  { yStart: 26, yEnd: -14, sStart: 0.56, sMid: 1.14, sEnd: 0.84, rotXStart: 8, rotXEnd: -5, zStart: -135, zEnd: -75 },
  { yStart: 22, yEnd: -20, sStart: 0.6, sMid: 1.11, sEnd: 0.87, rotXStart: 6, rotXEnd: -4, zStart: -110, zEnd: -65 },
]

export default function TeamSection() {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const imageRefs = useRef([])

  useLayoutEffect(() => {
    const section = sectionRef.current
    const header = headerRef.current
    if (!section || !header) return

    ScrollTrigger.saveStyles('.team-card, .team-header')
    const mm = gsap.matchMedia()

    mm.add('(min-width: 1000px)', () => {
      const ctx = gsap.context(() => {
        const cards = imageRefs.current.filter(Boolean)

        gsap.set(cards, {
          autoAlpha: 0,
          force3D: true,
        })

        ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          pin: header,
          pinSpacing: false,
          invalidateOnRefresh: true,
        })

        cards.forEach((card, index) => {
          const motion = motionPresets[index % motionPresets.length]

          gsap
            .timeline({
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.45,
                invalidateOnRefresh: true,
              },
            })
            .fromTo(
              card,
              {
                yPercent: motion.yStart,
                scale: motion.sStart,
                autoAlpha: 0,
                transformPerspective: 1200,
                rotationX: motion.rotXStart,
                z: motion.zStart,
              },
              {
                yPercent: 0,
                scale: motion.sMid,
                autoAlpha: 1,
                rotationX: 0,
                z: 0,
                ease: 'none',
                duration: 0.54,
              }
            )
            .to(card, {
              yPercent: motion.yEnd,
              scale: motion.sEnd,
              autoAlpha: 0,
              rotationX: motion.rotXEnd,
              z: motion.zEnd,
              ease: 'none',
              duration: 0.46,
            })
        })

        ScrollTrigger.refresh()
      }, section)

      return () => ctx.revert()
    })

    mm.add('(max-width: 999px)', () => {
      const ctx = gsap.context(() => {
        const cards = imageRefs.current.filter(Boolean)
        gsap.set(cards, {
          clearProps: 'all',
          autoAlpha: 1,
        })
      }, section)

      return () => ctx.revert()
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="theme-animate relative w-full overflow-hidden bg-[var(--color-bg)] text-[var(--color-fg)]"
    >
      <div
        ref={headerRef}
        className="team-header theme-animate pointer-events-none absolute inset-0 z-10 flex h-[100svh] w-full flex-col items-center justify-center gap-4 px-4 text-center"
      >
        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <div className="h-px w-20 bg-[var(--color-accent)]" />
            <div className="absolute left-0  h-[10px] w-14 bg-[var(--color-accent)] [clip-path:polygon(0_-1px,100%_-1px,calc(100%_-_10px)_100%,10px_100%)]" />
          </div>

          <span className="font-display text-[10px] font-black uppercase tracking-[0.28em] text-[var(--color-accent)]">
            03 — The Studio
          </span>
        </div>

        <h2 className="m-0 font-display text-[clamp(3rem,7vw,7.5rem)] font-black uppercase leading-[0.92] tracking-[-0.04em] text-[var(--color-fg)]">
          People
          <br />
          <span className="text-[var(--color-accent)]">Behind</span>
        </h2>

        {/* <p className="max-w-[34rem] text-[clamp(0.9rem,0.95vw,1rem)] font-medium uppercase tracking-[0.04em] text-[color:color-mix(in_srgb,var(--color-fg)_56%,transparent)]">
          The team shaping brand systems, digital products, and immersive web experiences.
        </p> */}
      </div>

      <div className="relative z-[1] [perspective:1200px] [transform-style:preserve-3d]">
        {gridLayout.map((row, rowIndex) => (
          <div key={rowIndex} className="flex w-full">
            {row.map((imageIndex, colIndex) => {
              const member = imageIndex !== null ? teamMembers[imageIndex - 1] : null

              return (
                <div
                  key={colIndex}
                  className="theme-animate aspect-square flex-1 bg-[var(--color-bg)]"
                >
                  {member && (
                    <article
                      ref={(el) => {
                        if (el) imageRefs.current[member.id - 1] = el
                      }}
                      className={`team-card theme-animate relative h-full w-full overflow-hidden bg-[var(--color-bg)] will-change-transform [backface-visibility:hidden] [transform-style:preserve-3d] ${
                        member.origin === 'right' ? 'origin-[100%_50%]' : 'origin-[0%_50%]'
                      }`}
                    >
                      <img
                        src={member.image}
                        alt={member.name}
                        loading="lazy"
                        decoding="async"
                        className="block h-full w-full scale-[1.03] object-cover saturate-[.22] brightness-[.9] contrast-[1.04]"
                      />

                      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.04),transparent_34%,transparent_58%,rgba(0,0,0,0.76))]" />

                      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] p-4 md:p-5">
                        <div className="theme-animate h-px w-14 bg-[var(--color-accent)]" />
                        <div className="absolute  h-[7px] w-8 bg-[var(--color-accent)] [clip-path:polygon(0_0px,100%_-1px,calc(100%_-_6px)_100%,6px_100%)]" />

                        <h3 className="pl-8 m-0 mt-2 font-display text-[clamp(1rem,1.25vw,1.4rem)] font-black uppercase leading-[0.96] tracking-[-0.02em] text-white">
                          {member.name}
                        </h3>

                        <p className="mt-1 m-0 text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.18em] text-white/68">
                          {member.role}
                        </p>
                      </div>
                    </article>
                  )}
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </section>
  )
}