import type { Metadata } from 'next'
import { BookOpen } from 'lucide-react'
import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Trail reports, gear reviews, and overlanding stories from the Vancity Adventure crew.',
}

export default function BlogPage() {
  return (
    <>
      <section className="pt-[140px] pb-16 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp>
            <SectionLabel>Stories</SectionLabel>
            <h1 className="font-display text-display text-brand-cream uppercase">
              The Blog
            </h1>
          </FadeUp>
        </div>
      </section>

      <section className="section-pad bg-brand-dark">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <FadeUp>
            <div className="bg-brand-charcoal border border-brand-ash rounded-2xl p-14 space-y-5">
              <BookOpen size={48} className="text-brand-smoke mx-auto" />
              <h2 className="font-display text-3xl text-brand-cream uppercase">
                Blog Coming Soon
              </h2>
              <p className="font-body text-sm text-brand-smoke max-w-sm mx-auto leading-relaxed">
                Trail reports, gear breakdowns, and stories from the road are on the way. Subscribe to the newsletter to get notified when we publish.
              </p>
              <a
                href="/#community"
                className="inline-flex items-center gap-2 bg-brand-orange text-brand-cream font-body text-sm uppercase tracking-widest px-8 py-3 rounded hover:scale-[1.03] hover:shadow-orange-glow-sm transition-all duration-200"
              >
                Get Notified
              </a>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  )
}
