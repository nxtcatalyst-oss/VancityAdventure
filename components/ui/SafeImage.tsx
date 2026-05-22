'use client'

import Image, { ImageProps } from 'next/image'
import { useState } from 'react'

interface SafeImageProps extends Omit<ImageProps, 'onError'> {
  fallbackLabel?: string
}

export default function SafeImage({ fallbackLabel, className, ...props }: SafeImageProps) {
  const [error, setError] = useState(false)

  if (error) return null

  return (
    <Image
      {...props}
      className={className}
      onError={() => setError(true)}
    />
  )
}
