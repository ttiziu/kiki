'use client'

import { BlurFade } from '@/components/ui/blur-fade'
import { Separator } from '@/components/ui/separator'
import { ShineBorder } from '@/components/ui/shine-border'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import Image from 'next/image'
import { FaSpotify } from 'react-icons/fa'
import { useSpotifyPlaylist } from '@/hooks/useSpotifyPlaylist'

interface SpotifyPlaylistProps {
  playlistId?: string
  className?: string
}

export function SpotifyPlaylist({ 
  playlistId = '6gTQzZtWWTwISKbjYi25Yz',
  className = '' 
}: SpotifyPlaylistProps) {
  const { playlistInfo, loading } = useSpotifyPlaylist(playlistId)

  if (loading) {
    return (
      <BlurFade delay={0.25} inView>
        <div className={`mx-auto w-full max-w-xs rounded-2xl bg-black/20 backdrop-blur-md shadow-2xl ${className}`}>
          <div className="flex flex-col p-4">
            {/* Fila superior: Imagen y nombre */}
            <div className="flex flex-col items-center justify-center mb-3">
              <div className="w-24 h-24 rounded-full bg-white/10 animate-pulse mb-2" />
              <div className="h-6 w-24 bg-white/10 rounded animate-pulse" />
            </div>
            {/* Separador */}
            <div className="h-px bg-white/20 my-3" />
            {/* Fila inferior: Icono de Spotify */}
            <div className="flex items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-white/10 animate-pulse" />
            </div>
          </div>
        </div>
      </BlurFade>
    )
  }

  if (!playlistInfo) {
    return null
  }

  return (
    <BlurFade delay={0.25} inView>
      <div className={`mx-auto w-full max-w-xs rounded-2xl bg-black/20 backdrop-blur-md shadow-2xl ${className}`}>
        <div className="flex flex-col p-4">
          {/* Fila superior: Imagen y nombre */}
          <div className="flex flex-col items-center justify-center mb-3">
            {/* Imagen de portada */}
            <div className="mb-2">
              <div className="relative w-24 h-24 rounded-full shadow-xl">
                <div className="absolute inset-0 rounded-full overflow-hidden">
                  {playlistInfo.image ? (
                    <Image
                      src={playlistInfo.image}
                      alt={playlistInfo.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 96px"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-purple-500/50 to-pink-500/50 flex items-center justify-center backdrop-blur-sm">
                      <span className="text-white text-2xl">🎵</span>
                    </div>
                  )}
                </div>
                <ShineBorder
                  borderWidth={2}
                  duration={3}
                  shineColor={['rgba(255,255,255,0.8)', 'rgba(255,255,255,0.4)', 'rgba(255,255,255,0.8)']}
                />
              </div>
            </div>
            
            {/* Nombre de la playlist */}
            <h2 className="text-2xl font-bold text-white text-center">
              {playlistInfo.name}
            </h2>
          </div>

          {/* Separador */}
          <Separator className="my-3 bg-white/20" />

          {/* Fila inferior: Icono de Spotify */}
          <div className="flex items-center justify-center">
            <TooltipProvider delayDuration={200}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <a
                    href={playlistInfo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-transform hover:scale-110 active:scale-95"
                  >
                    <FaSpotify className="w-10 h-10 text-white/70" />
                  </a>
                </TooltipTrigger>
                <TooltipContent 
                  side="bottom"
                  sideOffset={8}
                  className="font-inter z-[9999]" 
                  style={{ fontFamily: 'var(--font-inter), sans-serif' }}
                >
                  <p>te quiero &lt;3</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>
      </div>
    </BlurFade>
  )
}

