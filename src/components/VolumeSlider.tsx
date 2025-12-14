'use client'

import { useEffect, useState, useRef } from 'react'
import ElasticSlider from '@/components/ElasticSlider'
import { BlurFade } from '@/components/ui/blur-fade'
import { HiVolumeOff, HiVolumeUp } from 'react-icons/hi'

interface VolumeSliderProps {
  videoRef: React.RefObject<HTMLVideoElement>
  className?: string
}

export function VolumeSlider({ videoRef, className = '' }: VolumeSliderProps) {
  const [volume, setVolume] = useState(70) // Volumen inicial 70%
  const isUpdatingRef = useRef(false)

  useEffect(() => {
    const video = videoRef.current
    if (video && !isUpdatingRef.current) {
      // Sincronizar el volumen inicial
      const currentVolume = Math.round(video.volume * 100)
      setVolume(currentVolume)
    }
  }, [videoRef])

  const handleVolumeChange = (newVolume: number) => {
    isUpdatingRef.current = true
    const video = videoRef.current
    if (video) {
      // Convertir de 0-100 a 0-1
      const volumeValue = newVolume / 100
      
      // Asegurarse de que el video esté reproduciéndose
      if (video.paused) {
        video.play().catch(() => {})
      }
      
      // Si el volumen es mayor a 0, desmutear primero
      if (newVolume > 0) {
        video.muted = false
      }
      
      // Aplicar el volumen
      video.volume = volumeValue
      setVolume(newVolume)
      
      // Si el volumen es 0, mutear
      if (newVolume === 0) {
        video.muted = true
      }
    }
    setTimeout(() => {
      isUpdatingRef.current = false
    }, 100)
  }

  return (
    <BlurFade delay={0.5} inView>
      <div className={`flex items-center justify-center ${className}`}>
        <ElasticSlider
          defaultValue={volume}
          startingValue={0}
          maxValue={100}
          isStepped
          stepSize={1}
          leftIcon={<HiVolumeOff className="w-5 h-5 text-white/70" />}
          rightIcon={<HiVolumeUp className="w-5 h-5 text-white/70" />}
          className="w-64"
          onChange={handleVolumeChange}
        />
      </div>
    </BlurFade>
  )
}

