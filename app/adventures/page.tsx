'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { CalendarDays, Clock, ExternalLink, Eye, Play } from 'lucide-react'
import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'
import type { YouTubeVideo } from '@/types'

function formatDate(date: string) {
  if (!date) return ''
  return new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(date))
}

function formatViews(viewCount?: string) {
  if (!viewCount) return ''
  return new Intl.NumberFormat('en-CA', { notation: 'compact', maximumFractionDigits: 1 })
    .format(Number(viewCount))
}

export default function AdventuresPage() {
  const [videos, setVideos] = useState<YouTubeVideo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    fetch('/api/youtube?type=all', { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error('YouTube request failed')
        return response.json()
      })
      .then((data) => setVideos(data.videos || []))
      .catch((requestError) => {
        if (requestError instanceof Error && requestError.name !== 'AbortError') setError(true)
      })
      .finally(() => setLoading(false))

    return () => controller.abort()
  }, [])

  return (
    <>
      <section className="pt-[120px] pb-16 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp>
            <SectionLabel>The Archive</SectionLabel>
            <h1 className="font-display text-display text-brand-cream uppercase">All Adventures</h1>
            <p className="font-body text-base text-brand-cream/60 max-w-2xl mt-4">
              The latest films from Daryl, Cayden, and Tosha, pulled directly from the Vancity Adventure YouTube channel.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="section-pad bg-brand-dark border-t border-brand-ash">
        <div className="max-w-7xl mx-auto px-6">
          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8" aria-label="Loading adventures">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="bg-brand-charcoal rounded-xl overflow-hidden animate-pulse">
                  <div className="aspect-video bg-brand-ash" />
                  <div className="p-5 space-y-3">
                    <div className="h-4 bg-brand-ash rounded w-3/4" />
                    <div className="h-3 bg-brand-ash rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : error || videos.length === 0 ? (
            <div className="max-w-2xl mx-auto text-center bg-brand-charcoal border border-brand-ash rounded-2xl p-10">
              <Play size={40} className="text-brand-orange mx-auto mb-5" />
              <h2 className="font-display text-3xl text-brand-cream uppercase mb-3">Watch on YouTube</h2>
              <p className="font-body text-brand-cream/60 mb-7">
                The video archive is temporarily unavailable here, but every adventure is ready on the channel.
              </p>
              <a
                href="https://www.youtube.com/@VancityAdventure/videos"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-brand-orange text-brand-cream font-body text-sm uppercase tracking-widest px-6 py-3 rounded hover:scale-[1.03] transition-transform"
              >
                Visit the Channel <ExternalLink size={15} />
              </a>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {videos.map((video, index) => (
                <FadeUp key={video.id} delay={(index % 3) * 0.08}>
                  <a
                    href={`https://youtu.be/${video.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block h-full bg-brand-charcoal rounded-xl overflow-hidden hover:shadow-orange-glow transition-all duration-300"
                  >
                    <div className="relative aspect-video bg-brand-ash overflow-hidden">
                      <Image
                        src={video.thumbnail}
                        alt=""
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                        <span className="w-14 h-14 rounded-full bg-brand-orange/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100">
                          <Play size={22} className="text-brand-cream ml-1" />
                        </span>
                      </div>
                      {video.duration && (
                        <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 bg-black/80 text-white text-xs px-2 py-1 rounded">
                          <Clock size={11} /> {video.duration}
                        </span>
                      )}
                    </div>
                    <div className="p-5">
                      <h2 className="font-display text-2xl text-brand-cream tracking-wide leading-tight group-hover:text-brand-orange transition-colors line-clamp-2">
                        {video.title}
                      </h2>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-4 text-brand-smoke font-body text-xs">
                        {video.publishedAt && (
                          <span className="inline-flex items-center gap-1.5">
                            <CalendarDays size={13} /> {formatDate(video.publishedAt)}
                          </span>
                        )}
                        {video.viewCount && (
                          <span className="inline-flex items-center gap-1.5">
                            <Eye size={13} /> {formatViews(video.viewCount)} views
                          </span>
                        )}
                      </div>
                    </div>
                  </a>
                </FadeUp>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
