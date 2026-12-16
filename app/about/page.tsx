import type { Metadata } from 'next'
import Link from 'next/link'
import SafeImage from '@/components/ui/SafeImage'
import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'
import CommunityCtaSection from '@/components/home/CommunityCtaSection'

export const metadata: Metadata = {
  title: 'About the Crew',
  description:
    'Meet Daryl, Cayden, and Tosha — the family behind Vancity Adventure. Their story started with a pandemic, a RAM 1500, and an open road.',
  openGraph: {
    images: [{ url: '/og/about.jpg', width: 1200, height: 630 }],
  },
}

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-end pb-16 overflow-hidden grain">
        <div className="absolute inset-0 z-0 bg-brand-dark">
          <SafeImage
            src="/images/truck/hero-waterfall.jpg"
            alt="Vancity Adventure truck at a waterfall"
            fill
            className="object-cover opacity-50"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/60 to-transparent" />
        </div>
        <div className="relative z-[2] max-w-7xl mx-auto px-6 pt-[120px]">
          <FadeUp>
            <SectionLabel>Meet the Crew</SectionLabel>
            <h1 className="font-display text-hero text-brand-cream uppercase">
              We Are Vancity
              <br />
              <span className="text-brand-orange">Adventure</span>
            </h1>
          </FadeUp>
        </div>
      </section>

      {/* Daryl */}
      <section className="section-pad bg-brand-dark">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeUp>
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-brand-ash">
                <div className="absolute inset-0 flex items-center justify-center bg-brand-ash">
                  <span className="font-display text-[120px] text-brand-ash/30">D</span>
                </div>
                <SafeImage
                  src="/images/crew/daryl-portrait.jpg"
                  alt="Daryl — builder, creator, overlander"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </FadeUp>
            <FadeUp delay={0.15}>
              <SectionLabel>Meet Daryl</SectionLabel>
              <h2 className="font-display text-heading text-brand-cream uppercase mb-6">
                Builder. Creator. Overlander.
              </h2>
              <div className="space-y-4 font-body text-base text-brand-cream/75 leading-relaxed">
                <p>
                  Daryl grew up on a small farm outside Vancouver. He spent two decades in construction, put on concerts, and ran a modeling agency.
                </p>
                <p>
                  Long before he picked up a camera, Daryl knew the backroads of British Columbia. On April 3, 2020, he and his son Cayden set out for a place Daryl had never been. Daryl tells the story <a className="text-brand-orange underline underline-offset-4" href="#how-it-started">in his own words</a> below.
                </p>
              </div>
              <Link
                href="/adventures"
                className="inline-flex items-center gap-2 mt-8 border border-brand-orange text-brand-orange font-body text-sm uppercase tracking-widest px-7 py-3 rounded hover:bg-brand-orange hover:text-brand-cream transition-all duration-200 hover:scale-[1.03]"
              >
                Watch Daryl&apos;s Adventures &rarr;
              </Link>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Cayden */}
      <section className="section-pad bg-brand-charcoal">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeUp delay={0.15} className="lg:order-2">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-brand-ash">
                <div className="absolute inset-0 flex items-center justify-center bg-brand-ash">
                  <span className="font-display text-[120px] text-brand-ash/30">C</span>
                </div>
                <SafeImage
                  src="/images/crew/cayden-portrait.jpg"
                  alt="Cayden — adventurer, filmmaker, black belt"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </FadeUp>
            <FadeUp className="lg:order-1">
              <SectionLabel>Meet Cayden</SectionLabel>
              <h2 className="font-display text-heading text-brand-cream uppercase mb-6">
                Adventurer. Filmmaker. Black Belt.
              </h2>
              <div className="space-y-4 font-body text-base text-brand-cream/75 leading-relaxed">
                <p>
                  Born in 2012, Cayden has been part of Vancity Adventure since the beginning. He runs the camera, contributes to editing, writes, draws, and recently earned his black belt in Taekwondo.
                </p>
                <p>
                  He is also, by every account, the more photogenic member of the crew.
                </p>
                <p>
                  Cayden is growing up on trails, highways, and open water, learning that the world is larger than any screen. Follow along as he builds his own adventure story alongside his dad.
                </p>
              </div>
              <a
                href="https://www.youtube.com/@VancityAdventure"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-8 border border-brand-orange text-brand-orange font-body text-sm uppercase tracking-widest px-7 py-3 rounded hover:bg-brand-orange hover:text-brand-cream transition-all duration-200 hover:scale-[1.03]"
              >
                Follow Cayden &rarr;
              </a>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Tosha */}
      <section className="section-pad bg-brand-dark">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <FadeUp>
            <div className="relative w-48 h-48 rounded-full overflow-hidden bg-brand-ash mx-auto mb-8 border-2 border-dashed border-brand-orange/40">
              <div className="absolute inset-0 flex items-center justify-center bg-brand-ash">
                <span className="text-5xl">🐾</span>
              </div>
              <SafeImage
                src="/images/crew/tosha.jpg"
                alt="Tosha the pug — chief morale officer"
                fill
                className="object-cover"
                sizes="192px"
              />
            </div>

            <div className="bg-brand-charcoal border border-dashed border-brand-orange/30 rounded-2xl p-10">
              <h2 className="font-accent text-4xl text-brand-cream mb-6">Hi, I&apos;m Tosha.</h2>
              <p className="font-accent text-lg text-brand-cream/80 leading-relaxed mb-8">
                I am a pug with a very large personality in a very small body. I like treats, long walks, strangers who pet me without asking, and any vehicle that is going somewhere interesting.
                <br /><br />
                I do not like rain, but I tolerate it because that is where the good trails are.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://www.youtube.com/@VancityAdventure"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-brand-orange text-brand-cream font-body text-sm uppercase tracking-widest px-6 py-3 rounded hover:scale-[1.03] hover:shadow-orange-glow-sm transition-all duration-200"
                >
                  Tosha&apos;s Channel
                </a>
                <a
                  href="https://www.instagram.com/vancityadventure"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-brand-cream text-brand-cream font-body text-sm uppercase tracking-widest px-6 py-3 rounded hover:bg-brand-cream/10 transition-all duration-200"
                >
                  @tosha.the.pug
                </a>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Origin Story */}
      <section id="how-it-started" className="section-pad scroll-mt-20 topo-overlay bg-brand-charcoal relative">
        <div className="relative z-[2] max-w-7xl mx-auto px-6">
          <FadeUp className="text-center mb-14">
            <SectionLabel>How It Started</SectionLabel>
            <h2 className="font-display text-display text-brand-cream uppercase">
              Christmas 2019 Changed Everything.
            </h2>
          </FadeUp>

          <div className="grid md:grid-cols-2 gap-12">
            <FadeUp>
              <div className="space-y-4 font-body text-base text-brand-cream/75 leading-relaxed">
                <p>
                  I called Chrome, a friend of mine since the &apos;90s, looking for parade music. He&apos;d left DJing behind and was filming his life on YouTube instead, under the name Vancity Vanlife. He&apos;s The Chrome Project now. One conversation later, I was obsessed with the idea of making content.
                </p>
                <p>
                  I filmed my first video in early 2020. Then the pandemic hit. Work stopped. Time opened up. So I pointed a camera at the trails instead. These were the backroads and forest service roads of British Columbia I&apos;d been driving for years, this time with a story to tell.
                </p>
                <p>
                  By April 3, 2020, I was at the edge of burnout. I did the only thing that made sense. I grabbed my son Cayden, packed the truck, and drove somewhere I&apos;d never been.
                </p>
              </div>
            </FadeUp>
            <FadeUp delay={0.15}>
              <div className="space-y-5 font-body text-base text-brand-cream/75 leading-relaxed">
                <p className="border-l-2 border-brand-orange pl-5 text-xl text-brand-cream leading-relaxed">
                  That first family road trip taught me something. When you stop worrying about what you&apos;ve lost and start paying attention to what&apos;s in front of you, everything changes.
                </p>
                <p>
                  Vancity Adventure started as a coping mechanism. It became a community. Today we have a family overlanding and adventure travel channel, a <Link href="/our-build" className="underline underline-offset-4">2007 Ram 1500</Link> that&apos;s now past 299,000 km, and hundreds of filmed journeys across Canada, the USA, and Mexico.
                </p>
                <p>It became a way of life.</p>
                <p className="font-display text-3xl tracking-wide text-brand-orange">Daryl</p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      <CommunityCtaSection />
    </>
  )
}
