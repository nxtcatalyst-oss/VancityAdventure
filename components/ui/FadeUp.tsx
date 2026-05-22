'use client'

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface FadeUpProps {
  children: ReactNode
  delay?: number
  className?: string
  as?: keyof JSX.IntrinsicElements
}

export default function FadeUp({ children, delay = 0, className = '', as = 'div' }: FadeUpProps) {
  const Tag = motion[as as keyof typeof motion] as typeof motion.div

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut', delay }}
      viewport={{ once: true, margin: '-80px' }}
    >
      {children}
    </Tag>
  )
}
