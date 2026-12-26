import type { Graph, Person, WebPage, WebSite, WithContext } from 'schema-dts'
import { EMAIL, LINKEDIN_URL, SOCIAL_URLS } from '@/lib/constants/contact'
import { FAMILY_NAME, FULL_NAME, GIVEN_NAME, JOB_TITLE_LONG, LANGUAGES, LOCATION_COUNTRY_CODE } from '@/lib/constants/identity'
import { BASE_URL, CV_MARKDOWN_PATHS, PERSON_IMAGE_PATH } from '@/lib/constants/site'
import { BCP47_LOCALE, type Locale } from '@/lib/i18n/config'
import { MARKETING_PAGES } from '@/lib/seo/marketing-pages'
import { HOME_METADATA, socialSchemaImage } from '@/lib/seo/social'

const SCHEMA_CONTEXT = 'https://schema.org' as const
const PERSON_DESCRIPTION: Record<Locale, string> = {
  en: 'Avinash Kumar Jha is an AI student (MAAIE at NIEPA), AWS Certified AI Practitioner, AWS Student Builder Community Leader, Google Student Ambassador, GDG Noida Volunteer, Video Editor, and Hindi poet based in Ghaziabad, Uttar Pradesh, India.',
  it: 'Avinash Kumar Jha è uno studente MAAIE presso NIEPA, AWS Certified AI Practitioner, AWS Student Builder Community Leader, Google Student Ambassador, volontario GDG Noida, video editor e poeta in hindi con base a Ghaziabad, India.',
}
export function getPersonSchema(locale: Locale) {
  return {
    '@context': SCHEMA_CONTEXT, '@type': 'Person', '@id': `${BASE_URL}/#person`, name: FULL_NAME, givenName: GIVEN_NAME, familyName: FAMILY_NAME, jobTitle: JOB_TITLE_LONG,
    description: PERSON_DESCRIPTION[locale], url: `${BASE_URL}/${locale}`, email: EMAIL, image: `${BASE_URL}${PERSON_IMAGE_PATH}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Ghaziabad', addressRegion: 'Uttar Pradesh', addressCountry: LOCATION_COUNTRY_CODE },
    knowsLanguage: [...LANGUAGES],
    knowsAbout: ['Artificial Intelligence', 'Generative AI', 'Cloud Computing', 'Amazon Web Services (AWS)', 'AI in Education', 'Data Analytics', 'Python', 'EdTech', 'Video Production and Editing', 'Technology Communities', 'Hindi Poetry'],
    sameAs: [...SOCIAL_URLS],
    contactPoint: { '@type': 'ContactPoint', contactType: 'Collaborations & enquiries', email: EMAIL, url: LINKEDIN_URL, availableLanguage: [...LANGUAGES] },
    subjectOf: (['en', 'it'] as const).map((language) => ({ '@type': 'DigitalDocument', name: language === 'it' ? 'CV — profilo pubblico' : 'CV — public profile', url: `${BASE_URL}${CV_MARKDOWN_PATHS[language]}`, encodingFormat: 'text/markdown', inLanguage: BCP47_LOCALE[language] })),
  } satisfies WithContext<Person>
}
export function getWebSiteSchema(locale: Locale): WithContext<WebSite> {
  return { '@context': SCHEMA_CONTEXT, '@type': 'WebSite', '@id': `${BASE_URL}/#website`, name: FULL_NAME, url: BASE_URL, description: HOME_METADATA[locale].description, inLanguage: [BCP47_LOCALE.en, BCP47_LOCALE.it], image: socialSchemaImage('home', locale), author: { '@id': `${BASE_URL}/#person` }, publisher: { '@id': `${BASE_URL}/#person` } }
}
export function getLandingPageSchema(locale: Locale): WithContext<WebPage> {
  return { '@context': SCHEMA_CONTEXT, '@type': 'WebPage', '@id': `${BASE_URL}/${locale}`, url: `${BASE_URL}/${locale}`, name: HOME_METADATA[locale].title, description: HOME_METADATA[locale].description, inLanguage: BCP47_LOCALE[locale], isPartOf: { '@id': `${BASE_URL}/#website` }, about: { '@id': `${BASE_URL}/#person` }, primaryImageOfPage: socialSchemaImage('home', locale), significantLink: Object.values(MARKETING_PAGES).map((page) => `${BASE_URL}${page.paths[locale]}`) }
}
export function getJsonLdGraph(locale: Locale): Graph {
  const { '@context': _personContext, ...person } = getPersonSchema(locale)
  const { '@context': _websiteContext, ...website } = getWebSiteSchema(locale)
  return { '@context': SCHEMA_CONTEXT, '@graph': [person, website] }
}
