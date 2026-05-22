'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import FadeUp from '@/components/ui/FadeUp'
import type { CrewMember } from '@/types'

const crew: CrewMember[] = [
  {
    name: 'Daryl',
    role: 'Builder. Creator. Overlander.',
    bio: 'Daryl spent 20 years in construction before a pandemic and a RAM 1500 changed everything. Now he chases roads that do not exist on maps.',
    image: '/images/crew/daryl.jpg',
  },
  {
    name: 'Cayden',
    role: 'Adventurer. Filmmaker. Black Belt.',
    bio: 'Born in 2012 and already behind the camera. Cayden is not just along for the ride. He is shaping where it goes.',
    image: '/images/crew/cayden.jpg',
  },
  {
    name: 'Tosha',
    role: 'Chief Morale Officer. Professional Pug.',
    bio: "Tosha does not care about trail ratings or weather forecasts. She just wants to be wherever you are going.",
    image: '/images/crew/tosha.jpg',
    accentFont: true,
  },
]

const container = {
  whileInView: { transition: { staggerChildren: 0.12 } },
}

export default function CrewSection() {
  return (
    <section className="section-pad bg-brand-charcoal">
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp className="text-center mb-14">
          <SectionLabel>The Crew</SectionLabel>
          <h2 className="font-display text-display text-brand-cream uppercase">
            Meet the Team
          </h2>
        </FadeUp>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: '-80px' }}
          variants={container}
        >
          {crew.map((member) => (
            <CrewCard key={member.name} member={member} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function CrewCard({ member }: { member: CrewMember }) {
  return (
    <motion.div
      className="group relative bg-brand-dark rounded-xl overflow-hidden border-t-[3px] border-brand-orange hover:-translate-y-[6px] hover:shadow-orange-glow transition-all duration-300"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, margin: '-80px' }}
    >
      {/* Portrait */}
      <div className="relative w-full aspect-square overflow-hidden bg-brand-ash">
        <Image
          src={member.image}
          alt={`${member.name} - ${member.role}`}
          fill
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
          onError={(e) => {
            // Hide broken image, show fallback bg
            ;(e.target as HTMLImageElement).style.display = 'none'
          }}
        />
        {/* Placeholder shown when image is missing */}
        <div className="absolute inset-0 flex items-center justify-center bg-brand-ash -z-0">
          <span className="font-display text-[80px] text-brand-ash/50">{member.name[0]}</span>
        </div>
      </div>

      {/* Info */}
      <div className="p-6 space-y-3">
        <h3 className="font-display text-3xl text-brand-cream uppercase tracking-wider">
          {member.name}
        </h3>
        <p className="font-body text-sm text-brand-orange uppercase tracking-widest">
          {member.role}
        </p>
        <p
          className={`text-brand-cream/70 leading-relaxed ${
            member.accentFont ? 'font-accent text-lg' : 'font-body text-sm'
          }`}
        >
          {member.bio}
        </p>
      </div>
    </motion.div>
  )
}
