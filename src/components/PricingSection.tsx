import styles from './PricingSection.module.css'
import { createServerClient } from '@/lib/supabase/server'

export default async function PricingSection() {
  const supabase = createServerClient()
  const { data: plans } = await supabase
    .from('pricing_plans')
    .select('*')
    .eq('active', true)
    .order('order_index')

  return (
    <section className="section" id="harga" aria-labelledby="pricing-heading">
      <div className="container">
        <div className={styles.header}>
          <div className="section-label">Harga</div>
          <h2 className={`display-lg ${styles.title}`} id="pricing-heading">
            Investasi yang{' '}
            <span className="text-gradient">sepadan</span>
          </h2>
          <p className={`text-lg text-muted ${styles.desc}`}>
            Transparansi harga tanpa biaya tersembunyi. Pilih paket yang sesuai, atau hubungi kami untuk solusi custom.
          </p>
        </div>

        <div className={styles.grid} role="list">
          {plans?.map((plan) => (
            <div
              key={plan.id}
              className={`${styles.card} ${plan.is_featured ? styles.featured : ''} ${styles[`card--${plan.color}`]}`}
              role="listitem"
            >
              {plan.is_featured && (
                <div className={styles.popularBadge} aria-label="Paket terpopuler">
                  ✦ Paling Populer
                </div>
              )}

              <div className={styles.planTop}>
                <h3 className={styles.planName}>{plan.name}</h3>
                <p className={styles.planTagline}>{plan.tagline}</p>
              </div>

              <div className={styles.priceBlock}>
                {plan.unit ? (
                  <>
                    <span className={styles.pricePrefix}>Rp</span>
                    <span className={styles.price}>{plan.price}</span>
                    <span className={styles.priceUnit}>{plan.unit}</span>
                  </>
                ) : (
                  <span className={styles.priceCustom}>{plan.price}</span>
                )}
                <span className={styles.priceDuration}>{plan.duration}</span>
              </div>

              <div className={styles.divider} aria-hidden="true" />

              <ul className={styles.featureList} aria-label={`Fitur paket ${plan.name}`}>
                {plan.features.map((f: { text: string; included: boolean }, j: number) => (
                  <li key={j} className={`${styles.featureItem} ${!f.included ? styles.excluded : ''}`}>
                    {f.included ? (
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={styles.checkIcon} aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : (
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={styles.crossIcon} aria-hidden="true">
                        <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    )}
                    {f.text}
                  </li>
                ))}
              </ul>

              <a
                href="#kontak"
                className={`btn btn-lg ${plan.is_featured ? 'btn-primary' : 'btn-secondary'} ${styles.planBtn}`}
                id={`pricing-cta-${plan.name.toLowerCase()}`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p className={`text-sm text-muted ${styles.note}`}>
          * Harga belum termasuk konten & copywriting. Konsultasi gratis untuk kebutuhan spesifik.
        </p>
      </div>
    </section>
  )
}
