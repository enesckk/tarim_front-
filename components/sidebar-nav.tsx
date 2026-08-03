'use client'

import React, { memo } from 'react'
import {
  Sprout,
  Activity,
  Eye,
  Smartphone,
  GraduationCap,
  Tractor,
  Handshake,
  ShoppingCart,
} from 'lucide-react'
import { useTheme } from '@/components/theme-context'
import { cn } from '@/lib/utils'

export const TIMELINE_ITEMS = [
  { id: 'baslangic', index: 1, number: '01', label: 'BAŞLANGIÇ', icon: Sprout },
  { id: 'analiz', index: 2, number: '02', label: 'ANALİZ', icon: Activity },
  { id: 'vizyon', index: 3, number: '03', label: 'VİZYON', icon: Eye },
  { id: 'dijital-takip', index: 4, number: '04', label: 'DİJİTAL TAKİP', icon: Smartphone },
  { id: 'egitim', index: 5, number: '05', label: 'EĞİTİM', icon: GraduationCap },
  { id: 'uretim', index: 6, number: '06', label: 'ÜRETİM', icon: Tractor },
  { id: 'hasat', index: 7, number: '07', label: 'GARANTİLİ ALIM', icon: Handshake },
  { id: 'pazara', index: 8, number: '08', label: 'PAZARA', icon: ShoppingCart },
]

interface SidebarNavProps {
  activeIndex: number
  onNavigate: (id: string) => void
  progress: number
}

function SidebarNavComponent({
  activeIndex,
  onNavigate,
}: SidebarNavProps) {
  const { theme } = useTheme()
  const isLight = theme === 'light'

  return (
    <aside className="fixed left-6 lg:left-10 top-0 bottom-0 z-50 flex flex-col justify-between py-12 pointer-events-none gpu-accelerated">
      {/* Vertical Stepper Timeline with Sleek Chapter Icons */}
      <div className="pointer-events-auto my-auto relative flex flex-col gap-5 pl-2">
        {/* Background vertical rail */}
        <div
          className={cn(
            'absolute left-[23px] top-3 bottom-3 w-[1px] -z-10 transition-colors duration-300',
            isLight ? 'bg-[#B8842F]/20' : 'bg-white/15',
          )}
        />

        {TIMELINE_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = activeIndex === item.index

          return (
            <div
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="flex items-center gap-3.5 cursor-pointer group"
            >
              {/* Icon Container Node (300ms smooth transition, soft gold glow) */}
              <div className="relative flex items-center justify-center w-10 h-10 shrink-0">
                {isActive ? (
                  <div
                    className={cn(
                      'w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 scale-105 shadow-md',
                      isLight
                        ? 'border-[#B8842F] bg-white text-[#B8842F] shadow-[0_2px_14px_rgba(184,132,47,0.28)]'
                        : 'border-[#D6AE5E] bg-black/80 text-[#D6AE5E] shadow-[0_0_18px_rgba(214,174,94,0.35)]',
                    )}
                  >
                    <Icon className="w-4.5 h-4.5" strokeWidth={1.8} />
                  </div>
                ) : (
                  <div
                    className={cn(
                      'w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300',
                      isLight
                        ? 'text-[#4F4F4F] group-hover:text-[#B8842F]'
                        : 'text-slate-400 group-hover:text-[#D6AE5E]',
                    )}
                  >
                    <Icon className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                )}
              </div>

              {/* Step Number and Label */}
              <div className="flex items-center gap-2 text-left overflow-hidden">
                <span
                  className={cn(
                    'text-[9px] font-mono tracking-widest leading-none font-bold transition-colors duration-300',
                    isActive
                      ? isLight
                        ? 'text-[#B8842F]'
                        : 'text-[#D6AE5E]'
                      : isLight
                      ? 'text-[#4F4F4F] group-hover:text-[#1E1E1E]'
                      : 'text-slate-500 group-hover:text-slate-300',
                  )}
                >
                  {item.number}
                </span>

                {isActive && (
                  <span
                    className={cn(
                      'text-[9.5px] font-sans font-bold tracking-[0.2em] leading-tight uppercase transition-colors duration-300 whitespace-nowrap',
                      isLight ? 'text-[#B8842F]' : 'text-[#D6AE5E]',
                    )}
                  >
                    {item.label}
                  </span>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Mouse Scroll Indicator at Bottom */}
      <div className="pointer-events-auto flex flex-col items-start gap-2 pt-2 pl-2">
        <div
          className={cn(
            'w-6 h-10 rounded-full border flex items-center justify-center p-1 backdrop-blur-[12px] transition-colors duration-300',
            isLight
              ? 'border-[rgba(184,132,47,0.2)] bg-white shadow-sm'
              : 'border-white/25 bg-black/40',
          )}
        >
          <div
            className={cn(
              'w-1.5 h-1.5 rounded-full animate-scroll-dot transition-colors duration-300',
              isLight ? 'bg-[#B8842F]' : 'bg-[#D6AE5E] shadow-[0_0_8px_#D6AE5E]',
            )}
          />
        </div>
      </div>
    </aside>
  )
}

export const SidebarNav = memo(SidebarNavComponent)
