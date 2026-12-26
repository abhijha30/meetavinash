import type { Locale } from '@/lib/i18n/config'

const COPY = {
  it: {
    title: 'Esperienze e ruoli',
    firstTitle: 'Mist Avinya Technologies',
    firstDesc: 'AWS Cloud Consultant (Aprile 2026 – Settembre 2026), Noida.',
    secondTitle: 'GDG Noida & ITS Ghaziabad',
    secondDesc: 'Volontario GDG Noida (video & community) e Design Lead / Placement Coordinator presso ITS.',
  },
  en: {
    title: 'Experience & Community Roles',
    firstTitle: 'Mist Avinya Technologies',
    firstDesc: 'AWS Cloud Consultant (April 2026 – September 2026), Noida.',
    secondTitle: 'GDG Noida & ITS Ghaziabad',
    secondDesc: 'GDG Noida Volunteer (video production & hosting) and Design Lead / Placement Coordinator at ITS.',
  },
} as const

export default function TeamExperience({ locale }: { locale: Locale }) {
  const t = COPY[locale]
  return (
    <section className="team-proof" aria-labelledby="team-proof-heading">
      <h3 id="team-proof-heading">{t.title}</h3>
      <dl className="team-proof-roles">
        <div><dt>{t.firstTitle}</dt><dd>{t.firstDesc}</dd></div>
        <div><dt>{t.secondTitle}</dt><dd>{t.secondDesc}</dd></div>
      </dl>
    </section>
  )
}
