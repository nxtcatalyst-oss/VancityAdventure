import { NextRequest, NextResponse } from 'next/server'
import type { YouTubeVideo } from '@/types'

const CHANNEL_ID = process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_ID || 'UCrurXjz7Uet6LO9V9Z5kR2w'

function formatDuration(iso: string): string {
  const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/)
  if (!match) return ''
  const h = parseInt(match[1] || '0')
  const m = parseInt(match[2] || '0')
  const s = parseInt(match[3] || '0')
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  return `${m}:${String(s).padStart(2, '0')}`
}

export async function GET(req: NextRequest) {
  const apiKey = process.env.YOUTUBE_API_KEY

  if (!apiKey) {
    return NextResponse.json({ error: 'YouTube API key not configured.' }, { status: 503 })
  }

  const { searchParams } = new URL(req.url)
  const type = searchParams.get('type')

  try {
    if (type === 'all') {
      // Fetch up to 50 videos from the channel
      const searchRes = await fetch(
        `https://www.googleapis.com/youtube/v3/search?key=${apiKey}&channelId=${CHANNEL_ID}&part=snippet&order=date&maxResults=50&type=video`,
        { next: { revalidate: 3600 } },
      )
      const searchData = await searchRes.json()

      if (!searchData.items?.length) {
        return NextResponse.json({ videos: [] })
      }

      const videoIds = searchData.items.map((item: { id: { videoId: string } }) => item.id.videoId).join(',')

      const detailRes = await fetch(
        `https://www.googleapis.com/youtube/v3/videos?key=${apiKey}&id=${videoIds}&part=snippet,contentDetails,statistics`,
        { next: { revalidate: 3600 } },
      )
      const detailData = await detailRes.json()

      const videos: YouTubeVideo[] = detailData.items.map((item: Record<string, unknown>) => {
        const snippet = item.snippet as Record<string, unknown>
        const details = item.contentDetails as Record<string, unknown>
        const stats = item.statistics as Record<string, unknown>
        const thumbnails = snippet.thumbnails as Record<string, { url: string }>
        return {
          id: item.id as string,
          title: snippet.title as string,
          description: snippet.description as string,
          thumbnail: thumbnails?.maxres?.url || thumbnails?.high?.url || '',
          duration: formatDuration(details.duration as string),
          publishedAt: snippet.publishedAt as string,
          viewCount: stats?.viewCount as string,
        }
      })

      return NextResponse.json({ videos }, { headers: { 'Cache-Control': 'public, s-maxage=3600' } })
    }

    // Default: fetch the latest single video
    const searchRes = await fetch(
      `https://www.googleapis.com/youtube/v3/search?key=${apiKey}&channelId=${CHANNEL_ID}&part=snippet&order=date&maxResults=1&type=video`,
      { next: { revalidate: 1800 } },
    )
    const searchData = await searchRes.json()

    if (!searchData.items?.[0]) {
      return NextResponse.json({ error: 'No videos found.' }, { status: 404 })
    }

    const videoId = searchData.items[0].id.videoId

    const detailRes = await fetch(
      `https://www.googleapis.com/youtube/v3/videos?key=${apiKey}&id=${videoId}&part=snippet,contentDetails,statistics`,
      { next: { revalidate: 1800 } },
    )
    const detailData = await detailRes.json()
    const item = detailData.items?.[0]

    if (!item) {
      return NextResponse.json({ error: 'Video details not found.' }, { status: 404 })
    }

    const snippet = item.snippet
    const thumbnails = snippet.thumbnails

    const video: YouTubeVideo = {
      id: videoId,
      title: snippet.title,
      description: snippet.description?.slice(0, 200) || '',
      thumbnail: thumbnails?.maxres?.url || thumbnails?.high?.url || `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
      duration: formatDuration(item.contentDetails.duration),
      publishedAt: snippet.publishedAt,
      viewCount: item.statistics?.viewCount,
    }

    return NextResponse.json(
      { video },
      { headers: { 'Cache-Control': 'public, s-maxage=1800' } },
    )
  } catch (err) {
    console.error('YouTube API error:', err)
    return NextResponse.json({ error: 'Failed to fetch YouTube data.' }, { status: 500 })
  }
}
