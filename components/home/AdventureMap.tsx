'use client'

import { useEffect, useRef, useState } from 'react'
import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'
import { seedPins } from '@/lib/mapPins'
import type { AdventurePin } from '@/types'

export default function AdventureMap() {
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN

  return (
    <section className="section-pad bg-brand-charcoal">
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <FadeUp className="text-center">
          <SectionLabel>Where We&apos;ve Been</SectionLabel>
          <h2 className="font-display text-display text-brand-cream uppercase mb-4">
            50,000 km of North America
          </h2>
          <p className="font-body text-base text-brand-cream/60 max-w-lg mx-auto">
            Click any pin to watch the adventure from that location.
          </p>
        </FadeUp>
      </div>

      {token ? (
        <MapboxMap token={token} pins={seedPins} />
      ) : (
        <NoTokenFallback pins={seedPins} />
      )}
    </section>
  )
}

function MapboxMap({ token, pins }: { token: string; pins: AdventurePin[] }) {
  const mapRef = useRef<HTMLDivElement>(null)
  const [selectedPin, setSelectedPin] = useState<AdventurePin | null>(null)

  useEffect(() => {
    let map: mapboxgl.Map | null = null

    const init = async () => {
      const mapboxgl = (await import('mapbox-gl')).default

      if (!mapRef.current) return

      mapboxgl.accessToken = token

      map = new mapboxgl.Map({
        container: mapRef.current,
        style: 'mapbox://styles/mapbox/dark-v11',
        center: [-98, 50],
        zoom: 2.8,
        attributionControl: false,
      })

      map.addControl(new mapboxgl.AttributionControl({ compact: true }))
      map.addControl(new mapboxgl.NavigationControl(), 'top-right')

      pins.forEach((pin) => {
        // Custom orange SVG marker
        const el = document.createElement('div')
        el.innerHTML = `
          <svg width="32" height="40" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 0C7.163 0 0 7.163 0 16c0 11 16 24 16 24S32 27 32 16C32 7.163 24.837 0 16 0z" fill="#E8520A"/>
            <circle cx="16" cy="16" r="6" fill="#F5F0EB"/>
          </svg>
        `
        el.style.cursor = 'pointer'
        el.style.filter = 'drop-shadow(0 2px 8px rgba(232,82,10,0.5))'
        el.style.transition = 'transform 0.2s'
        el.addEventListener('mouseenter', () => { el.style.transform = 'scale(1.2)' })
        el.addEventListener('mouseleave', () => { el.style.transform = 'scale(1)' })
        el.addEventListener('click', () => setSelectedPin(pin))

        new mapboxgl.Marker({ element: el })
          .setLngLat([pin.longitude, pin.latitude])
          .addTo(map!)
      })
    }

    init()

    return () => {
      map?.remove()
    }
  }, [token, pins])

  return (
    <div className="relative">
      <div ref={mapRef} className="w-full h-[500px] md:h-[600px]" />

      {/* Pin popup */}
      {selectedPin && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 w-[320px] bg-brand-dark border border-brand-ash rounded-xl overflow-hidden shadow-2xl">
          <div className="relative aspect-video bg-brand-charcoal">
            {/* YouTube thumbnail */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://img.youtube.com/vi/${selectedPin.youtube_id}/mqdefault.jpg`}
              alt={selectedPin.location_name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-4 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-xl text-brand-cream tracking-wider">
                  {selectedPin.location_name}
                </h3>
                {selectedPin.country && (
                  <p className="font-body text-xs text-brand-smoke uppercase tracking-widest mt-0.5">
                    {selectedPin.country} {selectedPin.year && `· ${selectedPin.year}`}
                  </p>
                )}
              </div>
              <button
                onClick={() => setSelectedPin(null)}
                className="text-brand-smoke hover:text-brand-cream text-xl leading-none"
                aria-label="Close"
              >
                &times;
              </button>
            </div>
            <a
              href={`https://youtu.be/${selectedPin.youtube_id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center bg-brand-orange text-brand-cream font-body text-sm uppercase tracking-widest py-3 rounded hover:bg-brand-orange/90 transition-colors"
            >
              Watch This Adventure
            </a>
          </div>
        </div>
      )}
    </div>
  )
}

function NoTokenFallback({ pins }: { pins: AdventurePin[] }) {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="bg-brand-dark border border-brand-ash rounded-xl p-8 md:p-12 text-center">
        <p className="font-body text-sm text-brand-smoke mb-6">
          Add <code className="text-brand-orange bg-brand-charcoal px-2 py-0.5 rounded text-xs">NEXT_PUBLIC_MAPBOX_TOKEN</code> to{' '}
          <code className="text-brand-orange bg-brand-charcoal px-2 py-0.5 rounded text-xs">.env.local</code> to enable the interactive map.
        </p>

        {/* Static pin list fallback */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mt-6">
          {pins.map((pin) => (
            <a
              key={pin.id}
              href={`https://youtu.be/${pin.youtube_id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-brand-charcoal rounded-lg p-3 text-center hover:border-brand-orange border border-transparent transition-colors"
            >
              <span className="font-body text-xs text-brand-cream/70 group-hover:text-brand-orange transition-colors leading-tight block">
                {pin.location_name}
              </span>
              {pin.country && (
                <span className="font-body text-[10px] text-brand-smoke block mt-1 uppercase tracking-widest">
                  {pin.country}
                </span>
              )}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
