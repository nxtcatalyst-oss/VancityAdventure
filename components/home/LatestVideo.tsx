'use client'

import { useEffect, useState } from 'react'
import { Play, ExternalLink, Clock } from 'lucide-react'
import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'
import type { YouTubeVideo } from '@/types'

export default function LatestVideo() {
  const [video, setVideo] = useState<YouTubeVideo | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    fetch('/api/youtube', { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error('YouTube request failed')
        return r.json()
      })
      .then((data) => {
        if (data.video) setVideo(data.video)
      })
      .catch((requestError) => {
        if (requestError instanceof Error && requestError.name !== 'AbortError') setError(true)
      })
      .finally(() => setLoading(false))

    return () => controller.abort()
  }, [])

  const v = video

  return (
    <section className="section-pad bg-brand-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* YouTube embed */}
          <FadeUp>
            <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-brand-charcoal shadow-2xl">
              {v ? (
                <iframe
                  src={`https://www.youtube.com/embed/${v.id}?rel=0&modestbranding=1`}
                  title={v.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                  loading="lazy"
                />
              ) : loading ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-brand-orange/20 animate-pulse flex items-center justify-center">
                    <Play size={28} className="text-brand-orange ml-1" />
                  </div>
                </div>
              ) : (
                <a
                  href="https://www.youtube.com/@VancityAdventure/videos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-brand-cream hover:text-brand-orange transition-colors"
                >
                  <span className="w-16 h-16 rounded-full bg-brand-orange flex items-center justify-center">
                    <Play size={28} className="text-brand-cream ml-1" />
                  </span>
                  <span className="font-body text-sm uppercase tracking-widest">Visit the YouTube Channel</span>
                </a>
              )}
            </div>
          </FadeUp>

          {/* Episode info */}
          <FadeUp delay={0.15}>
            <div className="space-y-6">
              <SectionLabel>Latest Adventure</SectionLabel>

              {v ? (
                <>
                  <h2 className="font-display text-heading text-brand-cream uppercase">
                    {v.title}
                  </h2>
                  <p className="font-body text-base text-brand-cream/70 leading-relaxed line-clamp-4">
                    {v.description}
                  </p>
                  {v.duration && (
                    <div className="inline-flex items-center gap-2 bg-brand-charcoal text-brand-orange font-body text-sm px-3 py-1.5 rounded-full">
                      <Clock size={14} />
                      {v.duration}
                    </div>
                  )}
                </>
              ) : loading ? (
                <div className="space-y-3">
                  <div className="h-8 bg-brand-charcoal rounded animate-pulse w-3/4" />
                  <div className="h-4 bg-brand-charcoal rounded animate-pulse" />
                  <div className="h-4 bg-brand-charcoal rounded animate-pulse w-5/6" />
                </div>
              ) : (
                <>
                  <h2 className="font-display text-heading text-brand-cream uppercase">
                    The Next Adventure Is One Click Away
                  </h2>
                  <p className="font-body text-base text-brand-cream/70 leading-relaxed">
                    {error
                      ? 'The latest video could not be loaded here right now. Visit the channel to keep watching.'
                      : 'Explore every Vancity Adventure film on YouTube.'}
                  </p>
                </>
              )}

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <a
                  href={v ? `https://youtu.be/${v.id}` : 'https://www.youtube.com/@VancityAdventure'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-brand-orange text-brand-cream font-body text-sm uppercase tracking-widest px-6 py-3 rounded hover:scale-[1.03] hover:shadow-orange-glow-sm transition-all duration-200"
                >
                  <Play size={16} />
                  Watch Now
                </a>
                <a
                  href="https://www.youtube.com/@VancityAdventure/videos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 text-brand-cream font-body text-sm uppercase tracking-widest px-6 py-3 hover:text-brand-orange transition-colors"
                >
                  View All Adventures
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
