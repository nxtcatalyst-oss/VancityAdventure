import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import MerchGrid from '@/components/MerchGrid'
import { getStore } from '@/lib/storefront'
import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'

export default async function FeaturedProducts() {
  const store = await getStore()
  if (!store.items.length) return null
  return (
    <section className="section-pad bg-brand-dark">
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12">
          <div>
            <SectionLabel>Gear Up</SectionLabel>
            <h2 className="font-display text-display text-brand-cream uppercase">
              Wear the Trail
            </h2>
          </div>
          <Link href="/shop" className="inline-flex items-center gap-2 text-sm text-brand-cream hover:text-brand-orange">
            Browse all merch <ArrowRight size={16} />
          </Link>
        </FadeUp>
        <MerchGrid products={store.items.slice(0, 3)} />
      </div>
    </section>
  )
}
