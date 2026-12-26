import type { Route } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { makeT } from '@/components/landing/i18n'
import BrandAvatar from '@/components/shared/brand-avatar'
import type { ArticleSummary } from '@/lib/blog/source'
import { NAME } from '@/lib/constants/contact'

export const BLOG_PATH = '/en/blog' as Route
export const articlePath = (slug: string) => `/en/blog/${slug}` as Route
export const FEED_PATH = '/feed.xml'

export const BLOG_COPY = {
  title: 'Notes & Stories',
  lead: 'Notes from building with AI and AWS, producing event visuals for GDG Noida, studying AI in Education at NIEPA, and writing Hindi poetry.',
  metaTitle: `Notes & Stories · ${NAME}`,
  metaDescription:
    'Stories and project write-ups by Avinash Kumar Jha on AI, AWS Cloud, GDG Noida video production, EdTech at NIEPA, and creative tech.',
  empty: 'No articles yet.',
  back: 'All articles',
  source: 'Article on GitHub',
  feed: 'RSS feed',
  byline: 'Written by Avinash Kumar Jha',
  backNav: 'Articles navigation',
  minutes: (n: number) => `${n}-minute read`,
} as const

const t = makeT('en')

export function BlogHeader() {
  return (
    <>
      <Link className="landing-skip" href="#main-content">
        {t('home.skip')}
      </Link>
      <header className="landing-header">
        <Link className="landing-brand" href="/en" aria-label={NAME}>
          <BrandAvatar />
          <span>{NAME}</span>
        </Link>
        <nav
          className="landing-header-links"
          aria-label={t('home.header.label')}
        >
          <Link
            className="landing-work-link landing-blog-link blog-nav-current"
            href={BLOG_PATH}
            aria-current="page"
          >
            {t('home.nav.blog')}
          </Link>
        </nav>
      </header>
    </>
  )
}

const DATE_FORMAT = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'long',
  timeZone: 'UTC',
})

export function ArticleMeta({ article }: { article: ArticleSummary }) {
  return (
    <p className="blog-meta">
      <time dateTime={article.date}>
        {DATE_FORMAT.format(new Date(`${article.date}T00:00:00Z`))}
      </time>
      <span>{BLOG_COPY.minutes(article.minutes)}</span>
    </p>
  )
}

export function ArticleCover({
  article,
  sizes,
  priority = false,
}: {
  article: ArticleSummary
  sizes: string
  priority?: boolean
}) {
  if (!article.cover) return null
  return (
    <div className="blog-cover">
      <Image
        src={article.cover.src}
        alt={article.cover.alt}
        fill
        sizes={sizes}
        priority={priority}
      />
    </div>
  )
}

export function ArticleByline() {
  return (
    <div className="blog-byline">
      <Image
        className="blog-byline-avatar"
        src="/landing-v2/avinash-avatar.webp"
        alt=""
        width={56}
        height={56}
        sizes="56px"
      />
      <p className="blog-byline-name">{BLOG_COPY.byline}</p>
    </div>
  )
}
