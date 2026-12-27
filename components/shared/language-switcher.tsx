import type { Locale } from '@/lib/i18n/config'
import type { MarketingPage } from '@/lib/seo/marketing-pages'

export default function LanguageSwitcher(_props: {
  locale: Locale
  page?: MarketingPage
  paths?: Record<Locale, string>
}) {
  return null
}
