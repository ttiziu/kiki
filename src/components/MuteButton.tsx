'use client'

import { RippleButton } from '@/components/ui/ripple-button'
import { BlurFade } from '@/components/ui/blur-fade'
import { HiVolumeUp, HiVolumeOff } from 'react-icons/hi'

interface MuteButtonProps {
  isMuted: boolean
  onToggle: () => void
  className?: string
}

export function MuteButton({ isMuted, onToggle, className = '' }: MuteButtonProps) {
  return (
    <BlurFade delay={0.25} inView className="fixed top-6 right-6 z-50">
      <RippleButton
        onClick={onToggle}
        rippleColor="rgba(255, 255, 255, 0.5)"
        className={`w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border-white/30 text-white hover:bg-white/30 transition-colors flex items-center justify-center p-0 ${className}`}
        aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
      >
        {isMuted ? (
          <HiVolumeOff className="h-7 w-7" />
        ) : (
          <HiVolumeUp className="h-7 w-7" />
        )}
      </RippleButton>
    </BlurFade>
  )
}

