'use client'

import { useEffect, useRef } from 'react'
import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'
import { channelSearch, destinations, pins } from '@/lib/mapPins'

export default function AdventureMap() {
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN
  return (
    <section className="section-pad bg-brand-charcoal">
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <FadeUp className="text-center">
          <SectionLabel>Where We&apos;ve Been</SectionLabel>
          <h2 className="font-display text-display text-brand-cream uppercase mb-4">
            125,000 km across North America
          </h2>
          <p className="font-body text-base text-brand-cream/75 max-w-lg mx-auto">
            Choose {token ? 'a pin or ' : ''}a destination to search our YouTube channel for videos from that area.
          </p>
        </FadeUp>
      </div>

      {token && <MapboxMap token={token} />}
      <div className="grid md:grid-cols-2 gap-x-12 max-w-6xl mx-auto px-6 mt-8 items-start">
        {destinations.map(({ country, videos, regions }) => (
          <div key={country} className="border-t border-brand-ash py-5">
            <a href={channelSearch(country)} target="_blank" rel="noopener noreferrer"
              className="flex justify-between items-center gap-3 text-brand-cream hover:text-brand-orange">
              <h3 className="font-display text-3xl uppercase">{country} &nearr;</h3>
              <span className="text-brand-orange text-sm whitespace-nowrap">{videos} videos</span>
            </a>
            {regions.length > 1 ? (
              <details className="mt-2">
                <summary className="cursor-pointer text-sm text-brand-cream/80 hover:text-brand-orange">
                  {country === 'Canada' ? 'Explore three provinces' : 'Explore ' + regions.length + ' US states'}
                </summary>
                <div className="flex flex-wrap gap-x-5 gap-y-3 mt-4">
                  {regions.map(([name, , , count, notes]) => (
                    <div key={name}>
                      <a href={channelSearch(name)} target="_blank" rel="noopener noreferrer"
                        className="text-brand-cream underline underline-offset-4 hover:text-brand-orange">
                        {name}{count && ' (' + count + ')'}
                      </a>
                      {notes && <p className="text-sm text-brand-smoke mt-2">{notes}</p>}
                    </div>
                  ))}
                </div>
              </details>
            ) : regions[0][0] !== country && (
              <p className="mt-2 text-sm text-brand-cream/75">
                {regions[0][0]}{regions[0][4] && ' including ' + regions[0][4]}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

function MapboxMap({ token }: { token: string }) {
  const mapRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let cancelled = false
    let map: mapboxgl.Map | null = null

    const init = async () => {
      const mapboxgl = (await import('mapbox-gl')).default

      if (cancelled || !mapRef.current) return

      mapboxgl.accessToken = token

      map = new mapboxgl.Map({
        container: mapRef.current,
        style: 'mapbox://styles/mapbox/dark-v11',
        bounds: [[-126, 9], [-68, 55]],
        fitBoundsOptions: { padding: 45 },
        attributionControl: false,
      })

      map.addControl(new mapboxgl.AttributionControl({ compact: true }))
      map.addControl(new mapboxgl.NavigationControl(), 'top-right')

      pins.forEach((pin) => {
        // Custom orange SVG marker
        const el = document.createElement('a')
        el.innerHTML = `
          <svg width="32" height="40" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 0C7.163 0 0 7.163 0 16c0 11 16 24 16 24S32 27 32 16C32 7.163 24.837 0 16 0z" fill="#E8520A"/>
            <circle cx="16" cy="16" r="6" fill="#F5F0EB"/>
          </svg>
        `
        el.style.cursor = 'pointer'
        el.style.filter = 'drop-shadow(0 2px 8px rgba(232,82,10,0.5))'
        el.href = channelSearch(pin.name)
        el.target = '_blank'
        el.rel = 'noopener noreferrer'
        el.title = 'Search our channel for ' + pin.name
        el.setAttribute('aria-label', el.title)
        new mapboxgl.Marker({ element: el, anchor: 'bottom' })
          .setLngLat([pin.longitude, pin.latitude])
          .addTo(map!)
      })
    }
    init().catch(() => {
      if (mapRef.current && !cancelled) mapRef.current.hidden = true
    })
    return () => {
      cancelled = true
      map?.remove()
    }
  }, [token])

  return <div ref={mapRef} className="w-full h-[500px] md:h-[600px]" />
}
