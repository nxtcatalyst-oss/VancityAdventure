'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Play, Clock, MapPin } from 'lucide-react'
import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'

type Region = 'All' | 'Canada' | 'USA' | 'Mexico' | 'International'

const regions: Region[] = ['All', 'Canada', 'USA', 'Mexico', 'International']

// Placeholder videos — replace with real YouTube Data API data once keys are set
const placeholderVideos = Array.from({ length: 12 }, (_, i) => ({
  id: `video-${i}`,
  youtubeId: 'REPLACE_WITH_ID',
  title: `Adventure ${i + 1}`,
  duration: '18:32',
  region: regions[Math.floor(Math.random() * (regions.length - 1)) + 1] as Region,
  location: 'BC Backroads, Canada',
  thumbnail: '',
}))

export default function AdventuresPage() {
  const [activeRegion, setActiveRegion] = useState<Region>('All')
  const [videos, setVideos] = useState(placeholderVideos)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch real videos when YouTube API key is configured
    fetch('/api/youtube?type=all')
      .then((r) => r.json())
      .then((data) => {
        if (data.videos?.length) setVideos(data.videos)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const filtered =
    activeRegion === 'All' ? videos : videos.filter((v) => v.region === activeRegion)

  return (
    <>
      {/* Hero */}
      <section className="pt-[120px] pb-16 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp>
            <SectionLabel>The Archive</SectionLabel>
            <h1 className="font-display text-display text-brand-cream uppercase">
              All Adventures
            </h1>
          </FadeUp>
        </div>
      </section>

      {/* Filter bar */}
      <section className="bg-brand-charcoal border-y border-brand-ash sticky top-[72px] z-30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-3 overflow-x-auto">
          {regions.map((r) => (
            <button
              key={r}
              onClick={() => setActiveRegion(r)}
              className={`shrink-0 font-body text-sm uppercase tracking-widest px-5 py-2 rounded transition-all duration-200 ${
                activeRegion === r
                  ? 'bg-brand-orange text-brand-cream'
                  : 'text-brand-smoke hover:text-brand-cream border border-brand-ash hover:border-brand-orange/50'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </section>

      {/* Video grid */}
      <section className="section-pad bg-brand-dark">
        <div className="max-w-7xl mx-auto px-6">
          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-brand-charcoal rounded-xl overflow-hidden animate-pulse">
                  <div className="aspect-video bg-brand-ash" />
                  <div className="p-5 space-y-3">
                    <div className="h-4 bg-brand-ash rounded w-3/4" />
                    <div className="h-3 bg-brand-ash rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((video, i) => (
                <FadeUp key={video.id} delay={(i % 3) * 0.08}>
                  <a
                    href={`https://youtu.be/${video.youtubeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-brand-charcoal rounded-xl overflow-hidden hover:shadow-orange-glow transition-all duration-300"
                  >
                    <div className="relative aspect-video bg-brand-ash overflow-hidden">
                      {video.thumbnail ? (
                        <Image
                          src={video.thumbnail}
                          alt={video.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-brand-ash to-brand-dark">
                          <Play size={40} className="text-brand-smoke" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                        <div className="w-14 h-14 rounded-full bg-brand-orange/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity scale-75 group-hover:scale-100 duration-300">
                          <Play size={22} className="text-brand-cream ml-1" />
                        </div>
                      </div>
                      <div className="absolute bottom-2 right-2 bg-black/70 text-brand-cream font-body text-xs px-2 py-0.5 rounded flex items-center gap-1">
                        <Clock size={10} />
                        {video.duration}
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-body text-sm font-semibold text-brand-cream group-hover:text-brand-orange transition-colors leading-snug mb-2 line-clamp-2">
                        {video.title}
                      </h3>
                      <div className="flex items-center gap-2">
                        <MapPin size={12} className="text-brand-smoke shrink-0" />
                        <span className="font-body text-xs text-brand-smoke truncate">{video.location}</span>
                        <span className="ml-auto font-body text-xs bg-brand-ash text-brand-orange px-2 py-0.5 rounded-full shrink-0">
                          {video.region}
                        </span>
                      </div>
                    </div>
                  </a>
                </FadeUp>
              ))}
            </div>
          )}

          {/* Load more */}
          {filtered.length > 0 && (
            <div className="mt-12 text-center">
              <button className="font-body text-sm uppercase tracking-widest border border-brand-ash text-brand-cream px-10 py-4 rounded hover:border-brand-orange hover:text-brand-orange transition-colors">
                Load More
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
