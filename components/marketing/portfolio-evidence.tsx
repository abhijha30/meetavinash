import Image from 'next/image'
import Link from 'next/link'
import type { Locale } from '@/lib/i18n/config'

const COPY = {
  it: {
    body: 'Esplora il portfolio scorrendo i progetti oppure entra nel cockpit 3D per volare tra i pianeti dedicati a formazione, esperienza, progetti, competenze e poesia.',
    home: 'Esplora la homepage',
    play: 'Prova il cockpit 3D',
    landingAlt: 'Anteprima del portfolio 3D di Avinash Kumar Jha',
    cockpitAlt: 'Il cockpit 3D su mobile con astronauta e pianeti',
  },
  en: {
    body: 'Scroll through my projects and poetry or launch the 3D cockpit to fly between planets for About, Experience, Projects, Skills, Poetry, and Contact.',
    home: 'Explore the homepage',
    play: 'Launch 3D cockpit',
    landingAlt: 'Preview of Avinash Kumar Jha’s 3D portfolio cockpit',
    cockpitAlt: 'Avinash Kumar Jha’s 3D cockpit on mobile with astronaut and planets',
  },
} as const

export default function PortfolioEvidence({ locale }: { locale: Locale }) {
  const t = COPY[locale]
  return (
    <article className="website-proof portfolio-proof">
      <div className="portfolio-proof-views">
        <Image src={`/landing-v2/portfolio/website-${locale}.webp`} alt={t.landingAlt} priority width={1200} height={630} sizes="(max-width: 799px) 72vw, 460px" quality={90} />
        <Image src={`/landing-v2/portfolio/cockpit-mobile${locale === 'it' ? '-it' : ''}.jpg`} alt={t.cockpitAlt} width={390} height={844} sizes="(max-width: 799px) 22vw, 140px" quality={90} />
      </div>
      <div>
        <h2>Avinash Kumar Jha</h2>
        <p>{t.body}</p>
        <div className="portfolio-proof-actions">
          <Link className="hero-play" href={`/${locale}#play`} prefetch={false} data-track="project_opened" data-placement="service_proof" data-project="portfolio_cockpit">{t.play}</Link>
          <Link className="text-link" href={`/${locale}`} prefetch={false} data-track="project_opened" data-placement="service_proof" data-project="portfolio_website">{t.home}</Link>
        </div>
      </div>
    </article>
  )
}
