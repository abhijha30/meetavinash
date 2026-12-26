import type { Locale } from '@/lib/i18n/config'

export default function CaseDetails({ locale }: { locale: Locale }) {
  return (
    <section className="marketing-section marketing-split">
      <h2>{locale === 'it' ? 'Progetti e community' : 'Projects & Community'}</h2>
      <div className="marketing-prose">
        <p>{locale === 'it' ? 'Esplora i progetti nella homepage o nel cockpit 3D.' : 'Explore featured projects on the homepage or inside the interactive 3D cockpit.'}</p>
      </div>
    </section>
  )
}
