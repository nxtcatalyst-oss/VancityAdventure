'use client'

import Image from 'next/image'
import Link from 'next/link'
import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'

export default function OverlandingSection() {
  return (
    <section className="min-h-[600px] grid lg:grid-cols-2">
      {/* Left: landscape photo */}
      <div className="relative min-h-[400px] lg:min-h-full bg-brand-ash overflow-hidden">
        <Image
          src="/images/backgrounds/bc-wilderness.jpg"
          alt="BC wilderness landscape showing rugged mountain terrain"
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
          onError={(e) => {
            ;(e.target as HTMLImageElement).style.display = 'none'
          }}
        />
        {/* Placeholder gradient when image is missing */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1208] via-[#0d1a0d] to-[#0A0A0A] -z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,105,20,0.2),transparent_70%)] -z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-brand-dark lg:block hidden -z-10" />
      </div>

      {/* Right: dark background with text */}
      <FadeUp className="flex items-center bg-brand-dark px-8 py-16 lg:px-16">
        <div className="space-y-6 max-w-lg">
          <SectionLabel>The Lifestyle</SectionLabel>

          <h2 className="font-display text-display text-brand-cream uppercase">
            Not a Trip.
            <br />
            <span className="text-brand-orange">A Mindset.</span>
          </h2>

          <div className="space-y-4 font-body text-base text-brand-cream/75 leading-relaxed">
            <p>
              Overlanding is not a vacation. It is loading up a capable vehicle, pointing it toward somewhere most people never reach, and figuring it out as you go.
            </p>
            <p>
              No resort. No concierge. No cell signal. Just you, your crew, and the trail ahead.
            </p>
            <p>
              At Vancity Adventure, we have been doing this since 2020. We started with a beat-up RAM 1500 and a GoPro. We now have a fully built rig, a loyal audience, and hundreds of hours of documented exploration across Canada, the USA, Mexico, and beyond.
            </p>
          </div>

          <Link
            href="/adventures"
            className="inline-flex items-center gap-2 border border-brand-orange text-brand-orange font-body text-sm uppercase tracking-widest px-7 py-3 rounded hover:bg-brand-orange hover:text-brand-cream transition-all duration-200 hover:scale-[1.03]"
          >
            Start Watching
            <span>&rarr;</span>
          </Link>
        </div>
      </FadeUp>
    </section>
  )
}
