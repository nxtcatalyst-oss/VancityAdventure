'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ExternalLink } from 'lucide-react'
import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'
import type { BuildItem } from '@/types'

type Tab = 'Interior' | 'Exterior' | 'Rack System' | 'Adventure Gear' | 'Filming Kit'

const tabs: Tab[] = ['Interior', 'Exterior', 'Rack System', 'Adventure Gear', 'Filming Kit']

const buildItems: Record<Tab, BuildItem[]> = {
  Interior: [
    { name: 'Boost pedal', brand: 'Pacbrake' },
    { name: 'Stereo upgrade', brand: 'Alpine' },
    { name: 'LED interior lighting', brand: 'Auxbeam' },
    { name: 'Cell signal booster', brand: 'WeBoost' },
    { name: 'Solar charge controller', brand: 'Victron Energy' },
    { name: 'Lithium battery bank', brand: 'Renogy' },
  ],
  Exterior: [
    { name: 'Front bumper', brand: 'Adrenaline Bumpers' },
    { name: 'Rear bumper', brand: 'Adrenaline Bumpers' },
    { name: 'Wheels', brand: 'Black Rhino' },
    { name: 'All-terrain tires', brand: 'Falken Tires' },
    { name: 'LED light bar', brand: 'Auxbeam' },
    { name: 'Body armor', brand: 'Galaxy Auto' },
  ],
  'Rack System': [
    { name: 'Overland rack mount', brand: 'Trio Flatmount' },
    { name: 'Roof tent bracket system', brand: 'Trio Flatmount' },
    { name: 'Jerry can holders', brand: 'ARB' },
    { name: 'Hi-lift jack mount', brand: 'ARB' },
    { name: 'Recovery track holders', brand: 'ARB' },
  ],
  'Adventure Gear': [
    { name: 'Air compressor', brand: 'ARB' },
    { name: 'Recovery boards', brand: 'ARB' },
    { name: 'Portable fridge', brand: 'ARB' },
    { name: 'Traction boards', brand: 'Adams Off Road' },
    { name: 'First aid kit', brand: 'Adventure Medical' },
    { name: 'Cold air intake', brand: 'K&N Filters' },
  ],
  'Filming Kit': [
    { name: 'Action camera', brand: 'GoPro' },
    { name: 'Drone', brand: 'DJI' },
    { name: 'Mirrorless camera', brand: 'Sony' },
    { name: 'Gimbal stabilizer', brand: 'DJI' },
    { name: 'Wireless microphone', brand: 'Rode' },
    { name: 'Portable SSD', brand: 'Samsung' },
  ],
}

