'use client'

import { useState } from 'react'
import { Mail, Instagram, Youtube } from 'lucide-react'
import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    // Wire up to Resend or another service when ready
    await new Promise((r) => setTimeout(r, 1000))
    setStatus('success')
  }

  return (
    <>
      <section className="pt-[140px] pb-20 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp>
            <SectionLabel>Get in Touch</SectionLabel>
            <h1 className="font-display text-display text-brand-cream uppercase">Contact Us</h1>
          </FadeUp>
        </div>
      </section>

      <section className="pb-[var(--section-pad)] bg-brand-dark">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Info */}
            <FadeUp>
              <div className="space-y-8">
                <div>
                  <h2 className="font-display text-3xl text-brand-cream uppercase mb-4">
                    Let&apos;s Connect
                  </h2>
                  <p className="font-body text-base text-brand-cream/70 leading-relaxed">
                    Sponsorship inquiries, media requests, collaboration ideas, or just want to say hi. We read everything and respond to most.
                  </p>
                </div>

                <div className="space-y-4">
                  <a
                    href="mailto:info@vancityadventure.ca"
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-full bg-brand-charcoal group-hover:bg-brand-orange transition-colors flex items-center justify-center">
                      <Mail size={20} className="text-brand-orange group-hover:text-brand-cream transition-colors" />
                    </div>
                    <div>
                      <p className="font-body text-xs uppercase tracking-widest text-brand-smoke">Email</p>
                      <p className="font-body text-sm text-brand-cream group-hover:text-brand-orange transition-colors">
                        info@vancityadventure.ca
                      </p>
                    </div>
                  </a>

                  <a
                    href="https://www.instagram.com/vancityadventure"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-full bg-brand-charcoal group-hover:bg-brand-orange transition-colors flex items-center justify-center">
                      <Instagram size={20} className="text-brand-orange group-hover:text-brand-cream transition-colors" />
                    </div>
                    <div>
                      <p className="font-body text-xs uppercase tracking-widest text-brand-smoke">Instagram</p>
                      <p className="font-body text-sm text-brand-cream group-hover:text-brand-orange transition-colors">
                        @vancityadventure
                      </p>
                    </div>
                  </a>

                  <a
                    href="https://www.youtube.com/@VancityAdventure"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-full bg-brand-charcoal group-hover:bg-brand-orange transition-colors flex items-center justify-center">
                      <Youtube size={20} className="text-brand-orange group-hover:text-brand-cream transition-colors" />
                    </div>
                    <div>
                      <p className="font-body text-xs uppercase tracking-widest text-brand-smoke">YouTube</p>
                      <p className="font-body text-sm text-brand-cream group-hover:text-brand-orange transition-colors">
                        @VancityAdventure
                      </p>
                    </div>
                  </a>
                </div>

                <div className="bg-brand-charcoal rounded-xl p-6 border border-brand-ash">
                  <p className="font-body text-sm text-brand-smoke leading-relaxed">
                    <span className="text-brand-orange font-semibold">Sponsorships:</span> We partner with brands we actually use on the trail. If you want to reach an engaged overlanding audience, reach out at{' '}
                    <a href="mailto:sponsors@vancityadventure.ca" className="text-brand-orange hover:underline">
                      sponsors@vancityadventure.ca
                    </a>
                  </p>
                </div>
              </div>
            </FadeUp>

            {/* Contact form */}
            <FadeUp delay={0.15}>
              {status === 'success' ? (
                <div className="bg-brand-charcoal rounded-2xl p-10 border border-brand-orange/30 text-center space-y-4">
                  <p className="font-display text-4xl text-brand-orange">Message Sent.</p>
                  <p className="font-body text-sm text-brand-cream/70">
                    We will get back to you within 2 business days.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-brand-charcoal rounded-2xl p-8 border border-brand-ash space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="font-body text-xs uppercase tracking-widest text-brand-smoke block mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full bg-brand-dark border border-brand-ash text-brand-cream font-body text-sm px-4 py-3 rounded placeholder:text-brand-smoke/50 focus:outline-none focus:border-brand-orange transition-colors"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="font-body text-xs uppercase tracking-widest text-brand-smoke block mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full bg-brand-dark border border-brand-ash text-brand-cream font-body text-sm px-4 py-3 rounded placeholder:text-brand-smoke/50 focus:outline-none focus:border-brand-orange transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="font-body text-xs uppercase tracking-widest text-brand-smoke block mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full bg-brand-dark border border-brand-ash text-brand-cream font-body text-sm px-4 py-3 rounded placeholder:text-brand-smoke/50 focus:outline-none focus:border-brand-orange transition-colors"
                      placeholder="What is this about?"
                    />
                  </div>
                  <div>
                    <label className="font-body text-xs uppercase tracking-widest text-brand-smoke block mb-2">
                      Message
                    </label>
                    <textarea
                      required
                      rows={6}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-brand-dark border border-brand-ash text-brand-cream font-body text-sm px-4 py-3 rounded placeholder:text-brand-smoke/50 focus:outline-none focus:border-brand-orange transition-colors resize-none"
                      placeholder="Tell us what is on your mind..."
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full bg-brand-orange text-brand-cream font-display text-xl uppercase tracking-wider py-4 rounded hover:bg-brand-orange/90 hover:scale-[1.02] hover:shadow-orange-glow-sm transition-all duration-200 disabled:opacity-60"
                  >
                    {status === 'loading' ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </FadeUp>
          </div>
        </div>
      </section>
    </>
  )
}
