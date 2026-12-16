import type { Metadata } from 'next'
import { ExternalLink, CheckCircle, Calendar } from 'lucide-react'
import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'
import CommunityCtaSection from '@/components/home/CommunityCtaSection'

export const metadata: Metadata = {
  title: 'Community',
  description: 'Join the Vancity Adventure community on Patreon, attend events, and enter contests.',
}

const patreonPerks = [
  'Early access to every video before it goes public',
  'Exclusive trail reports and route files',
  'Behind-the-scenes content and bloopers',
  'Free merch drops for top-tier members',
  'Monthly Q&A with Daryl and Cayden',
  'Your name in the video credits',
]

export default function CommunityPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-[140px] pb-20 bg-brand-dark topo-overlay relative">
        <div className="relative z-[2] max-w-7xl mx-auto px-6">
          <FadeUp>
            <SectionLabel>The Crew</SectionLabel>
            <h1 className="font-display text-hero text-brand-cream uppercase leading-none">
              Join the
              <br />
              <span className="text-brand-orange">Adventure</span>
            </h1>
            <p className="font-body text-lg text-brand-cream/60 mt-6 max-w-xl leading-relaxed">
              This community is built by people who would rather be on a trail than on a couch. Welcome.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Patreon CTA */}
      <section className="section-pad bg-brand-charcoal">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeUp>
              <SectionLabel>Support the Channel</SectionLabel>
              <h2 className="font-display text-display text-brand-cream uppercase mb-6">
                Become a Patron
              </h2>
              <p className="font-body text-base text-brand-cream/70 leading-relaxed mb-8">
                Patreon members make the adventures possible. Join us and get exclusive access to the full Vancity experience, not just the highlight reel.
              </p>
              <ul className="space-y-3 mb-8">
                {patreonPerks.map((perk) => (
                  <li key={perk} className="flex items-start gap-3">
                    <CheckCircle size={18} className="text-brand-orange shrink-0 mt-0.5" />
                    <span className="font-body text-sm text-brand-cream/75">{perk}</span>
                  </li>
                ))}
              </ul>
              <a
                href="https://patreon.com/vancityadventure"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-brand-orange text-brand-cream font-body text-sm uppercase tracking-widest px-8 py-4 rounded hover:scale-[1.03] hover:shadow-orange-glow-sm transition-all duration-200"
              >
                Join on Patreon
                <ExternalLink size={14} />
              </a>
            </FadeUp>

            <FadeUp delay={0.15}>
              <div className="bg-brand-dark rounded-2xl p-8 border border-brand-ash space-y-6">
                <div className="text-center pb-6 border-b border-brand-ash">
                  <p className="font-display text-5xl text-brand-orange">14</p>
                  <p className="font-body text-xs uppercase tracking-widest text-brand-smoke mt-1">
                    Brand Partners Trust Us
                  </p>
                </div>
                <div className="text-center pb-6 border-b border-brand-ash">
                  <p className="font-display text-5xl text-brand-orange">500K+</p>
                  <p className="font-body text-xs uppercase tracking-widest text-brand-smoke mt-1">
                    Views Across All Platforms
                  </p>
                </div>
                <div className="text-center">
                  <p className="font-display text-5xl text-brand-orange">200+</p>
                  <p className="font-body text-xs uppercase tracking-widest text-brand-smoke mt-1">
                    Adventures Documented
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="section-pad bg-brand-dark">
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp className="mb-12">
            <SectionLabel>Get Together</SectionLabel>
            <h2 className="font-display text-display text-brand-cream uppercase">
              Upcoming Events
            </h2>
          </FadeUp>

          <FadeUp>
            <div className="bg-brand-charcoal border border-brand-ash rounded-xl p-10 text-center">
              <Calendar size={40} className="text-brand-smoke mx-auto mb-4" />
              <h3 className="font-display text-2xl text-brand-cream uppercase mb-3">
                Events Coming Soon
              </h3>
              <p className="font-body text-sm text-brand-smoke max-w-md mx-auto">
                Follow us on Instagram and YouTube to be the first to know when we announce meetups, trail rides, and community gatherings.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                <a
                  href="https://www.instagram.com/vancityadventure"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-brand-orange text-brand-cream font-body text-sm uppercase tracking-widest px-6 py-3 rounded hover:scale-[1.03] transition-all duration-200"
                >
                  Follow on Instagram
                </a>
                <a
                  href="https://www.youtube.com/@VancityAdventure"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-brand-cream text-brand-cream font-body text-sm uppercase tracking-widest px-6 py-3 rounded hover:bg-brand-cream/10 transition-all duration-200"
                >
                  Subscribe on YouTube
                </a>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <CommunityCtaSection />
    </>
  )
}
