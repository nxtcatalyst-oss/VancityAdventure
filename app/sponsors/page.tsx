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
    name: 'ICECO',
    category: 'Portable refrigeration',
    image: '/images/sponsors/iceco.jpg',
    description: 'An ICECO fridge keeps groceries cold between town stops, even when the next campsite is hours down a gravel road.',
  },
  {
    name: 'Pacbrake',
    category: 'Towing & hauling',
    image: '/images/sponsors/pacbrake.jpg',
    description: 'A full load of water, tools and camping gear adds up. Pacbrake makes suspension upgrades for trucks carrying that extra weight.',
  },
  {
    name: 'Black Rhino',
    category: 'Off-road wheels',
    image: '/images/sponsors/black-rhino.jpg',
    description: 'Black Rhino wheels carry the Ram from pavement to the rocky forest roads of British Columbia.',
  },
  {
    name: 'Crocodile Cloth',
    category: 'Camp cleanup',
    image: '/images/sponsors/crocodile-cloth.jpg',
    description: 'After a muddy recovery, Crocodile Cloth wipes help get the grime off our gear before it goes back in the truck.',
  },
  {
    name: 'Adrenaline Bumpers',
    category: 'Steel bumpers',
    image: '/images/sponsors/adrenaline-bumpers.jpg',
    description: 'Adrenaline builds custom steel bumpers that protect the truck on tight trails and rocky approaches.',
  },
  {
    name: 'RAM',
    category: 'Our adventure truck',
    image: '/images/sponsors/ram.jpg',
    description: 'The Ram 1500 is home base for Daryl, Cayden and Tosha, from weekend trips in BC to long drives across North America.',
  },
]

const sponsors = [
  { name: 'Auxbeam', category: 'Lighting', image: '' },
  { name: 'WeBoost', category: 'Connectivity', image: '/images/sponsors/weboost.png' },
  { name: 'Adams Off Road', category: 'Recovery', image: '/images/sponsors/adams-off-road.png' },
  { name: 'Renogy', category: 'Solar', image: '/images/sponsors/renogy.png' },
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
              Featured Sponsors
            </h1>
            <p className="font-body text-base text-brand-cream/60 mt-4 max-w-xl leading-relaxed">
              Meet the six partners behind our truck, our camp kitchen and the gear we bring along on BC’s backroads.
            </p>
          </FadeUp>
        </div>
      </section>

      <section aria-label="Featured sponsors" className="bg-brand-dark pb-16">
        <div className="max-w-7xl mx-auto px-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((partner) => (
            <article key={partner.name} className="rounded-xl overflow-hidden bg-brand-charcoal border border-brand-ash">
              <div className="relative h-48 bg-white">
                <SafeImage src={partner.image} alt="" fill sizes="192px" className="object-contain" />
              </div>
              <div className="p-6">
                <SectionLabel>{partner.category}</SectionLabel>
                <h2 className="font-display text-3xl uppercase text-brand-cream">{partner.name}</h2>
                <p className="mt-3 font-body text-brand-cream/80 leading-relaxed">{partner.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-pad bg-brand-charcoal">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-display text-4xl uppercase text-brand-cream mb-8">More Partners</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {sponsors.map((sponsor, i) => (
              <FadeUp key={sponsor.name} delay={(i % 5) * 0.06}>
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
