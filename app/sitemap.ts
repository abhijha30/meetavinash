import type { MetadataRoute } from 'next'
import { getArticles } from '@/lib/blog/source'
import { BASE_URL, CV_MARKDOWN_PATHS } from '@/lib/constants/site'
import { locales } from '@/lib/i18n/config'
import { MARKETING_PAGES } from '@/lib/seo/marketing-pages'
import { HOME_PATHS, languageAlternates } from '@/lib/seo/page-metadata'
import { type SocialPage, socialImageUrl } from '@/lib/seo/social'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getArticles()
  const pages = [
    { id: 'home', paths: HOME_PATHS, lastModified: '2026-12-26' },
    ...Object.entries(MARKETING_PAGES).map(([id, page]) => ({
      id,
      paths: page.paths,
      lastModified: '2026-12-26',
    })),
  ]
  return [
    ...pages.flatMap(({ id, paths, lastModified }) =>
      locales.map((locale) => ({
        url: `${BASE_URL}${paths[locale]}`,
        lastModified,
        alternates: { languages: languageAlternates(paths) },
        images: [socialImageUrl(id as SocialPage, locale)],
      }))
    ),
    {
      url: `${BASE_URL}/en/blog`,
      lastModified:
        articles
          .map((article) => article.updated ?? article.date)
          .sort()
          .at(-1) ?? '2026-12-26',
    },
    ...articles.map((article) => ({
      url: `${BASE_URL}/en/blog/${article.slug}`,
      lastModified: article.updated ?? article.date,
    })),
    ...locales.map((locale) => ({
      url: `${BASE_URL}${CV_MARKDOWN_PATHS[locale]}`,
      lastModified: '2026-12-26',
    })),
  ]
}
