import type { Metadata } from 'next'
import { BASE_URL } from '@/lib/constants/site'
import type { Locale } from '@/lib/i18n/config'

export const HOME_METADATA: Record<Locale, { title: string; description: string }> = {
  en: {
    title: 'Avinash Kumar Jha · Turning Curiosity into Capability.',
    description: 'AI Student (MAAIE, NIEPA), AWS Certified AI Practitioner, AWS Student Builder Community Leader, Google Student Ambassador, GDG Noida Volunteer & Video Editor.',
  },
  it: {
    title: 'Avinash Kumar Jha · Turning Curiosity into Capability.',
    description: 'Studente MAAIE presso NIEPA, AWS Certified AI Practitioner, AWS Student Builder Community Leader, Google Student Ambassador e volontario GDG Noida.',
  },
}
export const SOCIAL_PAGES = ['home', 'websites', 'apps', 'ai'] as const
export type SocialPage = (typeof SOCIAL_PAGES)[number]
export const SOCIAL_IMAGE_SIZE = { width: 1200, height: 630 }
export const SOCIAL_COPY = {
  it: {
    home: ['Turning Curiosity into Capability.', 'AI · AWS Cloud · EdTech · Poesia.'],
    websites: ['GDG Noida & Creative Tech', 'Video editing, trailer e storytelling.'],
    apps: ['EdTech & Tech Communities', 'NIEPA · AWS SBGL · GDG Noida.'],
    ai: ['AI & AWS Cloud', 'Generative AI, Python e sistemi affidabili.'],
  },
  en: {
    home: ['Turning Curiosity into Capability.', 'AI · AWS Cloud · EdTech · Poetry.'],
    websites: ['GDG Noida & Creative Tech', 'Video production, trailers & storytelling.'],
    apps: ['EdTech & Tech Communities', 'NIEPA · AWS SBGL · GDG Noida.'],
    ai: ['AI & AWS Cloud', 'Generative AI, Python & trustworthy AI.'],
  },
} as const
export function socialImageUrl(page: SocialPage, locale: Locale) { return `${BASE_URL}/social/${locale}/${page}.png?v=1` }
export function socialImages(page: SocialPage, locale: Locale) {
  const [title] = SOCIAL_COPY[locale][page]
  return [{ url: socialImageUrl(page, locale), ...SOCIAL_IMAGE_SIZE, type: 'image/png', alt: `Avinash Kumar Jha — ${title}` }] satisfies NonNullable<Metadata['openGraph']>['images']
}
export function socialSchemaImage(page: SocialPage, locale: Locale) {
  return { '@type': 'ImageObject' as const, url: socialImageUrl(page, locale), width: `${SOCIAL_IMAGE_SIZE.width}px`, height: `${SOCIAL_IMAGE_SIZE.height}px` }
}
