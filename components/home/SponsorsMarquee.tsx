'use client'

import { gearPartners } from '@/lib/gearPartners'
import Link from 'next/link'
import Image from 'next/image'
import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'
import type { SponsorLogo } from '@/types'

const sponsors: SponsorLogo[] = [
  { name: 'Black Rhino', image: '/images/sponsors/black-rhino.png' },
  { name: 'Adrenaline Bumpers', image: '/images/sponsors/adrenaline-bumpers.png' },
  { name: 'Auxbeam', image: '/images/sponsors/auxbeam.png' },
  { name: 'WeBoost', image: '/images/sponsors/weboost.png' },
  { name: 'RAM', image: '/images/sponsors/ram.png' },
  { name: 'Adams Off Road', image: '/images/sponsors/adams-off-road.png' },
  { name: 'Renogy', image: '/images/sponsors/renogy.png' },
  { name: 'Pacbrake', image: '/images/sponsors/pacbrake.png' },
  { name: 'Trio Flatmount', image: '/images/sponsors/trio-flatmount.png' },
  { name: 'Falken Tires', image: '/images/sponsors/falken-tires.png' },
  { name: 'Galaxy Auto', image: '/images/sponsors/galaxy-auto.png' },
  { name: 'Victron Energy', image: '/images/sponsors/victron-energy.png' },
  { name: 'ARB', image: '/images/sponsors/arb.png' },
  { name: "K&N Filters", image: '/images/sponsors/kn-filters.png' },
  ...gearPartners.map(name => ({ name, image: '' })),
]

export default function SponsorsMarquee() {
  return (
    <section className="py-16 bg-brand-cream isolate">
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <FadeUp className="text-center">
          <SectionLabel className="text-brand-smoke">Proud Partners</SectionLabel>
          <h2 className="font-display text-display text-brand-dark uppercase">
            Brand Partners
          </h2>
          <p className="font-body text-sm text-brand-smoke mt-3 max-w-md mx-auto">
            We only partner with brands we actually use on the trail.
          </p>
        </FadeUp>
      </div>

      {/* Infinite marquee — two identical rows side by side, CSS animation */}
      {/* Blend the white canvas of the original PNGs into the cream section. */}
      <div className="overflow-hidden mix-blend-multiply">
        <div className="flex w-max animate-marquee [animation-duration:72s] whitespace-nowrap gap-8 pr-8 items-center">
          {/* First copy */}
          {sponsors.map((sponsor) => (
            <SponsorItem key={`a-${sponsor.name}`} sponsor={sponsor} />
          ))}
          {/* Second copy creates the seamless loop */}
          {sponsors.map((sponsor) => (
            <SponsorItem key={`b-${sponsor.name}`} sponsor={sponsor} />
          ))}
        </div>
      </div>
      <div className="text-center mt-10">
        <Link href="/sponsors" className="font-body font-semibold text-brand-dark underline underline-offset-4 hover:text-brand-orange">
          Meet our sponsors →
        </Link>
      </div>
    </section>
  )
}

function SponsorItem({ sponsor }: { sponsor: SponsorLogo }) {
  const content = (
    <div className="relative w-36 h-28 sm:w-44 sm:h-36 flex-shrink-0 group">
      {sponsor.image && (
        <Image
          src={sponsor.image}
          alt={sponsor.name}
          fill
          className="object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
          sizes="(min-width: 640px) 176px, 144px"
          onError={(e) => {
            const parent = (e.target as HTMLImageElement).parentElement
            if (parent) {
              ;(e.target as HTMLImageElement).style.display = 'none'
              const span = parent.querySelector('.sponsor-fallback') as HTMLElement
              if (span) span.style.display = 'flex'
            }
          }}
        />
      )}
      <div className={`sponsor-fallback absolute inset-0 items-center justify-center ${sponsor.image ? 'hidden' : 'flex'}`}>
        <span className="font-display text-2xl text-brand-dark tracking-wider text-center leading-tight">
          {sponsor.name}
        </span>
      </div>
    </div>
  )

  if (sponsor.href) {
    return (
      <a
        href={sponsor.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={sponsor.name}
        className="shrink-0"
      >
        {content}
      </a>
    )
  }

  return <div className="shrink-0">{content}</div>
}
