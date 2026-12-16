/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // ExFAT filesystem (external drive) causes macOS to create ._AppleDouble
    // metadata files that corrupt the /_next/image optimizer cache at certain
    // widths. Bypass the optimizer in dev so images are served directly from
    // /public/ where the static file server handles them correctly.
    unoptimized: process.env.NODE_ENV === 'development',
    remotePatterns: [
      { protocol: 'https', hostname: 'img.youtube.com' },
      { protocol: 'https', hostname: 'cdn.shopify.com' },
      { protocol: 'https', hostname: 'i.ytimg.com' },
      { protocol: 'https', hostname: '*.supabase.co' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
}

export default nextConfig
