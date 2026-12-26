import Image from 'next/image'
import Link from 'next/link'
import { ID_CARDS_REPO_URL, LINKEDIN_URL } from '@/lib/constants/contact'
import type { Locale } from '@/lib/i18n/config'

const HIGHLIGHTS = [
  {
    id: 'cloud_101',
    name: 'Cloud 101 · AWS SBGL',
    href: LINKEDIN_URL,
    image: '/blog/images/cloud-101.jpg',
    body: {
      en: 'Beginner-friendly AWS workshops, starter decks, and community mentoring for student builders.',
      it: 'Workshop introduttivi su AWS, guide pratiche e mentoring per studenti e community builder.',
    },
  },
  {
    id: 'gdg_noida_directory',
    name: 'GDG Noida Volunteer Hub',
    href: ID_CARDS_REPO_URL,
    image: '/blog/images/gdg-noida-directory.jpg',
    body: {
      en: 'Volunteer directory and attendee card system built with Next.js, TypeScript, and Supabase.',
      it: 'Directory volontari e card digitali sviluppate con Next.js, TypeScript e Supabase.',
    },
  },
] as const

export default function AppEvidence({ locale }: { locale: Locale }) {
  return (
    <div className="marketing-app-evidence">
      {HIGHLIGHTS.map((item) => (
        <Link key={item.id} href={item.href} className="project-proof" target="_blank" rel="noopener noreferrer" data-track="project_opened" data-placement="service_proof" data-project={item.id}>
          <div style={{ position: 'relative', aspectRatio: '16 / 10', overflow: 'hidden', borderRadius: 4, marginBottom: 16 }}>
            <Image src={item.image} alt={item.name} fill sizes="(max-width: 799px) 100vw, 520px" style={{ objectFit: 'cover' }} quality={90} />
          </div>
          <div className="project-title-row"><h2>{item.name}</h2></div>
          <p>{item.body[locale]}</p>
        </Link>
      ))}
    </div>
  )
}
