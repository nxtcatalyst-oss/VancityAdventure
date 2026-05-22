import type { Metadata } from 'next'
import { Check, Mail } from 'lucide-react'
import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'

export const metadata: Metadata = {
  title: 'Video & Design Services',
  description: 'Professional video production and design services from Vancity Adventure. Drone video, full production packages, logo design, and web design.',
}

const videoPackages = [
  {
    name: 'Drone Video Package',
    price: '$550 – $2,000',
    features: [
      'FAA/TC certified drone pilot',
      'Up to 4 hours of aerial coverage',
      'Edited highlight reel (60–90 sec)',
      'Raw footage delivery',
      '4K resolution',
    ],
  },
  {
    name: 'Standard Video',
    price: '$2,500 – $3,500',
    features: [
      'Full day of ground + aerial filming',
      'Professional audio capture',
      '3–5 minute edited video',
      'Color grading and grade',
      'Drone footage included',
    ],
    featured: true,
  },
  {
    name: 'Full Production',
    price: '$3,500 – $7,000',
    features: [
      'Multi-day shoot',
      'Script and concept development',
      'Professional crew',
      'Full post-production',
      'Social media cut-downs',
    ],
  },
  {
    name: 'Custom Package',
    price: '$10,000+',
    features: [
      'Everything in Full Production',
      'Dedicated project manager',
      'Multiple locations',
      'Brand integration strategy',
      'Long-form documentary style',
    ],
  },
]

const designPackages = [
  { name: 'Logo Design', price: '$350+' },
  { name: 'Sticker Design', price: '$150' },
  { name: 'Website Design', price: '$3,500+' },
  { name: 'Complete Package', price: '$4,000+' },
]

export default function ServicesPage() {
  return (
    <>
      <section className="pt-[140px] pb-16 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp>
            <SectionLabel>Professional Services</SectionLabel>
            <h1 className="font-display text-display text-brand-cream uppercase">
              Video &amp; Design
            </h1>
            <p className="font-body text-base text-brand-cream/60 mt-4 max-w-xl leading-relaxed">
              Five years of content creation has built a team and a toolkit. If you need cinematic video or sharp design work, we can help.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Video packages */}
      <section className="section-pad bg-brand-charcoal">
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp className="mb-12">
            <SectionLabel>Video Production</SectionLabel>
            <h2 className="font-display text-display text-brand-cream uppercase">
              Production Packages
            </h2>
          </FadeUp>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {videoPackages.map((pkg, i) => (
              <FadeUp key={pkg.name} delay={i * 0.08}>
                <div
                  className={`relative flex flex-col h-full rounded-xl border p-7 transition-all duration-300 ${
                    pkg.featured
                      ? 'border-brand-orange bg-brand-dark shadow-orange-glow'
                      : 'border-brand-ash bg-brand-dark hover:border-brand-orange/50'
                  }`}
                >
                  {pkg.featured && (
                    <span className="absolute -top-3 left-6 bg-brand-orange text-brand-cream font-body text-xs uppercase tracking-widest px-3 py-1 rounded-full">
                      Popular
                    </span>
                  )}
                  <div className="mb-6">
                    <h3 className="font-display text-2xl text-brand-cream uppercase tracking-wider mb-2">
                      {pkg.name}
                    </h3>
                    <p className="font-display text-3xl text-brand-orange">{pkg.price}</p>
                  </div>
                  <ul className="space-y-3 flex-1 mb-8">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <Check size={14} className="text-brand-orange shrink-0 mt-1" />
                        <span className="font-body text-sm text-brand-cream/70">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="mailto:info@vancityadventure.ca"
                    className={`block text-center font-body text-sm uppercase tracking-widest py-3 rounded transition-all duration-200 hover:scale-[1.03] ${
                      pkg.featured
                        ? 'bg-brand-orange text-brand-cream hover:bg-brand-orange/90 hover:shadow-orange-glow-sm'
                        : 'border border-brand-ash text-brand-cream hover:border-brand-orange hover:text-brand-orange'
                    }`}
                  >
                    Get a Quote
                  </a>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Design packages */}
      <section className="section-pad bg-brand-dark">
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp className="mb-12">
            <SectionLabel>Design Services</SectionLabel>
            <h2 className="font-display text-display text-brand-cream uppercase">
              Design Work
            </h2>
          </FadeUp>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {designPackages.map((pkg, i) => (
              <FadeUp key={pkg.name} delay={i * 0.08}>
                <div className="bg-brand-charcoal border border-brand-ash rounded-xl p-7 hover:border-brand-orange/50 transition-all duration-300 group">
                  <h3 className="font-display text-2xl text-brand-cream uppercase tracking-wider mb-3">
                    {pkg.name}
                  </h3>
                  <p className="font-display text-3xl text-brand-orange mb-6">{pkg.price}</p>
                  <a
                    href="mailto:info@vancityadventure.ca"
                    className="inline-flex items-center gap-2 font-body text-xs uppercase tracking-widest text-brand-smoke group-hover:text-brand-orange transition-colors"
                  >
                    <Mail size={12} />
                    Inquire
                  </a>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
