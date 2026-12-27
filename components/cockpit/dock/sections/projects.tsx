import Image from 'next/image'
import Link from 'next/link'
import DockIcon from '@/components/cockpit/dock/dock-icon'
import {
  GITHUB_URL,
  ID_CARDS_REPO_URL,
  LINKEDIN_URL,
  PORTFOLIO_REPO_URL,
} from '@/lib/constants/contact'
import { useI18n } from '@/lib/i18n'

const projects = [
  { id: 'cloud101', href: 'https://itsugplacement.vercel.app/', art: 'cloud-101' },
  { id: 'gdgNoidaVideo', href: LINKEDIN_URL, art: 'gdg-noida-video' },
  { id: 'gdgDirectory', href: ID_CARDS_REPO_URL, art: 'gdg-noida-directory' },
  { id: 'portfolio', href: PORTFOLIO_REPO_URL, art: 'portfolio-cockpit' },
  { id: 'bhashashrota', href: GITHUB_URL, art: 'bhashashrota' },
  { id: 'gateflow', href: GITHUB_URL, art: 'gateflow' },
  { id: 'niepaEdtech', href: LINKEDIN_URL, art: 'niepa-ai-edtech' },
  {
    id: 'beyondHallucinations',
    href: LINKEDIN_URL,
    art: 'beyond-hallucinations',
  },
] as const

export default function ProjectsSection() {
  const { t } = useI18n()
  return (
    <ul className="dock-projects">
      {projects.map((project) => (
        <li key={project.id}>
          <Link
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            prefetch={false}
          >
            <span className="dock-thumb">
              <Image
                src={`/blog/images/${project.art}.jpg`}
                fill
                alt=""
                unoptimized
              />
            </span>
            <div>
              <h3>{t(`projects.${project.id}.title`)}</h3>
              <p>{t(`projects.${project.id}.desc`)}</p>
              <span className="dock-outgoing">
                {t(`projects.${project.id}.link`)}{' '}
                <DockIcon name="arrow" size={16} />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}
