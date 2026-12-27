import '@/components/landing/play-hero.css'
import Image from 'next/image'
import Link from 'next/link'
import BrandsSection from '@/components/landing/brands-section'
import HeroIdentity from '@/components/landing/hero-identity'
import HomeCockpitHero from '@/components/landing/home-cockpit-hero'
import { makeT } from '@/components/landing/i18n'
import LandingMotion from '@/components/landing/landing-motion'
import PoetrySection from '@/components/landing/poetry-section'
import ProjectIndex from '@/components/landing/project-index'
import ServicesSection from '@/components/landing/services-section'
import BrandAvatar from '@/components/shared/brand-avatar'
import LanguageSwitcher from '@/components/shared/language-switcher'
import {
  CAL_BOOKING_URL,
  EMAIL_HREF,
  GITHUB_URL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  NAME,
  X_URL,
} from '@/lib/constants/contact'
import { PRIVACY_PATHS } from '@/lib/constants/site'
import type { Locale } from '@/lib/i18n/config'

function Arrow() {
  return (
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
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SocialIconLinks() {
  return (
    <div className="contact-social-icons" aria-label="Social links">
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram (@meetavinashh)"
        title="Instagram"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
          <circle cx="12" cy="12" r="4.5" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      </a>
      <a
        href={X_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="X (@i_avinashjha)"
        title="X"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      </a>
      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub (abhijha30)"
        title="GitHub"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
      </a>
    </div>
  )
}

export function BookingLink({
  label,
  shortLabel,
  compact = false,
}: {
  label: string
  shortLabel?: string
  compact?: boolean
}) {
  const className = compact
    ? 'booking-link booking-link-compact'
    : 'booking-link'
  return (
    <Link
      href={CAL_BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={label}
      data-track="booking_opened"
    >
      <span className={shortLabel ? 'booking-label-full' : undefined}>
        {label}
      </span>
      {shortLabel && (
        <span className="booking-label-short" aria-hidden="true">
          {shortLabel}
        </span>
      )}
      <Arrow />
    </Link>
  )
}

function NameLines() {
  return (
    <>
      <span className="hero-name-outline">Avinash</span>{' '}
      <strong>
        Jha<span className="name-period">.</span>
      </strong>
    </>
  )
}

export default function LandingPage({ locale }: { locale: Locale }) {
  const t = makeT(locale)
  const sections = ['play', 'intro', 'work', 'contact', 'poetry', 'brands'].map(
    (id) => ({
      id,
      label: t(`home.nav.${id}`),
    })
  )

  return (
    <LandingMotion
      className=""
      sections={sections}
      labels={{
        navigation: t('home.nav.label'),
        section: t('home.nav.section'),
        pause: t('home.motion.pause'),
        resume: t('home.motion.resume'),
      }}
    >
      <Link className="landing-skip" href="#intro">
        {t('home.skip')}
      </Link>
      <header className="landing-header landing-header-home">
        <Link className="landing-brand" href={`/${locale}`} aria-label={NAME}>
          <BrandAvatar />
          <span>{NAME}</span>
        </Link>
        <nav
          className="landing-header-links"
          aria-label={t('home.header.label')}
        >
          <Link className="landing-work-link" href="#work">
            {t('home.nav.work')}
          </Link>
          <Link className="landing-work-link" href="#poetry">
            {t('home.nav.poetry')}
          </Link>
          <Link className="landing-work-link" href="#contact">
            {t('home.nav.contact')}
          </Link>
          <Link
            className="landing-work-link landing-blog-link"
            href="/en/blog"
            hrefLang="en"
          >
            {t('home.nav.blog')}
          </Link>
          <LanguageSwitcher locale={locale} />
          <BookingLink
            label={t('home.book')}
            shortLabel={t('home.book.short')}
            compact
          />
        </nav>
      </header>

      <main id="main-content">
        <HomeCockpitHero
          locale={locale}
          copy={{
            titleLine1: t('home.playHero.titleLine1'),
            titleLine2: t('home.playHero.titleLine2'),
            role: t('home.playHero.role'),
            lead: t('home.playHero.lead'),
            cta: t('home.playHero.cta'),
            scroll: t('home.playHero.scroll'),
            exit: t('cockpit.flight.exitToSite'),
          }}
        />

        <section
          id="intro"
          className="hero-scene"
          data-cinema-scene
          aria-labelledby="intro-heading"
        >
          <div className="cinema-stage hero-stage">
            <div className="cinema-world" aria-hidden="true">
              <HeroIdentity />
            </div>
            <div className="hero-shade" aria-hidden="true" />
            <div className="hero-composition">
              <div className="hero-copy">
                <div lang="en" className="hero-title" data-hero-glitch="title">
                  <h2 id="intro-heading" className="hero-name">
                    <NameLines />
                  </h2>
                  <div
                    className="hero-name hero-name-ghost hero-name-echo"
                    aria-hidden="true"
                  >
                    <NameLines />
                  </div>
                  <div
                    className="hero-name hero-name-ghost hero-name-cut"
                    aria-hidden="true"
                  >
                    <NameLines />
                  </div>
                </div>
                <p className="hero-role" data-hero-glitch="copy">
                  {t('home.hero.role')}
                </p>
                <div className="hero-actions">
                  <BookingLink label={t('home.book')} />
                  <Link className="hero-play" href="#play">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="m8 5 11 7-11 7V5Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {t('home.hero.play')}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="flight-view" data-flight-view aria-hidden="true" />
        <section
          id="work"
          className="flight-stop"
          aria-labelledby="work-heading"
        >
          <div className="flight-opening" data-flight-opening>
            <h2 id="work-heading">
              <span>{t('home.work.first')}</span>{' '}
              <strong>
                {t('home.work.title')}
                <span className="name-period">.</span>
              </strong>
            </h2>
          </div>
          <ProjectIndex locale={locale} />
        </section>

        <section
          id="contact"
          className="flight-stop"
          aria-labelledby="contact-heading"
        >
          <span id="services" aria-hidden="true" />
          <div
            className="contact-landscape"
            data-contact-film
            data-parallax
            aria-hidden="true"
          >
            <Image
              src="/landing-v2/contact-video/lunar-loop-poster.jpg"
              alt=""
              fill
              quality={90}
              sizes="100vw"
            />
            <video
              data-src="/landing-v2/contact-video/lunar-loop.mp4"
              loop
              muted
              playsInline
              preload="none"
              tabIndex={-1}
            />
          </div>
          <div className="flight-panel">
            <div className="contact-composition">
              <div className="contact-main">
                <div>
                  <h2 id="contact-heading">
                    <span>{t('home.contact.line1')}</span>{' '}
                    <strong>
                      {t('home.contact.line2')}
                      <span className="name-period">.</span>
                    </strong>
                  </h2>
                  <p className="section-lead">{t('home.contact.body')}</p>
                  <div className="contact-actions">
                    <BookingLink label={t('home.book')} />
                    <Link
                      className="contact-email"
                      href={EMAIL_HREF}
                      data-track="contact_clicked"
                      data-placement="home_contact"
                    >
                      {t('home.contact.email')}
                    </Link>
                  </div>
                  <SocialIconLinks />
                </div>
                <div className="landing-pad" data-landing-pad />
              </div>
              <ServicesSection locale={locale} />
            </div>
          </div>
        </section>

        <div className="landing-end">
          <PoetrySection
            copy={{
              eyebrow: t('home.poetry.eyebrow'),
              titleLine1: t('home.poetry.line1'),
              titleLine2: t('home.poetry.line2'),
              body: t('home.poetry.body'),
              bookLabel: t('home.poetry.bookLabel'),
              readCockpit: t('home.poetry.cockpitCta'),
            }}
          />
          <BrandsSection locale={locale} />
          <div className="contact-footer">
            <div className="contact-socials">
              <Link
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </Link>
              <Link href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                GitHub
              </Link>
              <Link
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </Link>
              <Link href={X_URL} target="_blank" rel="noopener noreferrer">
                X
              </Link>
              <Link href="/en/blog" hrefLang="en">
                {t('home.nav.blog')}
              </Link>
              <Link href={PRIVACY_PATHS[locale]}>Privacy</Link>
            </div>
            <Link className="cockpit-invitation" href="#play">
              <span>{t('home.cockpit')}</span>
              <Arrow />
            </Link>
          </div>
        </div>
      </main>
    </LandingMotion>
  )
}
