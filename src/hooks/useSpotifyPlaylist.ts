import { useState, useEffect } from 'react'

interface SpotifyPlaylistInfo {
  name: string
  image: string
  owner: string
  url: string
}

export function useSpotifyPlaylist(playlistId: string) {
  const [playlistInfo, setPlaylistInfo] = useState<SpotifyPlaylistInfo | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Usar nuestra API route para evitar problemas de CORS
    const fetchPlaylistInfo = async () => {
      try {
        const response = await fetch(`/api/spotify/playlist?id=${playlistId}`)
        
        if (!response.ok) {
          throw new Error('Failed to fetch playlist info')
        }
        
        const data = await response.json()
        
        setPlaylistInfo({
          name: data.name || 'Playlist',
          image: data.image || '',
          owner: data.owner || '',
          url: data.url || `https://open.spotify.com/playlist/${playlistId}`,
        })
      } catch (error) {
        console.error('Error fetching playlist info:', error)
        // Valores por defecto
        setPlaylistInfo({
          name: 'mirry',
          image: '',
          owner: 'tiziumeme',
          url: `https://open.spotify.com/playlist/${playlistId}`,
        })
      } finally {
        setLoading(false)
      }
    }

    if (playlistId) {
      fetchPlaylistInfo()
    }
  }, [playlistId])

  return { playlistInfo, loading }
}

