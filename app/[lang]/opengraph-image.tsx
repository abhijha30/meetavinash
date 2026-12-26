import { defaultLocale, isValidLocale, locales } from '@/lib/i18n/config'
import { renderSocialImage } from '@/lib/seo/social-image'

export const alt =
  'Avinash Kumar Jha — Turning Curiosity into Capability. AI Student & Cloud Enthusiast'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export default async function OGImage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  return renderSocialImage('home', isValidLocale(lang) ? lang : defaultLocale)
}
