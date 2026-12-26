import Link from 'next/link'
import BookingPopup from '@/components/landing/booking-popup'
import AppEvidence from '@/components/marketing/app-evidence'
import { MARKETING_COPY } from '@/components/marketing/marketing-copy'
import PortfolioEvidence from '@/components/marketing/portfolio-evidence'
import { AI_COPY, APP_COPY } from '@/components/marketing/service-copy'
import TeamExperience from '@/components/marketing/team-experience'
import BrandAvatar from '@/components/shared/brand-avatar'
import LanguageSwitcher from '@/components/shared/language-switcher'
import { CAL_BOOKING_URL, EMAIL_HREF, GITHUB_URL, NAME } from '@/lib/constants/contact'
import { PRIVACY_PATHS } from '@/lib/constants/site'
import type { Locale } from '@/lib/i18n/config'
import { MARKETING_PAGES, type MarketingPage } from '@/lib/seo/marketing-pages'

export default function MarketingPageContent({ locale, page }: { locale: Locale; page: MarketingPage }) {
  const base = MARKETING_COPY[locale]
  const overrides = { apps: APP_COPY[locale], ai: AI_COPY[locale], websites: {} }
  const t = { ...base, ...overrides[page] }
  const website = page === 'websites'
  const serviceId = { websites: 'web', apps: 'app', ai: 'ai' }[page]
  const servicePath = MARKETING_PAGES[page].paths[locale]
  return (
    <div className="landing marketing-page">
      <Link className="landing-skip" href="#main-content">{t.skip}</Link>
      <header className="landing-header">
        <Link className="landing-brand" href={`/${locale}`} aria-label={NAME}>
          <BrandAvatar />
          <span>{NAME}</span>
        </Link>
        <nav className="landing-header-links" aria-label={t.nav}>
          <Link className="landing-work-link" href={servicePath}>{t.websites}</Link>
          <LanguageSwitcher locale={locale} page={page} />
          <Link className="booking-link booking-link-compact" href={CAL_BOOKING_URL} target="_blank" rel="noopener noreferrer" data-track="booking_opened" aria-label={t.calendar} data-placement="header">
            <span className="booking-label-full">{t.calendar}</span>
            <span className="booking-label-short">{t.shortCalendar}</span>
          </Link>
        </nav>
      </header>
      <main id="main-content" className="marketing-main">
        <nav className="marketing-breadcrumb" aria-label="Breadcrumb">
          <Link href={`/${locale}`}>{t.home}</Link>
          <span aria-hidden="true">/</span>
          <span>{t.websites}</span>
        </nav>
        <section className="marketing-hero" aria-labelledby="marketing-heading">
          <h1 id="marketing-heading">{t.hero}</h1>
          <div className="marketing-hero-copy">
            <p>{t.intro}</p>
            <p className="marketing-price"><strong>{t.price}</strong><span>{t.priceNote}</span></p>
            <Link className="booking-link" href={CAL_BOOKING_URL} target="_blank" rel="noopener noreferrer" data-track="booking_opened" data-placement="service_hero" data-service={serviceId}>{t.book}</Link>
          </div>
        </section>
        {website && <PortfolioEvidence locale={locale} />}
        {(page === 'apps' || page === 'ai') && <AppEvidence locale={locale} />}
        <section className="marketing-section marketing-split" aria-labelledby="marketing-proof">
          <h2 id="marketing-proof">{t.proof}</h2>
          <div className="marketing-prose">
            <p>{t.proofBody}</p>
            <Link className="marketing-text-link" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">{locale === 'it' ? 'Esplora GitHub' : 'Explore GitHub'}</Link>
          </div>
        </section>
        {website && <TeamExperience locale={locale} />}
        <section className="marketing-section marketing-split" aria-labelledby="marketing-scope">
          <h2 id="marketing-scope">{t.scopeTitle}</h2>
          <div className="marketing-rows">{t.scopes.map(([title, body]) => (<div key={title}><h3>{title}</h3><p>{body}</p></div>))}</div>
        </section>
        <section className="marketing-section marketing-split" aria-labelledby="marketing-process">
          <h2 id="marketing-process">{t.processTitle}</h2>
          <ol className="marketing-rows marketing-process">{t.process.map(([title, body]) => (<li key={title}><h3>{title}</h3><p>{body}</p></li>))}</ol>
        </section>
        <section className="marketing-section marketing-split" aria-labelledby="marketing-faq">
          <h2 id="marketing-faq">{t.faqTitle}</h2>
          <div className="marketing-faq">{t.faqs.map(([question, answer]) => (<details key={question}><summary>{question}</summary><p>{answer}</p></details>))}</div>
        </section>
        <section className="marketing-contact" aria-labelledby="marketing-contact">
          <h2 id="marketing-contact">{t.contactTitle}</h2>
          <p>{t.contactBody}</p>
          <div className="marketing-contact-actions">
            <BookingPopup id={serviceId} className="booking-link" locale={locale} label={t.book} title={t.calendar} closeLabel={t.close} fallbackLabel={t.fallback} />
          </div>
          <Link className="marketing-text-link" href={EMAIL_HREF} data-track="contact_clicked" data-placement="service_footer" data-service={serviceId}>{t.email}</Link>
        </section>
      </main>
      <footer className="marketing-footer">
        <Link href={`/${locale}`}>{NAME}</Link>
        {(['websites', 'apps', 'ai'] as const).filter((key) => key !== page).map((key) => (
          <Link key={key} href={MARKETING_PAGES[key].paths[locale]} data-track="service_opened" data-placement="service_footer" data-service={{ websites: 'web', apps: 'app', ai: 'ai' }[key]}>
            {{ websites: base.websites, apps: APP_COPY[locale].websites, ai: AI_COPY[locale].websites }[key]}
          </Link>
        ))}
        <Link href={`/${locale}#poetry`} prefetch={false}>{locale === 'it' ? 'Poesia' : 'Poetry'}</Link>
        <Link href={`/${locale}#play`} prefetch={false}>{locale === 'it' ? 'Apri il cockpit 3D' : 'Play 3D CV'}</Link>
        <Link href={PRIVACY_PATHS[locale]}>Privacy</Link>
      </footer>
    </div>
  )
}
