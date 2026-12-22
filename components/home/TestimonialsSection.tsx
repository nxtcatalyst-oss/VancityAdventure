'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import type { Testimonial } from '@/types'

const testimonials: Testimonial[] = [
  {
    quote: "Vancity Adventure is the real deal — a dad, his son, and their pug exploring BC and beyond in a Ram. No fake, just family, trails, and heart.",
    author: 'Rachel',
  },
  {
    quote: "Best family overlanding channel out there. Daryl and Cayden show you places most people never reach, and Tosha steals every scene.",
    author: 'Adam',
  },
  {
    quote: "If you love BC backroads, camping, and honest adventure, subscribe. Every episode feels like you're riding along with family.",
    author: 'Jason',
  },
  {
    quote: "Daryl doesn't quit — snow, rain, breakdowns, he keeps pushing. That's why Vancity Adventure inspires so many of us to get out there.",
    author: 'Bev',
  },
  {
    quote: "Authentic, cinematic, and Canadian through and through. Vancity Adventure makes you proud of BC and hungry for your next trip.",
    author: 'John',
  },
  {
    quote: "Daryl, Cayden, and Tosha's passion for exploration is infectious. Their videos always leave me inspired to get out and explore.",
    author: 'Jan',
  },
  {
    quote: "Thanks to Vancity, I have embraced a more adventurous lifestyle and created memories that will last a lifetime.",
    author: 'Cindi',
  },
  {
    quote: "Vancity Adventure has completely transformed the way I experience the great outdoors.",
    author: 'Dan',
  },
  {
    quote: "The best adventures start with unknown destinations. Adventure is just around the corner.",
    author: 'Karen',
  },
  {
    quote: "You have the best voice. You should be on radio. I wish you much success.",
    author: 'Traci',
  },
  {
    quote: "Thank you for sharing your adventures. I cannot always get out into nature myself. Your videos bring the wilderness to me.",
    author: 'Edna',
  },
]

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const next = useCallback(() => {
    setDirection(1)
    setIndex((i) => (i + 1) % testimonials.length)
  }, [])

  const prev = useCallback(() => {
    setDirection(-1)
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [next])

  const current = testimonials[index]

  return (
    <section className="section-pad grain bg-brand-dark relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,82,10,0.04),transparent_70%)]" />

      <div className="max-w-4xl mx-auto px-6 relative z-[2]">
        <div className="text-center mb-12">
          <SectionLabel>From the Community</SectionLabel>
          <h2 className="font-display text-display text-brand-cream uppercase">
            What People Say
          </h2>
        </div>

        <div className="relative min-h-[220px] flex items-center justify-center">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -60 }}
              transition={{ duration: 0.45, ease: 'easeInOut' }}
              className="text-center px-4 md:px-12"
            >
              {/* Opening quote mark */}
              <span
                className="font-display text-[120px] leading-none text-brand-orange/30 block -mb-10 select-none"
                aria-hidden="true"
              >
                &ldquo;
              </span>

              <p className="font-body text-lg md:text-2xl italic text-brand-cream leading-relaxed mb-6">
                {current.quote}
              </p>

              <p className="font-body text-sm uppercase tracking-[0.25em] text-brand-orange">
                {current.author}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mt-10">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="w-10 h-10 rounded-full border border-brand-ash text-brand-cream hover:border-brand-orange hover:text-brand-orange transition-colors flex items-center justify-center"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > index ? 1 : -1)
                  setIndex(i)
                }}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? 'bg-brand-orange w-6' : 'bg-brand-ash w-1.5'
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            aria-label="Next testimonial"
            className="w-10 h-10 rounded-full border border-brand-ash text-brand-cream hover:border-brand-orange hover:text-brand-orange transition-colors flex items-center justify-center"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}
