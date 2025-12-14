// Tipos globales para el proyecto

export interface Track {
  id: string
  name: string
  artist: string
  album: string
  image: string
  duration: number
  previewUrl?: string
}

export interface Playlist {
  id: string
  name: string
  description?: string
  image: string
  tracks: Track[]
}

