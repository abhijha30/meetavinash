import AboutSection from '@/components/cockpit/dock/sections/about'
import ContactSection from '@/components/cockpit/dock/sections/contact'
import ExperienceSection from '@/components/cockpit/dock/sections/experience'
import PoetryDockSection from '@/components/cockpit/dock/sections/poetry'
import ProjectsSection from '@/components/cockpit/dock/sections/projects'
import SkillsSection from '@/components/cockpit/dock/sections/skills'
import type { CockpitSection } from '@/lib/data/cockpit-sections'

export default function DockContent({
  section,
  onExit,
}: {
  section: CockpitSection
  onExit: () => void
}) {
  switch (section.id) {
    case 'about':
      return <AboutSection />
    case 'experience':
      return <ExperienceSection />
    case 'projects':
      return <ProjectsSection />
    case 'skills':
      return <SkillsSection />
    case 'poetry':
      return <PoetryDockSection />
    case 'contact':
      return <ContactSection onExit={onExit} />
  }
}
