import { describe, expect, test } from 'bun:test'
import robots from '@/app/robots'
import { LINKEDIN_URL } from '@/lib/constants/contact'
import { BASE_URL, PERSON_IMAGE_PATH } from '@/lib/constants/site'
import { BCP47_LOCALE } from '@/lib/i18n/config'
import { LLMS_PUBLIC } from '@/lib/seo/llms-content'
import { MARKETING_PAGES, type MarketingPage, marketingMetadata, marketingSchema } from '@/lib/seo/marketing-pages'
import { HOME_PATHS, pageMetadata } from '@/lib/seo/page-metadata'
import { getJsonLdGraph, getLandingPageSchema, getPersonSchema } from '@/lib/seo/schemas'
import { HOME_METADATA } from '@/lib/seo/social'

describe('public search discovery', () => {
  test('page metadata agrees across canonical, languages and social formats', () => {
    for (const locale of ['it', 'en'] as const) {
      const pages = [
        pageMetadata({ page: 'home', locale, paths: HOME_PATHS, ...HOME_METADATA[locale] }),
        ...Object.keys(MARKETING_PAGES).map((page) => marketingMetadata(page as MarketingPage, locale)),
      ]
      for (const metadata of pages) {
        const graph = metadata.openGraph
        expect(metadata.alternates?.canonical).toEqual(graph?.url)
        expect(graph?.title).toEqual(metadata.twitter?.title)
        expect(graph?.images).toEqual(metadata.twitter?.images)
      }
    }
  })
  test('public JSON-LD reflects Avinash Kumar Jha', () => {
    for (const locale of ['it', 'en'] as const) {
      const person = getPersonSchema(locale)
      expect(person.name).toBe('Avinash Kumar Jha')
      expect(person.image).toBe(`${BASE_URL}${PERSON_IMAGE_PATH}`)
      expect(getLandingPageSchema(locale)['@type']).toBe('WebPage')
      expect(getLandingPageSchema(locale).inLanguage).toBe(BCP47_LOCALE[locale])
      expect(getJsonLdGraph(locale)['@graph']).toHaveLength(2)
      for (const page of Object.keys(MARKETING_PAGES) as MarketingPage[]) {
        expect(marketingSchema(page, locale)['@graph']).toHaveLength(3)
      }
    }
  })
  test('llms.txt and robots.txt are valid', () => {
    expect(LLMS_PUBLIC).toStartWith('# Avinash Kumar Jha\n\n> ')
    expect(LLMS_PUBLIC).toContain(LINKEDIN_URL)
    expect(robots().rules).toEqual({ userAgent: '*', allow: '/' })
  })
})
