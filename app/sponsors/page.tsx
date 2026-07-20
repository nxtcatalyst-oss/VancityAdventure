import type { Metadata } from 'next'
import SafeImage from '@/components/ui/SafeImage'
import { ExternalLink, Mail } from 'lucide-react'
import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'

export const metadata: Metadata = {
  title: 'Sponsors & Partners',
  description: 'Brands that trust Vancity Adventure. We only partner with gear we actually use on the trail.',
}

const sponsors = [
  { name: 'Black Rhino', category: 'Wheels', image: '/images/sponsors/black-rhino.png' },
  { name: 'Adrenaline Bumpers', category: 'Armor', image: '/images/sponsors/adrenaline-bumpers.png' },
  { name: 'Auxbeam', category: 'Lighting', image: '' },
  { name: 'WeBoost', category: 'Connectivity', image: '/images/sponsors/weboost.png' },
  { name: 'RAM', category: 'Vehicle', image: '/images/sponsors/ram.png' },
  { name: 'Adams Off Road', category: 'Recovery', image: '/images/sponsors/adams-off-road.png' },
  { name: 'Renogy', category: 'Solar', image: '/images/sponsors/renogy.png' },
  { name: 'Pacbrake', category: 'Performance', image: '/images/sponsors/pacbrake.png' },
  { name: 'Trio Flatmount', category: 'Mounting', image: '/images/sponsors/trio-flatmount.png' },
  { name: 'Falken Tires', category: 'Tires', image: '/images/sponsors/falken-tires.png' },
  { name: 'Galaxy Auto', category: 'Accessories', image: '/images/sponsors/galaxy-auto.png' },
  { name: 'Victron Energy', category: 'Power', image: '/images/sponsors/victron-energy.png' },
  { name: 'ARB', category: 'Adventure Gear', image: '/images/sponsors/arb.png' },
  { name: 'K&N Filters', category: 'Performance', image: '/images/sponsors/kn-filters.png' },
]

export default function SponsorsPage() {
  return (
    <>
      <section className="pt-[140px] pb-16 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp>
            <SectionLabel>Proud Partners</SectionLabel>
            <h1 className="font-display text-display text-brand-cream uppercase">
              Brand Partners
            </h1>
            <p className="font-body text-base text-brand-cream/60 mt-4 max-w-xl leading-relaxed">
              We only partner with brands we actually use on the trail. Every sponsor on this page has earned a spot in the build.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Sponsor grid */}
      <section className="section-pad bg-brand-charcoal">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6">
            {sponsors.map((sponsor, i) => (
              <FadeUp key={sponsor.name} delay={(i % 7) * 0.06}>
                <div className="group flex flex-col items-center gap-3 bg-brand-dark rounded-xl p-6 hover:border-brand-orange border border-brand-ash transition-all duration-300">
                  <div className="relative w-full h-12">
                    {sponsor.image ? (
                      <SafeImage
                        src={sponsor.image}
                        alt={sponsor.name}
                        fill
                        className="object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                        sizes="160px"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="font-display text-sm text-brand-smoke text-center">{sponsor.name}</span>
                      </div>
                    )}
                  </div>
                  <div className="text-center">
                    <p className="font-body text-xs text-brand-cream/70 font-medium">{sponsor.name}</p>
                    <p className="font-body text-[10px] uppercase tracking-widest text-brand-smoke mt-0.5">{sponsor.category}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership CTA */}
      <section className="section-pad bg-brand-dark">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <FadeUp>
            <SectionLabel>Work With Us</SectionLabel>
            <h2 className="font-display text-display text-brand-cream uppercase mb-6">
              Become a Partner
            </h2>
            <p className="font-body text-base text-brand-cream/70 leading-relaxed mb-10">
              Vancity Adventure reaches an engaged, passionate overlanding audience across YouTube, Instagram, and TikTok. If your brand belongs on the trail, we want to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-brand-orange text-brand-cream font-body text-sm uppercase tracking-widest px-8 py-4 rounded hover:scale-[1.03] hover:shadow-orange-glow-sm transition-all duration-200"
              >
                Get the Media Kit
                <ExternalLink size={14} />
              </a>
              <a
                href="mailto:sponsors@vancityadventure.ca"
                className="inline-flex items-center justify-center gap-2 border border-brand-cream text-brand-cream font-body text-sm uppercase tracking-widest px-8 py-4 rounded hover:bg-brand-cream/10 transition-all duration-200"
              >
                <Mail size={14} />
                Email Directly
              </a>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  )
}
