import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import HeroScene from '../three/HeroScene'

const words = ['SISTEMAS', 'SOLUÇÕES', 'SITES', 'APPS']

function HeroBlob() {
  return (
    <div className="hero-canvas absolute inset-0 z-0 pointer-events-none">
      <div className="absolute right-[-10%] top-[-10%] h-[120%] w-[52%] opacity-[0.96] max-[900px]:right-[-18%] max-[900px]:top-[-4%] max-[900px]:h-[108%] max-[900px]:w-[68%]">
        <HeroScene />
      </div>

      <div
        className="theme-animate absolute inset-y-0 right-[-2%] w-[40%] opacity-[0.08] dark:opacity-[0.16]"
        style={{
          background:
            'linear-gradient(90deg, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.025) 42%, rgba(0,0,0,0) 100%)',
        }}
      />

      <div
        className="theme-animate absolute right-[-8%] top-[-10%] h-[88%] w-[58%] opacity-[0.14] dark:opacity-[0.3]"
        style={{
          background:
            'radial-gradient(circle at 68% 18%, rgba(255,120,120,0.12), transparent 0 20%), radial-gradient(circle at 76% 36%, rgba(255,90,90,0.08), transparent 0 24%), radial-gradient(circle at 78% 62%, rgba(255,80,80,0.06), transparent 0 28%)',
          filter: 'blur(10px)',
        }}
      />
    </div>
  )
}

export default function Hero() {
  const [index, setIndex] = useState(0)
  const wordRef = useRef(null)
  const maskRef = useRef(null)

  useEffect(() => {
    let timer

    const tl = gsap.timeline({
      onComplete: () => {
        timer = setTimeout(() => {
          setIndex(prev => (prev + 1) % words.length)
        }, 140)
      },
    })

    tl.set(maskRef.current, {
      scaleX: 0,
      transformOrigin: 'left center',
    })
      .set(wordRef.current, {
        x: -10,
        opacity: 0,
      })
      .to(maskRef.current, {
        scaleX: 1,
        duration: 0.34,
        ease: 'power2.out',
      })
      .to(
        wordRef.current,
        {
          x: 0,
          opacity: 1,
          duration: 0.22,
          ease: 'power2.out',
        },
        0.12
      )
      .to(maskRef.current, {
        scaleX: 0,
        transformOrigin: 'right center',
        duration: 0.32,
        ease: 'power2.inOut',
        delay: 1.2,
      })

    return () => {
      tl.kill()
      clearTimeout(timer)
    }
  }, [index])

  return (
    <section id="inicio" className="relative flex min-h-screen items-center overflow-hidden">
      <HeroBlob />

      <div className="relative z-2 w-full px-[clamp(2rem,4vw,4rem)] py-24 pl-[clamp(11.5rem,14vw,14.5rem)] max-[900px]:pl-[clamp(4rem,6vw,5.6rem)] max-[640px]:px-4 max-[640px]:pl-[1.4rem]">
        <div className="mt-[2.8vh] w-full max-w-280 max-[640px]:mt-0">
          <span className="theme-animate ml-[0.3rem] block font-display text-[clamp(1.55rem,1vw+1rem,2.1rem)] tracking-[0.17em] text-[color:color-mix(in_srgb,var(--color-fg)_70%,transparent)]">
            {'<HELLO WORLD/>'}
          </span>

          <div className="mt-3 flex items-center gap-[clamp(1.4rem,2.2vw,1.95rem)]">
            <h1 className="theme-animate m-0 font-display text-[clamp(5.9rem,8.7vw,9.4rem)] leading-[0.9] tracking-[-0.04em] max-[900px]:text-[clamp(3.8rem,10vw,6.4rem)]">
              OUTFRAME
            </h1>

            <div className="theme-animate h-px w-[clamp(11rem,17vw,16rem)] translate-y-2.75 bg-(--color-line) max-[640px]:hidden" />
          </div>

          <div className="mt-[-0.1rem] flex items-end gap-3">
            <div className="theme-animate font-display text-[clamp(4rem,5vw,5.9rem)] leading-[0.9] text-[color:color-mix(in_srgb,var(--color-fg)_40%,transparent)] translate-y-[-0.04em]">
              +
            </div>

            <div className="relative flex h-[clamp(5.2rem,6.7vw,7.1rem)] items-center overflow-hidden">
              <div ref={maskRef} className="hero-word-mask" />
              <div
                ref={wordRef}
                className="theme-animate relative z-[2] whitespace-nowrap font-display text-[clamp(4.8rem,6.4vw,7.1rem)] leading-[0.92] tracking-[-0.035em] max-[900px]:text-[clamp(3rem,8vw,5rem)] max-[640px]:whitespace-normal"
              >
                {words[index]}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="theme-animate absolute bottom-[2.2rem] left-1/2 h-[42px] w-[24px] -translate-x-1/2 rounded-full border border-[color:color-mix(in_srgb,var(--color-fg)_28%,transparent)] opacity-80 before:absolute before:left-1/2 before:top-2 before:h-[9px] before:w-[3px] before:-translate-x-1/2 before:rounded-full before:bg-[color:color-mix(in_srgb,var(--color-fg)_44%,transparent)]" />
    </section>
  )
}