export default function OurBuildPage() {
  const [activeTab, setActiveTab] = useState<Tab>('Exterior')
  const [sliderPos, setSliderPos] = useState(50)
  const [dragging, setDragging] = useState(false)

  const handleSlider = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width))
    setSliderPos((x / rect.width) * 100)
  }

  return (
    <>
      {/* Hero */}
      <section className="pt-[120px] pb-16 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp>
            <SectionLabel>The Rig</SectionLabel>
            <h1 className="font-display text-hero text-brand-cream uppercase leading-none">
              The Build
            </h1>
            <p className="font-body text-base text-brand-smoke mt-4">
              2007 Dodge RAM 1500 SLT &nbsp;&bull;&nbsp; 5.7L V8 Hemi &nbsp;&bull;&nbsp; 4x4 Quad Cab
              &nbsp;&bull;&nbsp; Built from the ground up since 2020.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Truck hero image */}
      <FadeUp>
        <div className="relative w-full aspect-[21/9] bg-brand-charcoal overflow-hidden">
          <Image
            src="/images/truck/side-profile.jpg"
            alt="Vancity Adventure 2007 RAM 1500 full build side profile"
            fill
            className="object-cover"
            sizes="100vw"
            priority
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/30 to-brand-dark/60 flex items-end justify-center pb-8 -z-0" />
          {/* Placeholder */}
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-brand-charcoal to-brand-dark -z-[1]">
            <p className="font-display text-3xl text-brand-smoke/30 uppercase tracking-widest">
              Add truck side-profile photo
            </p>
          </div>
        </div>
      </FadeUp>

      {/* Before / After slider */}
      <section className="section-pad bg-brand-charcoal">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp className="text-center mb-10">
            <SectionLabel>The Transformation</SectionLabel>
            <h2 className="font-display text-display text-brand-cream uppercase">
              Before &amp; After
            </h2>
            <p className="font-body text-sm text-brand-smoke mt-3">Drag to compare 2020 vs. today.</p>
          </FadeUp>

          <FadeUp>
            <div
              className="relative aspect-video rounded-xl overflow-hidden select-none cursor-ew-resize bg-brand-dark"
              onMouseMove={(e) => dragging && handleSlider(e)}
              onMouseDown={() => setDragging(true)}
              onMouseUp={() => setDragging(false)}
              onMouseLeave={() => setDragging(false)}
            >
              {/* After (right — full width) */}
              <div className="absolute inset-0">
                <Image
                  src="/images/truck/after.jpg"
                  alt="2007 RAM 1500 fully built in 2025"
                  fill
                  className="object-cover"
                  sizes="100vw"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                />
                <div className="absolute inset-0 flex items-center justify-center bg-brand-ash/80 -z-0">
                  <p className="font-display text-2xl text-brand-smoke uppercase">After: 2025</p>
                </div>
              </div>

              {/* Before (left — clipped) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${sliderPos}%` }}
              >
                <Image
                  src="/images/truck/before.jpg"
                  alt="RAM 1500 stock in 2020"
                  fill
                  className="object-cover"
                  sizes="100vw"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                />
                <div className="absolute inset-0 flex items-center justify-center bg-brand-charcoal/80 -z-0">
                  <p className="font-display text-2xl text-brand-smoke uppercase">Before: 2020</p>
                </div>
              </div>

              {/* Divider handle */}
              <div
                className="absolute top-0 bottom-0 z-10 flex items-center justify-center"
                style={{ left: `calc(${sliderPos}% - 20px)` }}
              >
                <div className="w-10 h-10 rounded-full bg-brand-orange shadow-orange-glow flex items-center justify-center pointer-events-none">
                  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
                    <path d="M9 18l-6-6 6-6M15 6l6 6-6 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="absolute top-0 bottom-0 w-px bg-brand-orange/60" />
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Tabbed build specs */}
      <section className="section-pad bg-brand-dark">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp className="text-center mb-10">
            <SectionLabel>Full Spec Sheet</SectionLabel>
            <h2 className="font-display text-display text-brand-cream uppercase">
              What&apos;s on the Truck
            </h2>
          </FadeUp>

          {/* Tab nav */}
          <FadeUp>
            <div className="flex flex-wrap gap-3 mb-10">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`font-body text-sm uppercase tracking-widest px-5 py-2.5 rounded transition-all duration-200 ${
                    activeTab === tab
                      ? 'bg-brand-orange text-brand-cream'
                      : 'border border-brand-ash text-brand-smoke hover:border-brand-orange/50 hover:text-brand-cream'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </FadeUp>

          {/* Build table */}
          <FadeUp>
            <div className="rounded-xl overflow-hidden border border-brand-ash">
              <table className="w-full">
                <thead>
                  <tr className="bg-brand-charcoal">
                    <th className="font-body text-xs uppercase tracking-widest text-brand-smoke text-left px-6 py-4">
                      Item
                    </th>
                    <th className="font-body text-xs uppercase tracking-widest text-brand-smoke text-left px-6 py-4">
                      Brand
                    </th>
                    <th className="px-6 py-4 w-12" />
                  </tr>
                </thead>
                <tbody>
                  {buildItems[activeTab].map((item, i) => (
                    <tr
                      key={item.name}
                      className={`border-t border-brand-ash hover:bg-brand-orange/5 transition-colors ${
                        i % 2 === 0 ? 'bg-brand-dark' : 'bg-brand-charcoal/40'
                      }`}
                    >
                      <td className="font-body text-sm text-brand-cream px-6 py-4">{item.name}</td>
                      <td className="font-body text-sm text-brand-orange px-6 py-4">{item.brand}</td>
                      <td className="px-6 py-4">
                        {item.href && (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-brand-smoke hover:text-brand-orange transition-colors"
                            aria-label={`View ${item.brand}`}
                          >
                            <ExternalLink size={14} />
                          </a>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  )
}
