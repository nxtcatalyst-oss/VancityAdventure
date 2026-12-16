import test from 'node:test'
import assert from 'node:assert/strict'
import { getStore } from '../lib/storefront.ts'

test('storefront switching and safe product handoff', async t => {
  delete process.env.SHOPIFY_STORE_DOMAIN
  delete process.env.SHOPIFY_STOREFRONT_TOKEN
  const price = amount => ({ amount, currencyCode: 'CAD' })
  const product = {
    title: 'Hat', onlineStoreUrl: 'https://example.com/products/hat',
    featuredImage: null, availableForSale: true,
    priceRange: { minVariantPrice: price('20'), maxVariantPrice: price('25') }
  }
  const mock = t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(url, 'https://example.myshopify.com/api/2026-10/graphql.json')
    assert.equal(options.headers['X-Shopify-Storefront-Access-Token'], 'test')
    return Response.json({ data: { products: { nodes: [
      product, { ...product, onlineStoreUrl: null },
      { ...product, title: 'Shirt', availableForSale: false },
    ] } } })
  })
  assert.equal((await getStore()).items.length, 3)
  assert.equal(mock.mock.callCount(), 0)
  process.env.SHOPIFY_STORE_DOMAIN = 'invalid.example'
  await assert.rejects(getStore, /hostname/)
  process.env.SHOPIFY_STORE_DOMAIN = 'example.myshopify.com'
  process.env.SHOPIFY_STOREFRONT_TOKEN = 'test'
  const shop = await getStore()
  assert.equal(shop.items.length, 2)
  assert.match(shop.items[0].price, /^From CAD\s20\.00/)
  assert.equal(shop.items[0].href, product.onlineStoreUrl)
  assert.equal(shop.items[1].price, 'Sold out')
  mock.mock.mockImplementation(async () => Response.json({ errors: [{}] }))
  t.mock.method(console, 'error', () => {})
  const fallback = await getStore()
  assert.equal(fallback.url, 'https://example.myshopify.com/collections/all')
  assert.deepEqual(fallback.items, [])
})
