'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Video, Map, ExternalLink } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import FadeUp from '@/components/ui/FadeUp'

const perks = [
  { icon: <Video size={18} />, label: 'Early video access' },
  { icon: <MapPin size={18} />, label: 'Exclusive trail reports' },
  { icon: <Map size={18} />, label: 'Free merch for Patreon members' },
]

export default function CommunityCtaSection() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setStatus('loading')
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()

      if (res.ok) {
        setStatus('success')
        setMessage("You're in. See you on the trail.")
        setEmail('')
      } else {
        setStatus('error')
        setMessage(data.error || 'Something went wrong. Try again.')
      }
    } catch {
      setStatus('error')
      setMessage('Something went wrong. Try again.')
    }
  }

  return (
    <section className="section-pad topo-overlay bg-brand-charcoal relative">
      <div className="relative z-[2] max-w-2xl mx-auto px-6 text-center">
        <FadeUp>
          <SectionLabel>Join the Crew</SectionLabel>
          <h2 className="font-display text-display text-brand-cream uppercase mb-4">
            Join the Adventure Crew
          </h2>
          <p className="font-body text-base text-brand-cream/70 mb-10 leading-relaxed">
            Get trail reports, gear reviews, and early access to new videos straight to your inbox. No spam. Just adventure.
          </p>
        </FadeUp>

        <FadeUp delay={0.1}>
          {status === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-brand-dark border border-brand-orange/30 rounded-xl p-8"
            >
              <p className="font-display text-3xl text-brand-orange mb-2">You&apos;re In.</p>
              <p className="font-body text-sm text-brand-cream/70">{message}</p>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 bg-brand-dark border border-brand-ash text-brand-cream font-body text-sm px-4 py-3 rounded placeholder:text-brand-smoke focus:outline-none focus:border-brand-orange transition-colors"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="bg-brand-orange text-brand-cream font-display text-xl uppercase tracking-wider px-8 py-3 rounded hover:bg-brand-orange/90 hover:scale-[1.03] hover:shadow-orange-glow-sm transition-all duration-200 disabled:opacity-60 whitespace-nowrap"
              >
                {status === 'loading' ? 'Sending...' : 'Count Me In'}
              </button>
            </form>
          )}

          {status === 'error' && (
            <p className="font-body text-sm text-red-400 mt-3">{message}</p>
          )}
        </FadeUp>

        {/* Perks */}
        <FadeUp delay={0.2}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-8">
            {perks.map((perk) => (
              <div key={perk.label} className="flex items-center gap-2 text-brand-cream/60">
                <span className="text-brand-orange">{perk.icon}</span>
                <span className="font-body text-sm">{perk.label}</span>
              </div>
            ))}
          </div>
        </FadeUp>

        <FadeUp delay={0.25}>
          <a
            href="https://patreon.com/vancityadventure"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-body text-sm text-brand-cream/50 hover:text-brand-orange transition-colors mt-6"
          >
            Already a member? Join us on Patreon
            <ExternalLink size={12} />
          </a>
        </FadeUp>
      </div>
    </section>
  )
}
