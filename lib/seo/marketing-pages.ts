import type { Metadata } from 'next'
import type { Graph, Service } from 'schema-dts'
import { NAME } from '@/lib/constants/contact'
import { BASE_URL } from '@/lib/constants/site'
import { BCP47_LOCALE, type Locale } from '@/lib/i18n/config'
import { pageMetadata } from '@/lib/seo/page-metadata'
import { socialSchemaImage } from '@/lib/seo/social'

export const MARKETING_PAGES = {
  ai: {
    paths: { it: '/it/focus/ai-e-cloud', en: '/en/focus/ai-and-cloud' },
    title: { it: 'AI, Generative AI e AWS Cloud', en: 'AI, Generative AI & AWS Cloud' },
    description: {
      it: 'Esplorazione pratica di AI, Generative AI, AWS Cloud e sistemi AI affidabili con Avinash Kumar Jha.',
      en: 'Hands-on AI, Generative AI, AWS Cloud consulting fundamentals, and trustworthy AI systems by Avinash Kumar Jha.',
    },
  },
  apps: {
    paths: { it: '/it/focus/edtech-e-community', en: '/en/focus/edtech-and-community' },
    title: { it: 'AI nell’Educazione e Tech Community', en: 'AI in Education & Tech Communities' },
    description: {
      it: 'Studi MAAIE presso NIEPA, leadership AWS SBGL, Google Student Ambassador e volontariato GDG Noida.',
      en: 'MAAIE studies at NIEPA, AWS Student Builder Community leadership, Google Student Ambassador, and GDG Noida volunteering.',
    },
  },
  websites: {
    paths: { it: '/it/focus/video-e-creative-tech', en: '/en/focus/video-and-creative-tech' },
    title: { it: 'Video Editing, GDG Noida & Creative Tech', en: 'Video Production, GDG Noida & Creative Tech' },
    description: {
      it: 'Trailer eventi, video editing per GDG Noida, progetti web interattivi e poesia in hindi (मनमौजी).',
      en: 'Event trailers and video editing for GDG Noida, interactive web experiences, and Hindi poetry (Manmauji).',
    },
  },
} as const

export type MarketingPage = keyof typeof MARKETING_PAGES

export function resolveMarketingPage(path: string): MarketingPage | undefined {
  return (Object.keys(MARKETING_PAGES) as MarketingPage[]).find((key) =>
    Object.values(MARKETING_PAGES[key].paths).some((value) => value === path)
  )
}

export function marketingMetadata(page: MarketingPage, locale: Locale): Metadata {
  const content = MARKETING_PAGES[page]
  return pageMetadata({
    page,
    locale,
    paths: content.paths,
    title: `${content.title[locale]} · ${NAME}`,
    description: content.description[locale],
  })
}

export function marketingSchema(page: MarketingPage, locale: Locale) {
  const content = MARKETING_PAGES[page]
  const url = `${BASE_URL}${content.paths[locale]}`
  const details = {
    '@id': `${url}#subject`,
    name: content.title[locale],
    description: content.description[locale],
    url,
    mainEntityOfPage: { '@id': url },
    image: socialSchemaImage(page, locale),
  }
  const entity: Service = {
    ...details,
    '@type': 'Service',
    serviceType: content.title[locale],
    provider: { '@id': `${BASE_URL}/#person` },
    areaServed: [{ '@type': 'Country', name: 'India' }],
  }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        primaryImageOfPage: socialSchemaImage(page, locale),
        '@id': url,
        url,
        name: content.title[locale],
        description: content.description[locale],
        inLanguage: BCP47_LOCALE[locale],
        isPartOf: { '@id': `${BASE_URL}/#website` },
        mainEntity: { '@id': details['@id'] },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      entity,
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/${locale}` },
          { '@type': 'ListItem', position: 2, name: content.title[locale], item: url },
        ],
      },
    ],
  } satisfies Graph
}
