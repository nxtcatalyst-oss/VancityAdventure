'use client'

import { useState, useEffect } from 'react'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const pref = localStorage.getItem('cookie-consent')
    if (!pref) setVisible(true)
  }, [])

  const accept = () => {
    localStorage.setItem('cookie-consent', 'accepted')
    setVisible(false)
  }

  const decline = () => {
    localStorage.setItem('cookie-consent', 'declined')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-brand-charcoal border-t border-brand-ash px-6 py-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-body text-sm text-brand-cream">
          We use cookies to improve your experience on Vancity Adventure.
        </p>
        <div className="flex gap-3 shrink-0">
          <button
            onClick={decline}
            className="font-body text-sm text-brand-smoke hover:text-brand-cream transition-colors px-4 py-2"
          >
            Decline
          </button>
          <button
            onClick={accept}
            className="font-body text-sm bg-brand-orange text-brand-cream px-5 py-2 rounded hover:bg-brand-orange/90 transition-colors"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  )
}
