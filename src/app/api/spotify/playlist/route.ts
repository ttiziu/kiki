import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const playlistId = searchParams.get('id')

  if (!playlistId) {
    return NextResponse.json({ error: 'Playlist ID is required' }, { status: 400 })
  }

  try {
    // Usar oEmbed de Spotify para obtener información
    const oembedUrl = `https://open.spotify.com/oembed?url=https://open.spotify.com/playlist/${playlistId}`
    const response = await fetch(oembedUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
    })

    if (!response.ok) {
      throw new Error('Failed to fetch playlist info')
    }

    const data = await response.json()

    return NextResponse.json({
      name: data.title || 'Playlist',
      image: data.thumbnail_url || '',
      owner: data.author || '',
      url: data.provider_url || `https://open.spotify.com/playlist/${playlistId}`,
    })
  } catch (error) {
    console.error('Error fetching playlist:', error)
    // Valores por defecto
    return NextResponse.json({
      name: 'mirry',
      image: '',
      owner: 'tiziumeme',
      url: `https://open.spotify.com/playlist/${playlistId}`,
    })
  }
}

