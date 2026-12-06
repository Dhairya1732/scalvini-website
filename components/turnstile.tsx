'use client'

import { useEffect, useRef } from 'react'
import Script from 'next/script'

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, options: Record<string, unknown>) => string
      reset: (widgetId?: string) => void
      remove: (widgetId?: string) => void
    }
  }
}

type TurnstileProps = {
  siteKey: string
  /** Called with a fresh token, or null when it expires or errors. */
  onToken: (token: string | null) => void
  /** Increase this number to reset the widget (tokens are single-use). */
  resetKey: number
}

export function Turnstile({ siteKey, onToken, resetKey }: TurnstileProps) {
  const box = useRef<HTMLDivElement>(null)
  const widgetId = useRef<string | null>(null)

  const renderWidget = () => {
    if (!box.current || !window.turnstile || widgetId.current) return
    widgetId.current = window.turnstile.render(box.current, {
      sitekey: siteKey,
      callback: (token: string) => onToken(token),
      'expired-callback': () => onToken(null),
      'error-callback': () => onToken(null),
    })
  }

  // Covers the case where the script is already loaded when this mounts.
  useEffect(() => {
    renderWidget()
    return () => {
      if (widgetId.current) window.turnstile?.remove(widgetId.current)
      widgetId.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (resetKey > 0 && widgetId.current) window.turnstile?.reset(widgetId.current)
  }, [resetKey])

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={renderWidget}
      />
      <div ref={box} />
    </>
  )
}