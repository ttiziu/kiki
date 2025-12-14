'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

interface IntroScreenProps {
  onStart: () => void
}

export function IntroScreen({ onStart }: IntroScreenProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  const handleClick = () => {
    if (!containerRef.current || !contentRef.current) return

    // Animación GSAP: desplazar hacia arriba
    gsap.to(containerRef.current, {
      y: '-100%',
      duration: 1.2,
      ease: 'power3.inOut',
      onComplete: () => {
        onStart()
      },
    })

    // Opcional: fade out del contenido
    gsap.to(contentRef.current, {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out',
    })
  }

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={handleClick}
    >
      <div
        ref={contentRef}
        className="flex flex-col items-center justify-center space-y-6 cursor-pointer"
      >
        <div className="text-center" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
          <h1 className="text-5xl font-bold text-white mb-4 animate-pulse">
            Haz clic para comenzar
          </h1>
          <p className="text-xl text-white/80">
            Toca cualquier parte de la pantalla
          </p>
        </div>
        <div className="mt-8">
          <div className="w-16 h-16 border-4 border-white/50 border-t-white rounded-full animate-spin" />
        </div>
      </div>
    </div>
  )
}

