'use client'
import { useEffect } from 'react'

export default function VisitorTracker() {
  useEffect(() => {
    const page = window.location.pathname
    if (page === '/admin' || page.startsWith('/admin/')) return

    const payload = {
      page,
      referrer: document.referrer || null,
      language: navigator.language || null,
      screenWidth: window.screen.width,
      screenHeight: window.screen.height,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || null,
    }
    fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }).catch(() => {})
  }, [])

  return null
}
