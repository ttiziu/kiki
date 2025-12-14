import { useState, useRef, useEffect } from 'react'

export function useVideoControl() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isMuted, setIsMuted] = useState(true) // Iniciar silenciado para evitar errores de autoplay
  const [hasInteracted, setHasInteracted] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (video) {
      // Bajar el volumen a 70%
      video.volume = 0.7
      // Iniciar silenciado y en pausa
      video.muted = true
      // NO reproducir automáticamente - esperar interacción del usuario
    }
  }, [])

  // Función para iniciar el video y activar el sonido después de la interacción del usuario
  const startVideo = () => {
    const video = videoRef.current
    if (video && !hasInteracted) {
      // Primero iniciar el video (silenciado)
      video.play().catch((error) => {
        console.error('Error al reproducir el video:', error)
      })
      
      // Luego activar el sonido
      setTimeout(() => {
        video.muted = false
        video.play().catch((error) => {
          console.warn('No se pudo activar el sonido:', error)
          video.muted = true
        })
        setIsMuted(false)
      }, 100)
      
      setHasInteracted(true)
    }
  }

  const toggleMute = () => {
    const video = videoRef.current
    if (video) {
      // Si está silenciado, intentar activar sonido
      if (video.muted) {
        video.muted = false
        // Intentar reproducir con sonido (requiere interacción del usuario)
        video.play().catch((error) => {
          // Si falla, mantener silenciado
          console.warn('No se pudo activar el sonido:', error)
          video.muted = true
        })
      } else {
        // Silenciar
        video.muted = true
      }
      setIsMuted(video.muted)
    }
  }

  return { videoRef, isMuted, toggleMute, startVideo }
}

