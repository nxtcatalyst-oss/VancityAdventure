# VanCity Adventure merch launch

With SHOPIFY_STORE_DOMAIN unset, the existing three promotional items and Spreadshop destination remain active. Setting it switches both the homepage and /shop. No Shopify admin credentials are needed.

1. Daryl sets up the Shopify Online Store, publishes products with photos, prices and variants, and configures inventory, shipping, taxes, returns and payments. Verify the storefront is accessible to shoppers.
2. Set SHOPIFY_STORE_DOMAIN in Vercel Preview to the permanent hostname, for example example.myshopify.com. Omit https, paths and trailing slashes. Start without a token. If needed, set SHOPIFY_STOREFRONT_TOKEN to a public Storefront API access token with product read access. Never use an Admin API token or a private token here.
3. Deploy a preview. Confirm the homepage shows three items when available and /shop shows up to 24 best sellers. Only items with an Online Store URL are linked. Verify prices and currency against Shopify, including variant ranges, out-of-stock products and the full collection link.
4. Use Shopify test mode to check sizes, cart, shipping and checkout. Disable test mode before launch. Copy the verified variables to Vercel Production and redeploy. Check the live checkout is accessible.
5. To roll back, remove both variables and redeploy if Spreadshop is still available.

Shopify hosts product details, cart and checkout. Catalog refresh is requested every five minutes. If the query fails or returns no published products, the homepage hides the grid and /shop keeps a direct link to the Shopify collection. Check Vercel logs for catalog errors.

Run the mock checks with Node 24 using `node --test scripts/storefront.test.mjs`. Review the pinned Storefront API version in lib/storefront.ts before launch and during annual maintenance.
