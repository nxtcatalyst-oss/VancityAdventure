'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Youtube, Menu, X } from 'lucide-react'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/adventures', label: 'Adventures' },
  { href: '/our-build', label: 'Our Build' },
  { href: '/community', label: 'Community' },
  { href: '/sponsors', label: 'Sponsors' },
  { href: '/shop', label: 'Shop' },
]

const socialLinks = [
  { href: 'https://www.youtube.com/@VancityAdventure', label: 'YouTube' },
  { href: 'https://www.instagram.com/vancityadventure', label: 'Instagram' },
  { href: 'https://www.facebook.com/vancityadventure', label: 'Facebook' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const closeMobile = () => setMobileOpen(false)

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 h-[72px] transition-all duration-300 ${
          scrolled
            ? 'bg-brand-charcoal/95 backdrop-blur-md shadow-lg'
            : 'bg-gradient-to-b from-black/60 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between gap-8">
          {/* Logo */}
          <Link href="/" className="shrink-0" onClick={closeMobile} aria-label="Vancity Adventure">
            <Image
              src="/logo.png?v=2"
              alt="Vancity Adventure"
              width={219}
              height={146}
              className="h-14 w-auto"
              priority
            />
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden lg:flex items-center gap-4 xl:gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`relative whitespace-nowrap font-body text-xs xl:text-sm uppercase tracking-[0.12em] group transition-colors duration-200 ${
                      isActive ? 'text-brand-orange' : 'text-brand-cream hover:text-brand-orange'
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute -bottom-1 left-0 h-[2px] bg-brand-orange transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* Right side */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="https://www.youtube.com/@VancityAdventure"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:flex items-center gap-2 bg-brand-orange text-brand-cream px-5 py-2 rounded font-body text-sm uppercase tracking-widest hover:scale-[1.03] hover:shadow-orange-glow-sm transition-all duration-200"
            >
              <Youtube size={16} />
              Watch
            </a>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden text-brand-cream p-2 rounded hover:text-brand-orange transition-colors"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile full-screen overlay */}
      <div
        className={`fixed inset-0 z-40 bg-brand-dark flex flex-col transition-all duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col h-full pt-[88px] px-8 pb-12">
          <ul className="flex flex-col gap-6 flex-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={closeMobile}
                  className={`font-display text-[48px] leading-none tracking-wider transition-colors duration-200 ${
                    pathname === link.href
                      ? 'text-brand-orange'
                      : 'text-brand-cream hover:text-brand-orange'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="space-y-4">
            <a
              href="https://www.youtube.com/@VancityAdventure"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMobile}
              className="flex items-center justify-center gap-3 bg-brand-orange text-brand-cream py-4 rounded font-body uppercase tracking-widest text-sm"
            >
              <Youtube size={20} />
              Watch on YouTube
            </a>
            <div className="flex justify-center gap-6">
              {socialLinks.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-xs uppercase tracking-widest text-brand-smoke hover:text-brand-orange transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
