import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import MerchGrid from '@/components/MerchGrid'
import SectionLabel from '@/components/ui/SectionLabel'
import { getStore } from '@/lib/storefront'

export const metadata: Metadata = {
  title: 'Shop',
  description: 'Official Vancity Adventure merch. Every purchase helps fund the next adventure.',
}

export const revalidate = 300

export default async function ShopPage() {
  const { items, url, shopify } = await getStore()
  return (
    <section className="bg-brand-dark pt-32 pb-20 text-brand-cream">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div>
            <SectionLabel>Vancity Adventure</SectionLabel>
            <h1 className="font-display text-display uppercase leading-none">Official Merch</h1>
            <p className="mt-4 text-brand-cream/75">Every purchase helps fund the next adventure.</p>
          </div>
          <a href={url} className="inline-flex items-center gap-3 rounded bg-brand-orange px-6 py-3 font-semibold text-black hover:bg-white">
            {shopify ? 'Shop the full collection' : 'Visit Spreadshop'} <ArrowUpRight size={18} />
          </a>
        </div>
        {items.length ? <MerchGrid products={items} /> : (
          <p>Visit the full collection to see current styles and availability.</p>
        )}
        <p className="mt-8 text-center text-sm text-brand-cream/70">
          {shopify ? 'Choose options and check out on our Shopify store.' : 'Check availability, pricing and shipping on Spreadshop.'}
        </p>
      </div>
    </section>
  )
}
