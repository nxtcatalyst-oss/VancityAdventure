'use client'

import { useEffect, useRef, useState } from 'react'

const stats = [
  { value: 650, suffix: '+', label: 'Filmed Journeys' },
  { value: 1.9, suffix: 'M', label: 'Views to Date' },
  { value: 6, suffix: '', label: 'Countries' },
  { value: 28, suffix: '', label: 'Brand Partners' },
  { value: 109, suffix: 'K', label: 'Subscribers' },
]

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const duration = 2000
          const steps = 60
          const increment = target / steps
          let current = 0
          const timer = setInterval(() => {
            current = Math.min(current + increment, target)
            setCount(current)
            if (current >= target) clearInterval(timer)
          }, duration / steps)
        }
      },
      { threshold: 0.5 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [target])

  return (
    <span ref={ref} className="font-display text-5xl md:text-6xl text-brand-orange leading-none">
      {count.toFixed(Number.isInteger(target) ? 0 : 1)}
      {suffix}
    </span>
  )
}

export default function StatsStrip() {
  return (
    <section className="bg-brand-charcoal border-y border-brand-ash py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center text-center gap-2 last:col-span-2 md:last:col-span-1">
              <Counter target={stat.value} suffix={stat.suffix} />
              <span className="font-body text-xs uppercase tracking-[0.2em] text-brand-smoke">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
