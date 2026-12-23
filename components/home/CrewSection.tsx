'use client'

import { useRef } from 'react'
import { ArrowRight, X } from 'lucide-react'
import { crewBios } from '@/components/CrewBios'
import Image from 'next/image'
import { motion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import FadeUp from '@/components/ui/FadeUp'
import type { CrewMember } from '@/types'

const crew: CrewMember[] = [
  {
    name: 'Daryl',
    role: 'Builder. Creator. Overlander.',
    bio: 'Daryl drove the backroads of British Columbia for years. In 2020, he started filming them with his son Cayden.',
    image: '/images/crew/daryl.jpg',
  },
  {
    name: 'Cayden',
    role: 'Adventurer. Filmmaker. Black Belt.',
    bio: 'Cayden has been filming adventures with his dad since he was eight. His business cards say "Boss in Training."',
    image: '/images/crew/cayden-campsite.jpg',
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
          <h2 className="font-display text-display text-brand-cream uppercase text-balance">
            Adventure Runs in the Family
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
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <motion.div
      className="group relative flex flex-col bg-brand-dark rounded-xl overflow-hidden border-t-[3px] border-brand-orange hover:-translate-y-[6px] hover:shadow-orange-glow transition-all duration-300"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, margin: '-80px' }}
    >
      {/* Portrait */}
      <div className="relative w-full aspect-square overflow-hidden bg-brand-ash">
        <div className="absolute inset-0 flex items-center justify-center bg-brand-ash">
          <span className="font-display text-[80px] text-brand-ash/50">{member.name[0]}</span>
        </div>
        <Image
          src={member.image}
          alt={`${member.name} - ${member.role}`}
          fill
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
          onError={(e) => {
            ;(e.target as HTMLImageElement).style.display = 'none'
          }}
        />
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
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`Read full bio for ${member.name}`}
        onClick={() => dialog.current?.showModal()}
        className="mt-auto flex items-center gap-2 px-6 pb-6 text-sm font-medium text-brand-orange after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-white"
      >
        Read full bio
        <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={`bio-${member.name}`}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
        className="m-auto max-h-[85dvh] w-[92vw] max-w-xl overflow-y-auto overscroll-contain rounded-xl border-t-[3px] border-brand-orange bg-brand-charcoal p-0 text-brand-cream shadow-2xl backdrop:bg-black/80"
      >
        <div className="p-6 sm:p-9">
          <div className="flex items-start gap-4">
            <Image src={member.image} alt="" width={72} height={72} className="h-[72px] w-[72px] rounded-full object-cover" />
            <div className="flex-1">
              <h3 id={`bio-${member.name}`} className="font-display text-4xl uppercase">{member.name}</h3>
              <p className="text-xs uppercase tracking-wider text-brand-orange">{member.role}</p>
            </div>
            <button type="button" aria-label="Close bio" onClick={() => dialog.current?.close()}
              className="grid h-11 w-11 place-items-center rounded-full bg-brand-dark hover:text-brand-orange">
              <X size={20} />
            </button>
          </div>
          <div className="mt-6 space-y-4 border-t border-white/10 pt-5 font-body leading-relaxed text-brand-cream/90">
            {crewBios[member.name]}
          </div>
        </div>
      </dialog>
    </motion.div>
  )
}
