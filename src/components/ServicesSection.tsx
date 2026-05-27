import styles from './ServicesSection.module.css'
import { createServerClient } from '@/lib/supabase/server'
import { getServiceIcon } from '@/lib/icons'

export default async function ServicesSection() {
  const supabase = createServerClient()
  const { data: services } = await supabase
    .from('services')
    .select('*')
    .eq('active', true)
    .order('order_index')

  return (
    <section className="section" id="layanan" aria-labelledby="services-heading">
      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <div className="section-label">Layanan</div>
          <h2 className={`display-lg ${styles.title}`} id="services-heading">
            Solusi digital untuk{' '}
            <span className="text-gradient">setiap kebutuhan</span>
          </h2>
          <p className={`text-lg text-muted ${styles.desc}`}>
            Dari website sederhana hingga aplikasi kompleks, kami hadir dengan keahlian dan dedikasi penuh.
          </p>
        </div>

        {/* Grid */}
        <div className={styles.grid} role="list">
          {services?.map((service) => (
            <article
              key={service.id}
              className={`${styles.card} ${service.is_featured ? styles.featured : ''}`}
              role="listitem"
            >
              {service.is_featured && (
                <div className={styles.featuredBadge} aria-label="Layanan terpopuler">
                  ⭐ Paling Populer
                </div>
              )}
              <div className={`${styles.iconWrap} ${styles[`icon--${service.color}`]}`}>
                {getServiceIcon(service.icon_name)}
              </div>
              <h3 className={`display-md ${styles.cardTitle}`}>{service.title}</h3>
              <p className={`text-muted ${styles.cardDesc}`}>{service.description}</p>
              <ul className={styles.featureList} aria-label={`Fitur ${service.title}`}>
                {service.features.map((f: string, j: number) => (
                  <li key={j} className={styles.feature}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#kontak" className={`btn ${service.is_featured ? 'btn-primary' : 'btn-secondary'} ${styles.cardBtn}`}>
                Konsultasi Gratis
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
