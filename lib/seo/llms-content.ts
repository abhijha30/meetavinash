import { EMAIL, GITHUB_URL, ID_CARDS_REPO_URL, LINKEDIN_URL, PORTFOLIO_REPO_URL } from '@/lib/constants/contact'
import { BASE_URL, CV_MARKDOWN_PATHS } from '@/lib/constants/site'
import { MARKETING_PAGES } from '@/lib/seo/marketing-pages'

const pageLinks = Object.values(MARKETING_PAGES)
  .flatMap((page) => (['it', 'en'] as const).map((locale) => `- [${page.title[locale]} (${locale.toUpperCase()})](${BASE_URL}${page.paths[locale]}): ${page.description[locale]}`))
  .join('\n')

export const LLMS_PUBLIC = `# Avinash Kumar Jha

> Turning Curiosity into Capability. AI Student (MAAIE, NIEPA) · Cloud & Generative AI Enthusiast · AWS Student Builder Community Leader (SBGL) · Google Student Ambassador · AWS Certified AI Practitioner · GDG Noida Volunteer · Video Editor · Hindi Poet. Based in Ghaziabad, Uttar Pradesh, India.

## Website

- [Homepage — English](${BASE_URL}/en): interactive 3D cockpit portfolio, projects, poetry and contact.
- [Homepage — Italiano](${BASE_URL}/it): portfolio 3D interattivo, progetti, poesia e contatti.
${pageLinks}

## Featured Work & Communities

- [Cloud 101 — AWS SBGL](${BASE_URL}/en/blog/cloud-101-aws-community): hands-on AWS Student Builder Community workshop, deck and brochure.
- [GDG Noida — Video Editor & Trailers](${BASE_URL}/en/blog/gdg-noida-video-production): event trailers, motion intros and visual production for GDG Noida.
- [GDG Noida Volunteer Directory](${ID_CARDS_REPO_URL}): volunteer hub built with Next.js, TypeScript, Supabase and Vercel.
- [Portfolio Cockpit 3D](${PORTFOLIO_REPO_URL}): interactive Three.js space portfolio with playable planets including About, Experience, Projects, Skills, Poetry and Contact.
- [BhashaShrota](${BASE_URL}/en/blog/bhashashrota-voice-ai): real-time spoken language recognition and translation prototype using Bhashini and Anuvadini.
- [GateFlow Event Portal](${BASE_URL}/en/blog/gateflow-event-portal): Python (Flask/FastAPI) and Supabase portal for campus registrations and QR tickets.
- [AI in Education — NIEPA](${BASE_URL}/en/blog/ai-in-education-niepa): Master of Arts in Artificial Intelligence in Education (MAAIE) studies at NIEPA.
- [Beyond Hallucinations Keynote](${BASE_URL}/en/blog/beyond-hallucinations-talk): technical talk at GDG Noida Data & GenAI Nexus 8.0.

## CV & Contact

- [Public CV (English Markdown)](${BASE_URL}${CV_MARKDOWN_PATHS.en}): verified education, experience, certifications and skills.
- [Public CV (Italian Markdown)](${BASE_URL}${CV_MARKDOWN_PATHS.it}): profilo pubblico in Markdown.
- [LinkedIn](${LINKEDIN_URL}): primary professional profile.
- [GitHub](${GITHUB_URL}): open-source code and experiments.
- [Email](mailto:${EMAIL}): direct contact (${EMAIL}).
`
