'use client'

import React, { useEffect, useRef, memo } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Satellite,
  BrainCircuit,
  Smartphone,
  User,
  Activity,
  Sprout,
  Leaf,
  Play,
  ArrowRight,
} from 'lucide-react'
import type { Chapter, Feature } from '@/lib/chapters'
import { SceneFx } from '@/components/scene-fx'
import { useTheme } from '@/components/theme-context'
import { cn } from '@/lib/utils'
import { SECTION_ART_DIRECTION } from '@/lib/motion'

gsap.registerPlugin(ScrollTrigger)

const FEATURE_ICON: Record<Feature['icon'], React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  satellite: Satellite,
  brain: BrainCircuit,
  phone: Smartphone,
  user: User,
  chart: Activity,
  sprout: Sprout,
  home: Leaf,
  analiz: Satellite,
  vizyon: Leaf,
  basvuru: User,
  takip: Activity,
  egitim: Leaf,
  uretim: Sprout,
  hasat: Leaf,
  pazara: Leaf,
}

interface ChapterStageProps {
  chapter: Chapter
  activeIndex: number
  onActive: (index: number) => void
}

function ChapterStageComponent({
  chapter,
  activeIndex,
  onActive,
}: ChapterStageProps) {
  const rootRef = useRef<HTMLElement>(null)
  const imageLayerRef = useRef<HTMLDivElement>(null)
  const { theme } = useTheme()

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      const far = root.querySelector('.layer-far')
      const content = root.querySelectorAll('.reveal')

      gsap.set(content, { opacity: 1, y: 0 })

      if (!reduce) {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          })
          .fromTo(
            far,
            { yPercent: -3, scale: 1.00 },
            { yPercent: 3, scale: 1.02, ease: 'power1.out' },
            0,
          )
      }

      ScrollTrigger.create({
        trigger: root,
        start: 'top 50%',
        end: 'bottom 50%',
        onToggle: (self) => {
          if (self.isActive) onActive(chapter.index)
        },
      })
    }, root)

    return () => ctx.revert()
  }, [chapter.index, onActive])

  const isLight = theme === 'light'
  const isActive = chapter.index === activeIndex
  const isHero = chapter.index === 1

  // Asset selection for Light and Dark modes
  let imageSrc = chapter.image
  if (isLight) {
    const lightMap: Record<string, string> = {
      baslangic: '/chapters/baslangic-light.png',
      analiz: '/chapters/analiz-light.png',
      vizyon: '/chapters/vizyon-light.png',
      'dijital-takip': '/chapters/dijital-takip-light.png',
      egitim: '/chapters/egitim-light.png',
      uretim: '/chapters/uretim-light.png',
      hasat: '/chapters/hasat-light.png',
      pazara: '/chapters/pazara-light.png',
    }
    if (lightMap[chapter.id]) imageSrc = lightMap[chapter.id]
  }

  const artDir = SECTION_ART_DIRECTION[chapter.id] || { className: 'object-right' }

  return (
    <section
      ref={rootRef}
      id={chapter.id}
      data-chapter={chapter.index}
      style={{
        opacity: isActive ? 1 : 0,
        visibility: isActive ? 'visible' : 'hidden',
        pointerEvents: isActive ? 'auto' : 'none',
        transform: isActive ? 'translateY(0px) scale(1)' : 'translateY(24px) scale(0.985)',
        transition: 'opacity 800ms cubic-bezier(0.22, 1, 0.36, 1), transform 800ms cubic-bezier(0.22, 1, 0.36, 1), visibility 800ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={cn(
        'relative h-screen w-full overflow-hidden gpu-accelerated',
        isLight ? 'bg-[#FAF8F3]' : 'bg-[#060807]',
      )}
      aria-label={chapter.navLabel}
    >
      <div className="relative h-full w-full overflow-hidden">
        {/* Background Visual Layer: Cleaned 100% Ghost-Free Pristine Image */}
        {isLight ? (
          <div
            ref={imageLayerRef}
            className="layer-far absolute inset-0 will-change-transform transition-opacity duration-300"
            style={{
              maskImage:
                'linear-gradient(to right, transparent 0%, transparent 15%, black 40%, black 100%)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, transparent 15%, black 40%, black 100%)',
            }}
          >
            <Image
              src={imageSrc || '/placeholder.svg'}
              alt=""
              aria-hidden="true"
              fill
              unoptimized
              priority={isHero}
              loading={isHero ? undefined : 'lazy'}
              quality={100}
              sizes="100vw"
              className={cn(
                'object-cover opacity-100 transition-all duration-300 select-none gpu-accelerated',
                artDir.className,
              )}
              draggable={false}
            />
          </div>
        ) : (
          /* DARK MODE: Cleaned 100% Ghost-Free Pristine Image (100% UNTOUCHED PHOTO) */
          <div
            ref={imageLayerRef}
            className="layer-far absolute inset-0 will-change-transform transition-opacity duration-300"
            style={{
              maskImage:
                'linear-gradient(to right, transparent 0%, transparent 15%, black 40%, black 100%)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, transparent 15%, black 40%, black 100%)',
            }}
          >
            <Image
              src={chapter.image || '/placeholder.svg'}
              alt=""
              aria-hidden="true"
              fill
              unoptimized
              priority={isHero}
              loading={isHero ? undefined : 'lazy'}
              quality={100}
              sizes="100vw"
              className={cn(
                'object-cover opacity-95 contrast-105 select-none gpu-accelerated',
                artDir.className,
              )}
              draggable={false}
            />
          </div>
        )}

        {/* Multi-stop Soft Ambient Gradient Overlay: Hides 0%-42% left background text completely */}
        <div
          className={cn(
            'pointer-events-none absolute inset-0 z-10 transition-colors duration-300',
            isLight
              ? 'bg-[linear-gradient(90deg,#FAF8F3_0%,#FAF8F3_32%,rgba(250,248,243,0.92)_40%,rgba(250,248,243,0.45)_48%,rgba(250,248,243,0.10)_54%,transparent_58%)]'
              : 'bg-[linear-gradient(90deg,#060807_0%,#060807_32%,rgba(6,8,7,0.92)_40%,rgba(6,8,7,0.45)_48%,rgba(6,8,7,0.10)_54%,transparent_58%)]',
          )}
        />

        {/* Scene FX */}
        <SceneFx scene={chapter.scene} />

        {/* Main Content Area */}
        <div className="relative z-30 flex h-full items-center pl-20 sm:pl-48 md:pl-56 lg:pl-64 pr-8">
          <div className="w-full max-w-[580px]">
            {/* Eyebrow / Subtitle */}
            <div className="reveal mb-3.5 flex items-center gap-3 opacity-100">
              <span
                className={cn(
                  'text-[12px] font-sans font-bold uppercase tracking-[0.28em] transition-colors duration-300',
                  isLight ? 'text-[#B8842F]' : 'text-[#D6AE5E] drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]',
                )}
              >
                {chapter.eyebrow}
              </span>
            </div>

            {/* Headline */}
            <h2
              className={cn(
                'reveal text-balance text-3xl sm:text-4xl lg:text-[3.5rem] font-sans font-normal leading-[1.12] tracking-[-0.02em] opacity-100 transition-colors duration-300',
                isLight ? 'text-[#1E1E1E]' : 'text-[#F5F3EC]',
                chapter.serif && 'font-serif font-semibold italic',
              )}
            >
              {chapter.title.map((line, li) => (
                <span key={li} className="block">
                  {line.map((seg, si) => (
                    <span
                      key={si}
                      className={cn(
                        seg.accent &&
                          (isLight ? 'text-[#B8842F] font-semibold' : 'text-[#D6AE5E] font-semibold'),
                      )}
                    >
                      {seg.text}
                    </span>
                  ))}
                </span>
              ))}
            </h2>

            {/* Small accent bar line below headline */}
            <div
              className={cn(
                'reveal mt-4 h-0.5 w-10 rounded-full transition-colors duration-300',
                isLight ? 'bg-[#B8842F]' : 'bg-[#D6AE5E]',
              )}
            />

            {/* Description Paragraph */}
            {chapter.description && (
              <p
                className={cn(
                  'reveal mt-5 max-w-[520px] text-[15px] font-normal leading-[1.6] transition-colors duration-300',
                  isLight ? 'text-[#5A5A5A]' : 'text-[#A8A8A8]',
                )}
              >
                {chapter.description}
              </p>
            )}

            {/* Horizontal Bullets List if present */}
            {chapter.bullets && (
              <div className="reveal mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 opacity-100 text-[13px] font-medium">
                {chapter.bullets.map((b, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className={cn('font-bold', isLight ? 'text-[#B8842F]' : 'text-[#D6AE5E]')}>•</span>
                    <span className={isLight ? 'text-[#1E1E1E]' : 'text-slate-200'}>{b}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Features if present */}
            {chapter.features && (
              <div className="reveal mt-8 flex flex-wrap gap-x-8 gap-y-6 opacity-100">
                {chapter.features.map((f, i) => {
                  const Icon = FEATURE_ICON[f.icon]
                  return (
                    <div key={i} className="flex max-w-[16rem] items-start gap-3 group">
                      <span
                        className={cn(
                          'grid h-11 w-11 shrink-0 place-items-center rounded-full border shadow-sm transition-all duration-300 group-hover:scale-105',
                          isLight
                            ? 'border-[rgba(184,132,47,0.3)] text-[#B8842F] bg-white group-hover:border-[#B8842F]'
                            : 'border-[#D6AE5E]/40 text-[#D6AE5E] bg-black/80 group-hover:border-[#D6AE5E]',
                        )}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <div className="pt-0.5">
                        <p
                          className={cn(
                            'text-[14px] font-semibold leading-snug transition-colors duration-300',
                            isLight ? 'text-[#1E1E1E]' : 'text-white',
                          )}
                        >
                          {f.title}
                        </p>
                        {f.desc && (
                          <p
                            className={cn(
                              'mt-1 text-[12px] leading-relaxed transition-colors duration-300',
                              isLight ? 'text-[#5A5A5A]' : 'text-slate-300',
                            )}
                          >
                            {f.desc}
                          </p>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {/* CTA Play / Action Button */}
            {chapter.cta && (
              <div className="reveal mt-9 opacity-100">
                {chapter.scene === 'apply' ? (
                  <button
                    type="button"
                    className={cn(
                      'group inline-flex items-center gap-3 rounded-full border px-7 py-3.5 text-xs font-bold tracking-[0.18em] transition-button-180 hover:scale-[1.02] active:scale-[0.99] shadow-md',
                      isLight
                        ? 'border-[#B8842F] bg-[#B8842F] text-white hover:bg-[#9E6F22]'
                        : 'border-[#D6AE5E]/60 bg-black/80 text-[#D6AE5E] hover:bg-[#D6AE5E] hover:text-black',
                    )}
                  >
                    {chapter.cta.label.toUpperCase()}
                    <span className="grid h-5 w-5 place-items-center rounded-full border border-current transition-transform duration-180 group-hover:translate-x-0.5">
                      <ArrowRight className="h-3 w-3" strokeWidth={2} />
                    </span>
                  </button>
                ) : (
                  <button type="button" className="group inline-flex items-center gap-4 cursor-pointer">
                    <span
                      className={cn(
                        'grid h-14 w-14 place-items-center rounded-full border backdrop-blur-md transition-button-180 group-hover:scale-[1.05] active:scale-[0.98] shadow-md',
                        isLight
                          ? 'border-[rgba(184,132,47,0.35)] bg-[#FAF8F3] text-[#B8842F] group-hover:bg-[#B8842F] group-hover:text-white'
                          : 'border-[#D6AE5E]/60 bg-black/80 text-[#D6AE5E] group-hover:border-[#D6AE5E] group-hover:shadow-[0_0_25px_rgba(214,174,94,0.4)]',
                      )}
                    >
                      <Play className="ml-0.5 h-5 w-5 fill-current transition-transform duration-180 group-hover:translate-x-0.5" strokeWidth={0} />
                    </span>
                    <span className="text-left">
                      <span
                        className={cn(
                          'block text-[12px] font-sans font-bold tracking-[0.2em] uppercase transition-colors duration-300',
                          isLight ? 'text-[#1E1E1E]' : 'text-[#F5F3EC]',
                        )}
                      >
                        {chapter.cta.label.toUpperCase()}
                      </span>
                      {chapter.cta.sub && (
                        <span
                          className={cn(
                            'mt-1 block text-[10px] font-mono tracking-widest uppercase font-semibold transition-colors duration-300',
                            isLight ? 'text-[#B8842F]' : 'text-[#A8A8A8]',
                          )}
                        >
                          {chapter.cta.sub.toUpperCase()}
                        </span>
                      )}
                    </span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export const ChapterStage = memo(ChapterStageComponent)
