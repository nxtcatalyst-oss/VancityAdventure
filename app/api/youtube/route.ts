import { NextResponse } from 'next/server'
import type { YouTubeVideo } from '@/types'

const YOUTUBE_API_BASE = 'https://www.googleapis.com/youtube/v3'
const CHANNEL_ID =
  process.env.YOUTUBE_CHANNEL_ID ||
  process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_ID ||
  'UCrurXjz7Uet6LO9V9Z5kR2w'

type YouTubeApiError = {
  error?: {
    message?: string
  }
}

type ChannelResponse = YouTubeApiError & {
  items?: Array<{
    contentDetails?: {
      relatedPlaylists?: { uploads?: string }
    }
  }>
}

type PlaylistResponse = YouTubeApiError & {
  items?: Array<{
    contentDetails?: { videoId?: string }
  }>
}

type VideosResponse = YouTubeApiError & {
  items?: Array<{
    id: string
    snippet?: {
      title?: string
      description?: string
      publishedAt?: string
      thumbnails?: Record<string, { url?: string }>
    }
    contentDetails?: { duration?: string }
    statistics?: { viewCount?: string }
  }>
}

function formatDuration(iso = ''): string {
  const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/)
  if (!match) return ''

  const hours = Number(match[1] || 0)
  const minutes = Number(match[2] || 0)
  const seconds = Number(match[3] || 0)

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  }

  return `${minutes}:${String(seconds).padStart(2, '0')}`
}

async function youtubeRequest<T>(path: string, params: Record<string, string>): Promise<T> {
  const apiKey = process.env.YOUTUBE_API_KEY
  if (!apiKey) throw new Error('YouTube API key not configured.')

  const searchParams = new URLSearchParams({ ...params, key: apiKey })
  const response = await fetch(`${YOUTUBE_API_BASE}/${path}?${searchParams}`, {
    next: { revalidate: 1800 },
  })
  const data = (await response.json()) as T & YouTubeApiError

  if (!response.ok) {
    throw new Error(data.error?.message || `YouTube request failed with status ${response.status}.`)
  }

  return data
}

async function getUploadsPlaylistId(): Promise<string> {
  const data = await youtubeRequest<ChannelResponse>('channels', {
    part: 'contentDetails',
    id: CHANNEL_ID,
  })
  const playlistId = data.items?.[0]?.contentDetails?.relatedPlaylists?.uploads

  if (!playlistId) throw new Error('YouTube channel or uploads playlist not found.')
  return playlistId
}

async function getLatestVideos(maxResults: number): Promise<YouTubeVideo[]> {
  const playlistId = await getUploadsPlaylistId()
  const playlist = await youtubeRequest<PlaylistResponse>('playlistItems', {
    part: 'contentDetails',
    playlistId,
    maxResults: String(maxResults),
  })
  const videoIds = (playlist.items || [])
    .map((item) => item.contentDetails?.videoId)
    .filter((id): id is string => Boolean(id))

  if (videoIds.length === 0) return []

  const details = await youtubeRequest<VideosResponse>('videos', {
    part: 'snippet,contentDetails,statistics',
    id: videoIds.join(','),
  })
  const videosById = new Map((details.items || []).map((item) => [item.id, item]))

  return videoIds.flatMap((id) => {
    const item = videosById.get(id)
    if (!item?.snippet) return []

    const thumbnails = item.snippet.thumbnails
    return [{
      id,
      title: item.snippet.title || 'Vancity Adventure',
      description: item.snippet.description || '',
      thumbnail:
        thumbnails?.maxres?.url ||
        thumbnails?.standard?.url ||
        thumbnails?.high?.url ||
        `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
      duration: formatDuration(item.contentDetails?.duration),
      publishedAt: item.snippet.publishedAt || '',
      viewCount: item.statistics?.viewCount,
    }]
  })
}

export async function GET(request: Request) {
  if (!process.env.YOUTUBE_API_KEY) {
    return NextResponse.json(
      { error: 'YouTube API key not configured.' },
      { status: 503, headers: { 'Cache-Control': 'no-store' } },
    )
  }

  const type = new URL(request.url).searchParams.get('type')
  const allVideos = type === 'all'

  try {
    const videos = await getLatestVideos(allVideos || type === 'featured' ? 50 : 1)

    if (allVideos) {
      return NextResponse.json(
        { videos },
        { headers: { 'Cache-Control': 'public, s-maxage=1800, stale-while-revalidate=86400' } },
      )
    }

    if (!videos[0]) {
      return NextResponse.json({ error: 'No public videos found.' }, { status: 404 })
    }

    // Prefer longer episodes in the homepage feature.
    const episode = type === 'featured' ? videos.find(({ duration }) =>
      duration.split(':').reduce((total, part) => total * 60 + Number(part), 0) > 180
    ) : undefined
    return NextResponse.json(
      { video: episode ?? videos[0] },
      { headers: { 'Cache-Control': 'public, s-maxage=1800, stale-while-revalidate=86400' } },
    )
  } catch (error) {
    console.error('YouTube API error:', error instanceof Error ? error.message : error)
    return NextResponse.json(
      { error: 'YouTube videos are temporarily unavailable.' },
      { status: 502, headers: { 'Cache-Control': 'no-store' } },
    )
  }
}
