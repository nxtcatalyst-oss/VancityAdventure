'use client'

import Link from 'next/link'
import Image from 'next/image'

const exploreLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/adventures', label: 'Adventures' },
  { href: '/our-build', label: 'Our Build' },
  { href: '/blog', label: 'Blog' },
]

const connectLinks = [
  { href: '/community', label: 'Community' },
  { href: '/sponsors', label: 'Sponsors' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
]

const supportLinks = [
  { href: 'https://patreon.com/vancityadventure', label: 'Join on Patreon', external: true },
  { href: '/shop', label: 'Shop Merch' },
  { href: 'https://www.youtube.com/@VancityAdventure/join', label: 'YouTube Members', external: true },
]

// SVG social icons
const socialIcons = [
  {
    href: 'https://www.youtube.com/@VancityAdventure',
    label: 'YouTube',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M23 7s-.3-2-1.2-2.8c-1.1-1.2-2.4-1.2-3-1.3C16.2 2.8 12 2.8 12 2.8s-4.2 0-6.8.1c-.6.1-1.9.1-3 1.3C1.3 5 1 7 1 7S.7 9.1.7 11.3v2c0 2.1.3 4.2.3 4.2s.3 2 1.2 2.8c1.1 1.2 2.6 1.1 3.3 1.2C7.3 21.6 12 21.7 12 21.7s4.2 0 6.8-.2c.6-.1 1.9-.1 3-1.2.9-.8 1.2-2.8 1.2-2.8s.3-2.1.3-4.2v-2C23.3 9.1 23 7 23 7zm-13.5 8.5V8.8l8.1 3.4-8.1 3.3z" />
      </svg>
    ),
  },
  {
    href: 'https://www.instagram.com/vancityadventure',
    label: 'Instagram',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="w-5 h-5">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" strokeWidth="0" />
      </svg>
    ),
  },
  {
    href: 'https://www.facebook.com/vancityadventure',
    label: 'Facebook',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
      </svg>
    ),
  },
  {
    href: 'https://www.tiktok.com/@vancityadventure',
    label: 'TikTok',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z" />
      </svg>
    ),
  },
  {
    href: 'https://www.pinterest.com/vancityadventure',
    label: 'Pinterest',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 0C5.4 0 0 5.4 0 12c0 5.1 3.2 9.5 7.7 11.3-.1-.9-.2-2.3.1-3.3.3-1 1.9-8.2 1.9-8.2s-.5-1-.5-2.4c0-2.3 1.3-4 3.3-4 1.5 0 2.3 1.1 2.3 2.5 0 1.5-.9 3.7-1.4 5.8-.4 1.7.8 3.1 2.5 3.1 3 0 5-3.2 5-7.7 0-4-2.9-6.9-7.1-6.9-4.8 0-7.6 3.6-7.6 7.3 0 1.4.5 3 1.3 3.8.1.2.2.4.1.5-.1.6-.4 1.7-.5 2-.1.3-.3.4-.6.2-2.2-1-3.6-4.3-3.6-7 0-5.7 4.1-10.9 11.9-10.9 6.2 0 11.1 4.4 11.1 10.4 0 6.1-3.9 11-9.2 11-1.8 0-3.5-.9-4.1-2l-1.1 4.2c-.4 1.5-1.5 3.4-2.2 4.6.9.3 1.8.4 2.7.4 6.6 0 12-5.4 12-12S18.6 0 12 0z" />
      </svg>
    ),
  },
  {
    href: 'https://www.reddit.com/r/vancityadventure',
    label: 'Reddit',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <circle cx="12" cy="12" r="10" />
        <path fill="var(--brand-charcoal)" d="M20.94 12.3a1.5 1.5 0 00-1.5-1.5c-.37 0-.71.14-.97.36A7.3 7.3 0 0015 9.9l.72-3.4 2.35.5a1.1 1.1 0 102.15-.3L17 6.2a.3.3 0 00-.35.22l-.8 3.76a7.28 7.28 0 00-3.32-.78 7.28 7.28 0 00-3.32.78l-.8-3.76A.3.3 0 008.06 6.2L5.78 6.7a1.1 1.1 0 10.1.55l2.35-.5.72 3.4A7.3 7.3 0 005.53 11.16a1.5 1.5 0 10-.25 2.5 2.9 2.9 0 000 .34c0 2.8 3.34 5.07 7.44 5.07s7.44-2.27 7.44-5.07c0-.12 0-.23-.01-.34a1.5 1.5 0 00.79-2.4zM9 13.5a1 1 0 110-2 1 1 0 010 2zm5.6 2.6a3.7 3.7 0 01-2.6.9 3.7 3.7 0 01-2.6-.9.3.3 0 01.42-.42 3.1 3.1 0 002.18.72 3.1 3.1 0 002.18-.72.3.3 0 01.42.42zm-.6-1.6a1 1 0 110-2 1 1 0 010 2z" />
      </svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer className="bg-brand-charcoal border-t border-brand-ash">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <Link href="/" aria-label="Vancity Adventure">
              <Image
                src="/logo.png?v=2"
                alt="Vancity Adventure"
                width={201}
                height={134}
                className="h-12 w-auto"
              />
            </Link>
            <p className="font-body text-sm text-brand-smoke leading-relaxed mt-3">
              Built on passion. Driven by family. Fueled by adventure.
            </p>
            <div className="flex items-center gap-4 pt-2">
              {socialIcons.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="text-brand-smoke hover:text-brand-orange transition-colors duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Explore */}
          <div>
            <h4 className="font-display text-xl text-brand-cream tracking-wider mb-5">Explore</h4>
            <ul className="space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-brand-smoke hover:text-brand-orange transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Connect */}
          <div>
            <h4 className="font-display text-xl text-brand-cream tracking-wider mb-5">Connect</h4>
            <ul className="space-y-3">
              {connectLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-brand-smoke hover:text-brand-orange transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Support + mini newsletter */}
          <div>
            <h4 className="font-display text-xl text-brand-cream tracking-wider mb-5">Support</h4>
            <ul className="space-y-3 mb-6">
              {supportLinks.map((link) => (
                <li key={link.href}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-sm text-brand-smoke hover:text-brand-orange transition-colors duration-200 inline-flex items-center gap-1"
                    >
                      {link.label}
                      <span className="text-brand-orange text-xs">↗</span>
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="font-body text-sm text-brand-smoke hover:text-brand-orange transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            {/* Mini newsletter */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2"
              aria-label="Newsletter signup"
            >
              <input
                type="email"
                placeholder="your@email.com"
                required
                className="flex-1 bg-brand-ash border border-brand-ash text-brand-cream font-body text-sm px-3 py-2 rounded placeholder:text-brand-smoke focus:outline-none focus:border-brand-orange transition-colors"
              />
              <button
                type="submit"
                className="bg-brand-orange text-brand-cream font-display text-lg px-4 py-2 rounded hover:bg-brand-orange/90 transition-colors"
              >
                Go
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-brand-ash">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-brand-smoke">
            Copyright &copy; {new Date().getFullYear()} Vancity Adventure Films Inc. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="/legal"
              className="font-body text-xs text-brand-smoke hover:text-brand-orange transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/legal"
              className="font-body text-xs text-brand-smoke hover:text-brand-orange transition-colors"
            >
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
