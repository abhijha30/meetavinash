import {
  GITHUB_URL,
  ID_CARDS_REPO_URL,
  LINKEDIN_URL,
  PORTFOLIO_REPO_URL,
} from '@/lib/constants/contact'
import type { Locale } from '@/lib/i18n/config'

export function featuredProjects(_locale: Locale) {
  return [
    {
      id: 'cloud_101',
      name: 'Student Attendance Management System',
      cover: 'cloud-101',
      article: 'cloud-101-aws-community',
      href: 'https://itsugplacement.vercel.app/',
      action: 'site',
    },
    {
      id: 'gdg_noida_video',
      name: 'GDG Noida — Video Editor & Trailers',
      cover: 'gdg-noida-video',
      article: 'gdg-noida-video-production',
      href: LINKEDIN_URL,
      action: 'site',
    },
    {
      id: 'gdg_noida_directory',
      name: 'GDG Noida Volunteer Directory',
      cover: 'gdg-noida-directory',
      article: 'gdg-noida-volunteer-directory',
      href: ID_CARDS_REPO_URL,
      action: 'code',
    },
    {
      id: 'portfolio_cockpit',
      name: 'Portfolio Cockpit 3D',
      cover: 'portfolio-cockpit',
      article: 'portfolio-cockpit-3d',
      href: '#play',
      action: 'play',
      source: PORTFOLIO_REPO_URL,
    },
    {
      id: 'bhashashrota',
      name: 'BhashaShrota',
      cover: 'bhashashrota',
      article: 'bhashashrota-voice-ai',
      href: GITHUB_URL,
      action: 'code',
    },
    {
      id: 'gateflow',
      name: 'GateFlow Event Portal',
      cover: 'gateflow',
      article: 'gateflow-event-portal',
      href: GITHUB_URL,
      action: 'code',
    },
    {
      id: 'niepa_ai_edtech',
      name: 'AI in Education — NIEPA',
      cover: 'niepa-ai-edtech',
      article: 'ai-in-education-niepa',
      href: LINKEDIN_URL,
      action: 'site',
    },
    {
      id: 'beyond_hallucinations',
      name: 'Beyond Hallucinations Keynote',
      cover: 'beyond-hallucinations',
      article: 'beyond-hallucinations-talk',
      href: LINKEDIN_URL,
      action: 'site',
    },
  ] as const
}

export const toolsAndExperiments = [
  {
    id: 'aws_sbgl',
    name: 'AWS Student Builder Community',
    href: LINKEDIN_URL,
  },
  {
    id: 'google_student_ambassador',
    name: 'Google Student Ambassador',
    href: LINKEDIN_URL,
  },
  {
    id: 'gdg_noida',
    name: 'GDG Noida Volunteer & Production',
    href: LINKEDIN_URL,
  },
  {
    id: 'manmauji_poetry',
    name: 'मनमौजी (Manmauji) — Hindi Poetry',
    href: '#poetry',
  },
  {
    id: 'github_profile',
    name: 'GitHub Experiments',
    href: GITHUB_URL,
  },
] as const
