import { makeT } from '@/components/landing/i18n'
import type { Locale } from '@/lib/i18n/config'

const BRANDS = [
  { id: 'gsa', name: 'Google Student Ambassador', kind: 'community' },
  { id: 'aws', name: 'AWS Student Builder', kind: 'community' },
  { id: 'gdg', name: 'GDG Noida', kind: 'community' },
  { id: 'niepa', name: 'NIEPA · New Delhi', kind: 'education' },
  { id: 'mist', name: 'Mist Avinya Technologies', kind: 'team' },
  { id: 'its', name: 'ITS Ghaziabad', kind: 'education' },
  { id: 'wishfin', name: 'WISHFIN.COM', kind: 'team' },
  { id: 'deloitte', name: 'Deloitte Simulation', kind: 'personal' },
] as const

const BRAND_ROWS = [BRANDS.slice(0, 3), BRANDS.slice(3, 6), BRANDS.slice(6)]

function BrandMark({
  brand,
  relationship,
}: {
  brand: (typeof BRANDS)[number]
  relationship: string
}) {
  return (
    <>
      <div className="brand-image">
        <span className="brand-wordmark">{brand.name}</span>
      </div>
      <span>{relationship}</span>
    </>
  )
}

export default function BrandsSection({ locale }: { locale: Locale }) {
  const t = makeT(locale)
  return (
    <section
      id="brands"
      className="brands-scene"
      aria-labelledby="brands-heading"
    >
      <div className="brands-heading">
        <h2 id="brands-heading">{t('home.brands.title')}</h2>
        <p>{t('home.brands.body')}</p>
      </div>
      <div className="brands-wall" aria-hidden="true">
        {BRAND_ROWS.map((row) => (
          <div className="brands-row" key={row[0]?.id}>
            <div className="brands-track">
              {[0, 1].map((copy) => (
                <div className="brands-run" key={copy}>
                  {[0, 1].map((repeat) =>
                    row.map((brand) => (
                      <div
                        className={`brand-item brand-item-${brand.id}`}
                        key={`${repeat}-${brand.id}`}
                      >
                        <BrandMark
                          brand={brand}
                          relationship={t(`home.brands.${brand.kind}`)}
                        />
                      </div>
                    ))
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <ul className="brands-static">
        {BRANDS.map((brand) => (
          <li className={`brand-item brand-item-${brand.id}`} key={brand.id}>
            <BrandMark
              brand={brand}
              relationship={t(`home.brands.${brand.kind}`)}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
