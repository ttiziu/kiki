'use client'

import { useState } from 'react'
import { VideoBackground } from '@/components/VideoBackground'
import { SpotifyPlaylist } from '@/components/SpotifyPlaylist'
import { MuteButton } from '@/components/MuteButton'
import { IntroScreen } from '@/components/IntroScreen'
import { VolumeSlider } from '@/components/VolumeSlider'
import { useVideoControl } from '@/hooks/useVideoControl'

export default function Home() {
  const { videoRef, isMuted, toggleMute, startVideo } = useVideoControl()
  const [showIntro, setShowIntro] = useState(true)

  const handleStart = () => {
    setShowIntro(false)
    // Iniciar el video y activar el sonido después de la interacción
    setTimeout(() => {
      startVideo()
    }, 100)
  }

  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      <VideoBackground videoSrc="/videos/2meses.mp4" ref={videoRef} />
      {showIntro && <IntroScreen onStart={handleStart} />}
      {!showIntro && (
        <>
          <MuteButton isMuted={isMuted} onToggle={toggleMute} />
          <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-8">
            <div className="w-full max-w-3xl">
              <SpotifyPlaylist />
            </div>
          </div>
          <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-20">
            <VolumeSlider videoRef={videoRef} />
          </div>
        </>
      )}
    </main>
  )
}

