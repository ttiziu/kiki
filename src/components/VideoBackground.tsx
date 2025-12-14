'use client'

import { forwardRef } from 'react'

interface VideoBackgroundProps {
  videoSrc?: string
  className?: string
}

export const VideoBackground = forwardRef<HTMLVideoElement, VideoBackgroundProps>(
  ({ videoSrc = '/videos/background.mp4', className = '' }, ref) => {
    return (
      <div className={`fixed inset-0 z-0 ${className}`}>
        <video
          ref={ref}
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
        >
          <source src={videoSrc} type="video/mp4" />
          Tu navegador no soporta videos HTML5.
        </video>
        <div className="absolute inset-0 bg-black/30" />
      </div>
    )
  }
)

VideoBackground.displayName = 'VideoBackground'

