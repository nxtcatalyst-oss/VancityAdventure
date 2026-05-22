import type { Metadata } from 'next'
import FadeUp from '@/components/ui/FadeUp'

export const metadata: Metadata = {
  title: 'Privacy Policy & Terms',
  description: 'Vancity Adventure legal information, privacy policy, and terms of use.',
}

export default function LegalPage() {
  return (
    <section className="pt-[140px] pb-[var(--section-pad)] bg-brand-dark">
      <div className="max-w-3xl mx-auto px-6">
        <FadeUp>
          <h1 className="font-display text-display text-brand-cream uppercase mb-12">Legal</h1>

          <div className="space-y-10 font-body text-sm text-brand-cream/70 leading-relaxed">
            <div>
              <h2 className="font-display text-2xl text-brand-cream uppercase mb-4">Privacy Policy</h2>
              <p>Vancity Adventure Films Inc. collects only the information you provide directly (email address for newsletter). We do not sell or share your data with third parties. Newsletter emails are processed via Resend and subscriber records are stored in Supabase.</p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-brand-cream uppercase mb-4">Terms of Use</h2>
              <p>All video content on this site and our YouTube channel is owned by Vancity Adventure Films Inc. Reproduction without written permission is prohibited. Affiliate links may appear in product recommendations. Using this site means you accept these terms.</p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-brand-cream uppercase mb-4">Cookies</h2>
              <p>This site uses minimal cookies to improve your experience. No advertising or tracking cookies are set without your consent. You can clear cookies at any time via your browser settings.</p>
            </div>

            <p className="text-brand-smoke text-xs">
              Last updated: May 2026. Questions? Email{' '}
              <a href="mailto:info@vancityadventure.ca" className="text-brand-orange hover:underline">
                info@vancityadventure.ca
              </a>
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
