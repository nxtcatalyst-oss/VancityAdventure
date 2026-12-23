'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import Link from 'next/link'

export default function HeroSection() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grain">
      {/* Video background */}
      <div className="absolute inset-0 z-0">
        {/* Fallback gradient shown before video loads */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#1a1208] to-[#0A0A0A]" />
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-[64%_center] md:object-center"
          poster="/videos/VanCity-River.jpg"
          aria-hidden="true"
        >
          <source src="/videos/VanCity-River.mp4" type="video/mp4" media="(prefers-reduced-motion: no-preference)" />
        </video>
      </div>

      {/* Dark gradient overlay from bottom */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-brand-dark/25 via-brand-dark/40 to-transparent" />

      {/* Orange glow behind hero text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-brand-orange/10 blur-[120px] z-[1]" />

      {/* Content */}
      <div className="relative z-[2] container max-w-5xl mx-auto px-6 pt-[72px] text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
        >
          <span className="inline-block font-body text-xs uppercase tracking-[0.3em] text-brand-orange mb-6">
            Vancouver, BC &bull; Overlanding &bull; Content Creators
          </span>
        </motion.div>

        <motion.h1
          className="font-display text-hero text-brand-cream uppercase leading-none mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.25 }}
        >
          Overlanding
          <br />
          <span className="text-brand-orange">Together</span>
        </motion.h1>

        <motion.p
          className="font-body text-lg md:text-xl text-brand-cream/80 max-w-md mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.4 }}
        >
          A father, his son, a pug, and an open road. Real stories from the Canadian wilderness and beyond.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.55 }}
        >
          <motion.a
            href="https://www.youtube.com/@VancityAdventure"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-brand-orange text-brand-cream font-body text-sm uppercase tracking-widest px-8 py-4 rounded hover:bg-brand-orange/90 transition-colors animate-glow-pulse"
            whileHover={{ scale: 1.03 }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px] shrink-0">
                <path d="M23 7s-.3-2-1.2-2.8c-1.1-1.2-2.4-1.2-3-1.3C16.2 2.8 12 2.8 12 2.8s-4.2 0-6.8.1c-.6.1-1.9.1-3 1.3C1.3 5 1 7 1 7S.7 9.1.7 11.3v2c0 2.1.3 4.2.3 4.2s.3 2 1.2 2.8c1.1 1.2 2.6 1.1 3.3 1.2C7.3 21.6 12 21.7 12 21.7s4.2 0 6.8-.2c.6-.1 1.9-.1 3-1.2.9-.8 1.2-2.8 1.2-2.8s.3-2.1.3-4.2v-2C23.3 9.1 23 7 23 7zm-13.5 8.5V8.8l8.1 3.4-8.1 3.3z" />
              </svg>
            Watch on YouTube
          </motion.a>
          <motion.div whileHover={{ scale: 1.03 }}>
            <Link
              href="/about"
              className="inline-flex items-center gap-3 border border-brand-cream text-brand-cream font-body text-sm uppercase tracking-widest px-8 py-4 rounded hover:bg-brand-cream/10 transition-colors"
            >
              Explore Our Story
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-[2] flex flex-col items-center gap-1 transition-opacity duration-300 ${
          scrolled ? 'opacity-0' : 'opacity-100'
        }`}
        initial={{ opacity: 0 }}
        animate={{ opacity: scrolled ? 0 : 1 }}
        transition={{ delay: 1.2 }}
      >
        <span className="font-body text-xs uppercase tracking-[0.2em] text-brand-cream/50">Scroll</span>
        <ChevronDown size={20} className="text-brand-cream/50 animate-bounce-down" />
      </motion.div>
    </section>
  )
}
