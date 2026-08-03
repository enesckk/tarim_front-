'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ArrowRight, Sun, Moon } from 'lucide-react'
import { useTheme } from '@/components/theme-context'
import { cn } from '@/lib/utils'

export function ProducerCta({ onTabClick }: { onTabClick?: (id: string) => void }) {
  const [scrolled, setScrolled] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const tractorRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const dustRef = useRef<HTMLDivElement>(null)
  const { theme, toggleTheme } = useTheme()
  const isLight = theme === 'light'

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Tractor Drives Across & Reveals Text (Text stays PERMANENTLY visible!)
  useEffect(() => {
    const container = containerRef.current
    const tractor = tractorRef.current
    const textContainer = textRef.current
    const track = trackRef.current
    const dust = dustRef.current
    if (!container || !tractor || !textContainer || !track) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduce) {
      gsap.set(textContainer, { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 })
      gsap.set(track, { width: '100%', opacity: 0.8 })
      gsap.set(tractor, { display: 'none' })
      return
    }

    const wheels = tractor.querySelectorAll('.wheel')
    const particles = dust?.querySelectorAll('.dust-particle')

    // Continuous Wheel Rotation
    const wheelAnimation = gsap.to(wheels, {
      rotate: 1440,
      duration: 3.5,
      repeat: -1,
      ease: 'none',
      transformOrigin: '50% 50%',
    })

    // Reset function for tractor drive loops
    const resetTractor = () => {
      gsap.set(tractor, { left: '0%', xPercent: -100, opacity: 1 })
    }

    resetTractor()

    // Master Drive & Reveal Timeline
    const masterTl = gsap.timeline({
      repeat: -1,
      repeatDelay: 2.5,
      onRepeat: resetTractor,
      defaults: { ease: 'none' },
    })

    // Dust particles animation
    if (particles) {
      masterTl.to(
        particles,
        {
          opacity: 0.9,
          y: -6,
          x: -12,
          stagger: { each: 0.15, repeat: -1, yoyo: true },
          duration: 0.35,
        },
        0,
      )
    }

    // 1. Tractor Drives from 0% to 100% width across header
    masterTl.fromTo(
      tractor,
      { left: '0%', xPercent: -100, opacity: 1 },
      { left: '100%', xPercent: 20, opacity: 1, duration: 3.6 },
      0,
    )

    // 2. Text Clip-Path reveals strictly behind tractor (Reveals once & STAYS FULLY VISIBLE!)
    masterTl.fromTo(
      textContainer,
      { clipPath: 'inset(0% 100% 0% 0%)', opacity: 1 },
      { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 3.4 },
      0.1,
    )

    // 3. Soil Track expanding
    masterTl.fromTo(
      track,
      { width: '0%', opacity: 0.8 },
      { width: '100%', opacity: 0.8, duration: 3.4 },
      0.1,
    )

    // 4. Smooth fade out of tractor ONLY (Text and Track STAY 100% VISIBLE!)
    masterTl.to(
      tractor,
      {
        opacity: 0,
        duration: 0.5,
        ease: 'power1.out',
      },
      3.6,
    )

    return () => {
      wheelAnimation.kill()
      masterTl.kill()
    }
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-3.5 flex items-center justify-between pointer-events-none transition-all duration-300 bg-transparent gpu-accelerated',
        scrolled &&
          (isLight
            ? 'bg-[#FAF8F3]/90 backdrop-blur-[12px] border-b border-[rgba(184,132,47,0.12)] shadow-sm'
            : 'bg-black/50 backdrop-blur-[12px] border-b border-white/10'),
      )}
    >
      {/* Left Spacer */}
      <div className="w-12 md:w-20" />

      {/* Center Horizontal Tractor Drive & Text Reveal Container (Reduced by ~20% width to max-w-xl) */}
      <div
        ref={containerRef}
        className="pointer-events-auto relative flex items-center h-14 w-full max-w-xl mx-auto overflow-hidden px-2"
      >
        {/* Layer 1: Soil Trail Line */}
        <div
          ref={trackRef}
          className={cn(
            'absolute bottom-1 left-0 h-[2px] border-b-2 border-dashed transition-opacity duration-300',
            isLight ? 'border-[#B8842F]' : 'border-[#D6AE5E]',
          )}
        />

        {/* Layer 2: Permanently Visible Revealed Corporate Text */}
        <div
          ref={textRef}
          className="relative z-10 flex items-center gap-3.5 select-none w-full whitespace-nowrap"
          style={{ clipPath: 'inset(0% 100% 0% 0%)' }}
        >
          {/* ŞEHİTKAMİL (Vibrant Soft Gold Text) */}
          <span
            className={cn(
              'text-[15px] sm:text-[17px] md:text-[19px] font-sans font-extrabold tracking-[0.25em] uppercase leading-none transition-colors duration-300',
              isLight ? 'text-[#B8842F]' : 'text-[#D6AE5E] drop-shadow-[0_0_14px_rgba(214,174,94,0.6)]',
            )}
          >
            ŞEHİTKAMİL
          </span>

          <span className={cn('font-extrabold text-base opacity-90 transition-colors duration-300', isLight ? 'text-[#B8842F]' : 'text-[#D6AE5E]')}>•</span>

          {/* STRATEJİ MERKEZİ (Crisp Off-White / Charcoal Text) */}
          <span
            className={cn(
              'text-[12.5px] sm:text-[14px] md:text-[15.5px] font-sans font-bold tracking-[0.28em] uppercase leading-none transition-colors duration-300',
              isLight ? 'text-[#1E1E1E]' : 'text-[#F5F3EC]',
            )}
          >
            STRATEJİ MERKEZİ
          </span>
        </div>

        {/* Layer 3: Dust Particles Layer */}
        <div ref={dustRef} className="pointer-events-none absolute bottom-2 left-0 z-20 flex gap-2">
          <div className={cn('dust-particle w-2 h-2 rounded-full blur-[0.5px] opacity-0', isLight ? 'bg-[#B8842F]/50' : 'bg-[#D6AE5E]/50')} />
          <div className={cn('dust-particle w-2.5 h-2.5 rounded-full blur-[1px] opacity-0', isLight ? 'bg-[#B8842F]/40' : 'bg-[#D6AE5E]/40')} />
          <div className={cn('dust-particle w-1.5 h-1.5 rounded-full blur-[0.5px] opacity-0', isLight ? 'bg-[#B8842F]/60' : 'bg-[#D6AE5E]/60')} />
        </div>

        {/* Layer 4: Vector SVG Tractor */}
        <div
          ref={tractorRef}
          className="pointer-events-none absolute bottom-1 left-0 z-30 flex items-center justify-center will-change-transform scale-100 md:scale-110 drop-shadow-[0_0_16px_rgba(214,174,94,0.7)]"
        >
          <svg viewBox="0 0 84 50" className={cn('w-16 h-10 transition-colors duration-300', isLight ? 'text-[#B8842F]' : 'text-[#D6AE5E]')}>
            {/* Bright Headlight Beam Glow */}
            <path
              d="M70 24L84 18V30L70 24Z"
              fill="url(#headlight-glow)"
              fillOpacity="0.85"
            />
            <defs>
              <linearGradient id="headlight-glow" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFF" stopOpacity="0.9" />
                <stop offset="100%" stopColor={isLight ? '#B8842F' : '#D6AE5E'} stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Tractor Cabin Frame */}
            <path
              d="M14 28H44V16L34 8H20L14 16V28Z"
              fill={isLight ? '#FFFFFF' : '#121712'}
              stroke={isLight ? '#B8842F' : '#D6AE5E'}
              strokeWidth="2"
            />

            {/* Engine Hood */}
            <path
              d="M44 20H70V28H44V20Z"
              fill={isLight ? '#B8842F' : '#D6AE5E'}
              stroke="#FFF"
              strokeWidth="1.5"
            />

            {/* Exhaust Chimney Pipe */}
            <path d="M60 20V8H64V20" stroke="#FFF" strokeWidth="2" fill={isLight ? '#B8842F' : '#D6AE5E'} />

            {/* Cabin Tinted Window */}
            <path d="M20 16H34V10H20V16Z" fill={isLight ? '#B8842F' : '#D6AE5E'} fillOpacity="0.4" stroke={isLight ? '#B8842F' : '#D6AE5E'} strokeWidth="1" />

            {/* Rear Large Wheel */}
            <g className="wheel wheel-rear" style={{ transformOrigin: '26px 35px' }}>
              <circle cx="26" cy="35" r="11" fill={isLight ? '#F4F1EA' : '#0A0D0A'} stroke={isLight ? '#B8842F' : '#D6AE5E'} strokeWidth="2.5" />
              <circle cx="26" cy="35" r="7" fill="none" stroke={isLight ? '#B8842F' : '#D6AE5E'} strokeWidth="1.5" />
              <line x1="26" y1="24" x2="26" y2="46" stroke={isLight ? '#B8842F' : '#D6AE5E'} strokeWidth="2" />
              <line x1="15" y1="35" x2="37" y2="35" stroke={isLight ? '#B8842F' : '#D6AE5E'} strokeWidth="2" />
              <circle cx="26" cy="35" r="3.5" fill="#FFF" />
            </g>

            {/* Front Small Wheel */}
            <g className="wheel wheel-front" style={{ transformOrigin: '63px 37px' }}>
              <circle cx="63" cy="37" r="7" fill={isLight ? '#F4F1EA' : '#0A0D0A'} stroke={isLight ? '#B8842F' : '#D6AE5E'} strokeWidth="2.5" />
              <line x1="63" y1="30" x2="63" y2="44" stroke={isLight ? '#B8842F' : '#D6AE5E'} strokeWidth="1.8" />
              <line x1="56" y1="37" x2="70" y2="37" stroke={isLight ? '#B8842F' : '#D6AE5E'} strokeWidth="1.8" />
              <circle cx="63" cy="37" r="2.5" fill="#FFF" />
            </g>
          </svg>
        </div>
      </div>

      {/* Right Controls: Theme Switcher & Producer Application CTA Button */}
      <div className="pointer-events-auto flex items-center gap-3.5">
        {/* Theme Switcher Button (180ms hover duration, scale 1.02, no bounce) */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Karanlık/Açık Tema Değiştir"
          className={cn(
            'flex items-center gap-2 px-3.5 py-1.5 rounded-full border backdrop-blur-[12px] transition-button-180 hover:scale-[1.02] active:scale-[0.99] shadow-sm text-xs font-medium',
            isLight
              ? 'border-[rgba(184,132,47,0.2)] bg-white text-[#1E1E1E] hover:border-[#B8842F]'
              : 'border-white/20 bg-black/60 text-white hover:border-[#D6AE5E]',
          )}
        >
          {isLight ? (
            <>
              <Moon className="w-3.5 h-3.5 text-[#B8842F]" />
              <span className="text-[10px] font-mono tracking-wider font-semibold">KOYU</span>
            </>
          ) : (
            <>
              <Sun className="w-3.5 h-3.5 text-[#D6AE5E]" />
              <span className="text-[10px] font-mono tracking-wider font-semibold">AÇIK</span>
            </>
          )}
        </button>

        {/* Producer Application Button (180ms hover duration, scale 1.02, no bounce) */}
        <button
          type="button"
          onClick={() => {
            const el = document.getElementById('basvuru')
            if (el) el.scrollIntoView({ behavior: 'smooth' })
          }}
          className={cn(
            'group inline-flex items-center gap-2.5 rounded-full border px-5 py-2 text-[11px] font-sans font-medium tracking-[0.18em] backdrop-blur-[12px] transition-button-180 hover:scale-[1.02] active:scale-[0.99] shadow-sm',
            isLight
              ? 'border-[#B8842F] bg-white text-[#B8842F] hover:bg-[#B8842F] hover:text-white'
              : 'border-[#D6AE5E]/40 bg-black/50 text-[#F5F3EC] hover:border-[#D6AE5E] hover:bg-[#D6AE5E] hover:text-black',
          )}
        >
          <span>ÜRETİCİ BAŞVURUSU YAP</span>
          <ArrowRight
            className={cn(
              'h-3.5 w-3.5 transition-transform duration-180 group-hover:translate-x-1',
              isLight ? 'text-[#B8842F] group-hover:text-white' : 'text-[#D6AE5E] group-hover:text-black',
            )}
            strokeWidth={1.8}
          />
        </button>
      </div>
    </header>
  )
}
