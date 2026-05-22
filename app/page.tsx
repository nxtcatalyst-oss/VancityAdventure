import type { Metadata } from 'next'
import HeroSection from '@/components/home/HeroSection'
import StatsStrip from '@/components/home/StatsStrip'
import LatestVideo from '@/components/home/LatestVideo'
import CrewSection from '@/components/home/CrewSection'
import OverlandingSection from '@/components/home/OverlandingSection'
import AdventureMap from '@/components/home/AdventureMap'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import CommunityCtaSection from '@/components/home/CommunityCtaSection'
import FeaturedProducts from '@/components/home/FeaturedProducts'
import SponsorsMarquee from '@/components/home/SponsorsMarquee'

export const metadata: Metadata = {
  title: 'Vancity Adventure | Overlanding Canada & USA',
  description:
    'A father, his son, a pug, and thousands of kilometres of open road. Follow Daryl and Cayden overlanding across Canada, the USA, Mexico, and beyond.',
  openGraph: {
    title: 'Vancity Adventure | Overlanding Canada & USA',
    description: 'Real trails, real gear, real stories from Vancouver, BC.',
    images: [{ url: '/og/home.jpg', width: 1200, height: 630 }],
  },
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsStrip />
      <LatestVideo />
      <CrewSection />
      <OverlandingSection />
      <AdventureMap />
      <TestimonialsSection />
      <CommunityCtaSection />
      <FeaturedProducts />
      <SponsorsMarquee />
    </>
  )
}
