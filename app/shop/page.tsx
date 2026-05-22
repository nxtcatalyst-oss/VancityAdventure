import type { Metadata } from 'next'
import { ExternalLink, ShoppingBag } from 'lucide-react'
import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'

export const metadata: Metadata = {
  title: 'Shop',
  description: 'Official Vancity Adventure merch. Hats, tees, stickers, and more.',
}

export default function ShopPage() {
  return (
    <>
      <section className="pt-[140px] pb-20 bg-brand-dark text-center">
        <FadeUp className="max-w-2xl mx-auto px-6">
          <SectionLabel>Gear Up</SectionLabel>
          <h1 className="font-display text-hero text-brand-cream uppercase leading-none mb-6">
            The Store
          </h1>
          <p className="font-body text-base text-brand-cream/60 leading-relaxed mb-10">
            Official Vancity Adventure merch. Wear the trail. Every purchase supports the channel and funds the next adventure.
          </p>

          <div className="bg-brand-charcoal rounded-2xl p-10 border border-brand-ash space-y-6">
            <ShoppingBag size={48} className="text-brand-orange mx-auto" />
            <h2 className="font-display text-3xl text-brand-cream uppercase">
              Shop on Spreadshop
            </h2>
            <p className="font-body text-sm text-brand-smoke max-w-sm mx-auto">
              All orders are fulfilled directly through Spreadshop. Quality print-on-demand gear, shipped to your door.
            </p>
            <a
              href="https://vancityadventure.myspreadshop.ca"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-brand-orange text-brand-cream font-body text-sm uppercase tracking-widest px-10 py-4 rounded hover:scale-[1.03] hover:shadow-orange-glow-sm transition-all duration-200"
            >
              Browse All Merch
              <ExternalLink size={16} />
            </a>
          </div>
        </FadeUp>
      </section>
    </>
  )
}
