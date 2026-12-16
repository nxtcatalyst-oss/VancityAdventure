'use client'

import Image from 'next/image'
import { ShoppingBag } from 'lucide-react'
import FadeUp from '@/components/ui/FadeUp'
import type { Product } from '@/types'

export default function MerchGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {products.map((product, i) => (
        <FadeUp key={product.href + product.name} delay={(i % 3) * 0.08}>
          <a
            href={product.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group block h-full bg-brand-charcoal rounded-xl overflow-hidden hover:shadow-orange-glow transition-all duration-300"
          >
            {/* Product image */}
            <div className="relative aspect-square overflow-hidden bg-brand-ash">
              {product.image ? <Image
                src={product.image}
                alt={product.name}
                fill
                className="z-10 object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, 33vw"
                onError={(e) => {
                  ;(e.target as HTMLImageElement).style.display = 'none'
                }}
              /> : null}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <ShoppingBag size={48} className="text-brand-cream/40" />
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
  )
}
