import type { Locale } from '@/lib/i18n/config'

export const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL || 'https://beabhi.vercel.app'

export const SITE_NAME = 'Avinash Kumar Jha'
export const SITE_TITLE =
  'Avinash Kumar Jha · AI Student, Cloud & Generative AI Enthusiast'

/** The privacy policy, linked from footers and the cookie panel. */
export const PRIVACY_PATHS = { it: '/it/privacy', en: '/en/privacy' } as const

export const ICON_PATH = '/icon.png'
/** Identity portrait plate shared by the hero shader and public identity schema. */
export const PERSON_IMAGE_PATH = '/landing-v2/identity/avinash-portrait.webp'

export const CV_MARKDOWN_PATHS: Record<Locale, string> = {
  en: '/resume/cv.md',
  it: '/resume/cv.it.md',
}

/** Public PDF resume served directly from /public/resume/. */
export const cvPublicPdfPath = (locale: Locale) =>
  `/resume/cv-${locale}.pdf` as const

/** Fallback private PDF path (kept for compatibility). */
export const cvPrivatePdfPath = (locale: Locale) =>
  `/api/cv/pdf/${locale}` as const

export const cvPdfPath = (locale: Locale, unlocked: boolean) =>
  unlocked ? cvPrivatePdfPath(locale) : cvPublicPdfPath(locale)

const cvDownloadDateFormat = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Kolkata',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

/** Compute at download time using India Standard Time on client and server. */
export function cvDownloadFilename(date = new Date()): string {
  const day = cvDownloadDateFormat.format(date)

  return `avinash-kumar-jha-cv-${day}.pdf`
}
