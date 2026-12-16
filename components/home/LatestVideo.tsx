'use client'

import { useEffect, useState } from 'react'
import { Play, ArrowRight } from 'lucide-react'
import FadeUp from '@/components/ui/FadeUp'
import Image from 'next/image'
import Link from 'next/link'
import type { YouTubeVideo } from '@/types'

export default function LatestVideo() {
  const [video, setVideo] = useState<YouTubeVideo | null>(null)
  const [loading, setLoading] = useState(true)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    fetch('/api/youtube?type=featured', { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error('YouTube request failed')
        return r.json()
      })
      .then(({ video }: { video: YouTubeVideo }) => {
        if (!controller.signal.aborted) setVideo(video)
      })
      .catch(() => { /* Leave the archive link available if YouTube is offline. */ })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [])

  const date = video?.publishedAt && Number.isFinite(Date.parse(video.publishedAt))
    ? new Date(video.publishedAt).toLocaleDateString('en-US', {
        month: 'short', day: 'numeric', year: 'numeric',
      })
    : ''

  return (
    <section aria-label="Featured adventure" className="bg-brand-dark px-5 py-10 sm:px-8 lg:py-16">
      <FadeUp className="mx-auto max-w-6xl">
        <article className="grid overflow-hidden rounded-xl border border-white/10 bg-brand-charcoal md:grid-cols-[56%_1fr]">
          <div className="relative aspect-video self-center overflow-hidden bg-black">
            {video && playing ? (
              <iframe
                src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0`}
                title={video.title}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            ) : video ? (
              <button
                type="button"
                aria-label={`Play ${video.title}`}
                onClick={() => setPlaying(true)}
                className="group absolute inset-0 grid place-items-center focus-visible:outline-offset-[-4px]"
              >
                <Image src={video.thumbnail} alt="" fill sizes="(min-width: 768px) 56vw, 100vw"
                  className="object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105" />
                <span className="absolute inset-0 bg-black/20 group-hover:bg-black/10" />
                <span className="relative grid h-14 w-14 place-items-center rounded-full bg-brand-orange text-black shadow-xl transition-colors group-hover:bg-white">
                  <Play aria-hidden size={22} fill="currentColor" className="ml-1" />
                </span>
              </button>
            ) : (
              <Image src="/videos/VanCity-River.jpg" alt="" fill className="object-cover opacity-70" />
            )}
          </div>
          <div className="flex flex-col justify-center p-6 lg:p-10">
            <p className="flex items-center gap-3 font-body text-xs font-semibold uppercase tracking-[0.18em] text-brand-orange">
              <span className="h-px w-8 bg-current" />Featured adventure
            </p>
            <h2 className="mt-4 font-display text-4xl uppercase leading-none text-brand-cream lg:text-5xl">
              {video?.title || (loading ? 'Loading adventure...' : 'Explore the adventures')}
            </h2>
            {(date || video?.duration) && (
              <p className="mt-3 flex items-center gap-3 font-body text-sm text-brand-cream/75">
                {date && <time dateTime={video?.publishedAt}>{date}</time>}
                {date && video?.duration && <span className="h-1 w-1 rounded-full bg-brand-orange" />}
                {video?.duration}
              </p>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-white/10 pt-5 font-body text-sm font-medium text-brand-cream">
              {video && (
                <a href={`https://youtu.be/${video.id}`} target="_blank" rel="noopener noreferrer"
                  className="hover:text-brand-orange">Watch on YouTube</a>
              )}
              <Link href="/adventures" className="inline-flex items-center gap-2 hover:text-brand-orange">
                All adventures <ArrowRight size={16} className="text-brand-orange" />
              </Link>
            </div>
          </div>
        </article>
      </FadeUp>
    </section>
  )
}
