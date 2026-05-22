'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ShoppingBag } from 'lucide-react'
import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'
import type { Product } from '@/types'

const products: Product[] = [
  {
    name: 'Do Epic Shit Hat',
    price: '$34.99',
    image: '/images/products/do-epic-shit-hat.jpg',
    href: 'https://vancityadventure.myspreadshop.ca',
  },
  {
    name: 'Vancity Adventure Logo Tee',
    price: '$29.99',
    image: '/images/products/logo-tee.jpg',
    href: 'https://vancityadventure.myspreadshop.ca',
  },
  {
    name: 'Tosha the Pug Sticker Pack',
    price: '$9.99',
    image: '/images/products/tosha-sticker-pack.jpg',
    href: 'https://vancityadventure.myspreadshop.ca',
  },
]

export default function FeaturedProducts() {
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
          <a
            href="https://vancityadventure.myspreadshop.ca"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-body text-sm text-brand-cream/60 hover:text-brand-orange transition-colors"
          >
            Browse All Merch
            <ArrowRight size={14} />
          </a>
        </FadeUp>

        <div className="grid sm:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <FadeUp key={product.name} delay={i * 0.1}>
              <a
                href={product.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-brand-charcoal rounded-xl overflow-hidden hover:shadow-orange-glow transition-all duration-300"
              >
                {/* Product image */}
                <div className="relative aspect-square overflow-hidden bg-brand-ash">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 33vw"
                    onError={(e) => {
                      ;(e.target as HTMLImageElement).style.display = 'none'
                    }}
                  />
                  {/* Placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center -z-0 bg-brand-ash">
                    <ShoppingBag size={48} className="text-brand-ash/50" />
                  </div>
                </div>

                {/* Info */}
                <div className="p-5 flex items-center justify-between">
                  <div>
                    <h3 className="font-body text-sm font-semibold text-brand-cream group-hover:text-brand-orange transition-colors">
                      {product.name}
                    </h3>
                    <p className="font-display text-xl text-brand-orange mt-1">{product.price}</p>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-brand-ash group-hover:bg-brand-orange transition-colors flex items-center justify-center">
                    <ShoppingBag size={16} className="text-brand-cream" />
                  </span>
                </div>
              </a>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
