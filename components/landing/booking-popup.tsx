'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import {
  EMAIL,
  EMAIL_HREF,
  GITHUB_URL,
  LINKEDIN_URL,
} from '@/lib/constants/contact'
import type { Locale } from '@/lib/i18n/config'

type Props = {
  id: string
  locale: Locale
  label: string
  title: string
  closeLabel: string
  className?: string
  fallbackLabel: string
}

export default function BookingPopup({
  id,
  label,
  title,
  closeLabel,
  fallbackLabel,
  className = 'service-booking',
}: Props) {
  const [open, setOpen] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!(open && dialog)) return
    if (!dialog.open) dialog.showModal()
    return () => {
      if (dialog.open) dialog.close()
    }
  }, [open])

  return (
    <>
      <Link
        href={LINKEDIN_URL}
        className={className}
        data-track="booking_opened"
        data-placement="service_popup"
        data-service={id === 'app' || id === 'ai' ? id : 'web'}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
            return
          event.preventDefault()
          setOpen(true)
        }}
      >
        {label}
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M5 12h14m-6-6 6 6-6 6"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      </Link>
      <dialog
        ref={dialogRef}
        className="booking-dialog"
        aria-labelledby={`booking-title-${id}`}
        onClose={() => setOpen(false)}
      >
        <header className="booking-dialog-header">
          <h2 id={`booking-title-${id}`}>{title}</h2>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label={closeLabel}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="m6 6 12 12M18 6 6 18"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </button>
        </header>
        <div style={{ padding: '28px 24px', display: 'grid', gap: '16px' }}>
          <p style={{ margin: 0, color: '#a7a5a1', lineHeight: 1.6 }}>
            Reach out directly for AI, Cloud, EdTech, tech community collaborations, or creative video projects.
          </p>
          <Link className="booking-link" href={EMAIL_HREF}>
            Email · {EMAIL}
          </Link>
          <Link
            className="hero-play"
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn · /in/meetavinashh
          </Link>
          <Link
            className="hero-play"
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub · /abhijha30
          </Link>
        </div>
        <footer className="booking-dialog-footer">
          <Link href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            {fallbackLabel}
          </Link>
        </footer>
      </dialog>
    </>
  )
}
