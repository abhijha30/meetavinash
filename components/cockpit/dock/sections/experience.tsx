import { useI18n } from '@/lib/i18n'

const jobs = ['01', '02', '03', '04', '05', '06'] as const

export default function ExperienceSection() {
  const { t } = useI18n()
  return (
    <div className="dock-career">
      <ol>
        {jobs.map((id) => {
          const stack = t(`experience.${id}.context.stack.value`)
          return (
            <li key={id}>
              <div className="dock-job">
                <h3>{t(`experience.${id}.context.company.value`)}</h3>
                <span>{t(`experience.${id}.context.period.value`)}</span>
              </div>
              <p>{t(`experience.${id}.context.role.value`)}</p>
              <p className="dock-industry">
                {t(`cockpit.dock.industry.${id}`)} ·{' '}
                {t(`experience.${id}.context.location.value`)}
              </p>
              <div className="dock-responsibilities">
                {stack && stack !== '—' && (
                  <p>
                    <strong>{t('experience.context.stack')}</strong> {stack}
                  </p>
                )}
                <ul>
                  {([1, 2] as const).map((n) => {
                    const text = t(`experience.${id}.ownership.${n}`).trim()
                    if (!text) return null
                    return <li key={n}>{text}</li>
                  })}
                </ul>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
