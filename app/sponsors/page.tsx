import { additionalPartners } from '@/lib/gearPartners'
import type { Metadata } from 'next'
import SafeImage from '@/components/ui/SafeImage'
import { ExternalLink, Mail } from 'lucide-react'
import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'

export const metadata: Metadata = {
  title: 'Sponsors & Partners',
  description: 'Brands that trust Vancity Adventure. We only partner with gear we actually use on the trail.',
}

const featured = [
  {
    name: 'Dog House',
    product: 'Rooftop tents',
    href: 'https://www.doghousetents.com/',
    image: '/images/sponsors/dog-house-banner.jpg',
    width: 2048,
    height: 850,
  },
  {
    name: 'Galaxy Auto',
    product: 'Truck canopies',
    href: 'https://galaxyauto.ca/collections/canopy',
    image: '/images/sponsors/galaxy-auto-banner.jpg',
    width: 1947,
    height: 808,
  },
  {
    name: 'Diode Dynamics',
    product: 'Off-road lighting',
    href: 'https://www.diodedynamics.com/',
    image: '/images/sponsors/diode-dynamics-banner.jpg',
    width: 2048,
    height: 851,
  },
  {
    name: 'weBoost',
    product: 'Cell signal boosters',
    href: 'https://weboost.pxf.io/Vancity',
    image: '/images/sponsors/weboost-banner.jpg',
    width: 1947,
    height: 808,
  },
  {
    name: 'Renogy',
    product: 'Off-grid power',
    href: 'https://ca.renogy.com/',
    image: '/images/sponsors/renogy-banner.jpg',
    width: 1945,
    height: 808,
  },
  {
    name: 'Falken Tires',
    product: 'WILDPEAK A/T4W',
    href: 'https://www.falkentire.com/wildpeak/at4w',
    image: '/images/sponsors/falken-tires-banner.jpg',
    width: 1893,
    height: 831,
  },
]

const sponsors = [
  { name: 'ICECO', category: 'Portable refrigeration', image: '/images/sponsors/iceco.jpg' },
  { name: 'Pacbrake', category: 'Towing & hauling', image: '/images/sponsors/pacbrake.jpg' },
  { name: 'Black Rhino', category: 'Off-road wheels', image: '/images/sponsors/black-rhino.jpg' },
  { name: 'Crocodile Cloth', category: 'Camp cleanup', image: '/images/sponsors/crocodile-cloth.jpg' },
  { name: 'Adrenaline Bumpers', category: 'Steel bumpers', image: '/images/sponsors/adrenaline-bumpers.jpg' },
  { name: 'RAM', category: 'Our adventure truck', image: '/images/sponsors/ram.jpg' },
  { name: 'Auxbeam', category: 'Lighting', image: '/images/sponsors/auxbeam.png' },
  { name: 'Adams Off Road', category: 'Recovery', image: '/images/sponsors/adams-off-road.png' },
  { name: 'Trio Flatmount', category: 'Mounting', image: '/images/sponsors/trio-flatmount.png' },
  { name: 'Victron Energy', category: 'Power', image: '/images/sponsors/victron-energy.png' },
  { name: 'ARB', category: 'Adventure Gear', image: '/images/sponsors/arb.png' },
  { name: 'K&N Filters', category: 'Performance', image: '/images/sponsors/kn-filters.png' },
  ...additionalPartners.map(partner => ({ ...partner, image: '' })),
]

export default function SponsorsPage() {
  return (
    <>
      <section className="pt-[140px] pb-16 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp>
            <SectionLabel>Proud Partners</SectionLabel>
            <h1 className="font-display text-display text-brand-cream uppercase">
              Featured Sponsors
            </h1>
            <p className="font-body text-base text-brand-cream/60 mt-4 max-w-xl leading-relaxed">
              Meet the six partners behind the gear we use on BC’s backroads, from the tires on our truck to the tent on its roof.
            </p>
          </FadeUp>
        </div>
      </section>

      <section aria-label="Featured sponsors" className="bg-brand-dark pb-16">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          {featured.map((partner, index) => (
            <a
              key={partner.name}
              href={partner.href}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="group block rounded-xl overflow-hidden bg-brand-charcoal focus-visible:ring-2 focus-visible:ring-brand-orange"
            >
              <SafeImage
                src={partner.image}
                alt=""
                width={partner.width}
                height={partner.height}
                priority={index === 0}
                sizes="(min-width: 1280px) 1232px, calc(100vw - 48px)"
                className="w-full h-auto"
              />
              <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6">
                <h2 className="font-display uppercase text-2xl text-brand-cream group-hover:text-brand-orange">
                  {partner.name}
                </h2>
                <span className="flex items-center gap-2 text-right font-body text-sm text-brand-cream">
                  {partner.product}
                  <ExternalLink size={16} className="shrink-0 text-brand-orange" aria-hidden />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="section-pad bg-brand-charcoal">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-display text-4xl uppercase text-brand-cream mb-8">More Partners</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {sponsors.map((sponsor, i) => (
              <FadeUp key={sponsor.name} delay={(i % 6) * 0.06}>
                <div className="group flex flex-col items-center gap-3 bg-brand-dark rounded-xl p-6 hover:border-brand-orange border border-brand-ash transition-all duration-300">
                  <div className="relative w-full h-12 rounded bg-white">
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
                        <span className="font-display text-xl text-brand-dark text-center">{sponsor.name}</span>
                      </div>
                    )}
                  </div>
                  <div className="text-center">
                    {sponsor.image && <p className="font-body text-xs text-brand-cream/70 font-medium">{sponsor.name}</p>}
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
