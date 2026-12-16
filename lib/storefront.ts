import type { Product } from '@/types'

const legacyUrl = 'https://vancityadventure.myspreadshop.ca'
const products: Product[] = [
  {
    name: 'Do Epic Shit Hat',
    price: '$34.99',
    image: '/images/products/do-epic-shit-hat.jpg',
    href: legacyUrl,
  },
  {
    name: 'Vancity Adventure Logo Tee',
    price: '$29.99',
    image: '/images/products/logo-tee.jpg',
    href: legacyUrl,
  },
  {
    name: 'Tosha the Pug Sticker Pack',
    price: '$9.99',
    image: '/images/products/tosha-sticker-pack.jpg',
    href: legacyUrl,
  },
]

type Amount = { amount: string; currencyCode: string }
type Item = {
  title: string
  onlineStoreUrl: string | null
  featuredImage: { url: string } | null
  availableForSale: boolean
  priceRange: { minVariantPrice: Amount; maxVariantPrice: Amount }
}

const query = `query Merch {
  products(first: 24, sortKey: BEST_SELLING) {
    nodes {
      title onlineStoreUrl availableForSale
      featuredImage { url(transform: { maxWidth: 900 }) }
      priceRange {
        minVariantPrice { amount currencyCode }
        maxVariantPrice { amount currencyCode }
      }
    }
  }
}`

function card(item: Item): Product[] {
  if (!item.onlineStoreUrl?.startsWith('https://')) return []
  const { minVariantPrice: min, maxVariantPrice: max } = item.priceRange
  const amount = new Intl.NumberFormat('en-CA', {
    style: 'currency', currency: min.currencyCode, currencyDisplay: 'code',
  }).format(Number(min.amount))
  const prefix = Number(min.amount) < Number(max.amount) ? 'From ' : ''
  return [{
    name: item.title,
    href: item.onlineStoreUrl,
    image: item.featuredImage?.url.startsWith('https://cdn.shopify.com/') ? item.featuredImage.url : '',
    price: item.availableForSale ? prefix + amount : 'Sold out',
  }]
}

export async function getStore() {
  const domain = process.env.SHOPIFY_STORE_DOMAIN?.trim().toLowerCase()
  if (!domain) return { items: products, url: legacyUrl, shopify: false }
  if (!/^[a-z0-9][a-z0-9-]*\.myshopify\.com$/.test(domain)) {
    throw new Error('SHOPIFY_STORE_DOMAIN must be the shop hostname only, e.g. example.myshopify.com')
  }
  const store = { url: `https://${domain}/collections/all`, shopify: true }
  try {
    const token = process.env.SHOPIFY_STOREFRONT_TOKEN
    const response = await fetch(`https://${domain}/api/2026-10/graphql.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { 'X-Shopify-Storefront-Access-Token': token } : {}),
      },
      body: JSON.stringify({ query }),
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(5000),
    })
    if (!response.ok) throw new Error('Storefront HTTP ' + response.status)
    const result = await response.json()
    if (result.errors?.length) throw new Error('Storefront query rejected')
    const nodes: Item[] = result.data.products.nodes
    return { ...store, items: nodes.flatMap(card) }
  } catch (error) {
    console.error('Merch catalog unavailable', error instanceof Error ? error.message : 'Unknown')
    return { ...store, items: [] as Product[] }
  }
}
