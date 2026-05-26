import styles from './PricingSection.module.css'

const PLANS = [
  {
    name: 'Starter',
    tagline: 'Untuk bisnis baru yang butuh kehadiran online',
    price: '1-2,5',
    unit: 'juta',
    duration: 'sekali bayar',
    features: [
      { text: 'Website 5 halaman', included: true },
      { text: 'Desain custom (template based)', included: true },
      { text: 'Responsive mobile', included: true },
      { text: 'SEO basic on-page', included: true },
      { text: 'Form kontak', included: true },
      { text: 'Domain + Hosting 1 tahun', included: true },
      { text: 'CMS / Admin panel', included: false },
      { text: 'Integrasi API eksternal', included: false },
      { text: 'Revisi unlimited', included: false },
    ],
    cta: 'Pilih Starter',
    featured: false,
    color: 'default',
  },
  {
    name: 'Professional',
    tagline: 'Solusi lengkap untuk bisnis yang serius tumbuh',
    price: '5',
    unit: 'juta',
    duration: 'sekali bayar',
    features: [
      { text: 'Website hingga 15 halaman', included: true },
      { text: 'Desain custom 100% original', included: true },
      { text: 'Responsive semua device', included: true },
      { text: 'SEO full optimization', included: true },
      { text: 'Form + Live Chat integration', included: true },
      { text: 'Domain + Hosting 1 tahun', included: true },
      { text: 'CMS / Admin panel', included: true },
      { text: 'Integrasi 1 API eksternal', included: true },
      { text: 'Revisi unlimited (30 hari)', included: true },
    ],
    cta: 'Pilih Professional',
    featured: true,
    color: 'gradient',
  },
  {
    name: 'Enterprise',
    tagline: 'Untuk kebutuhan kompleks & skala besar',
    price: 'Custom',
    unit: '',
    duration: 'diskusi bersama',
    features: [
      { text: 'Halaman & fitur unlimited', included: true },
      { text: 'Desain sistem yang komprehensif', included: true },
      { text: 'Web App / SaaS development', included: true },
      { text: 'SEO + Performance audit', included: true },
      { text: 'Integrasi API & third-party unlimited', included: true },
      { text: 'Custom CMS & dashboard', included: true },
      { text: 'Dedicated project manager', included: true },
      { text: 'Support & maintenance 6 bulan', included: true },
      { text: 'SLA & priority response', included: true },
    ],
    cta: 'Hubungi Kami',
    featured: false,
    color: 'dark',
  },
]

export default function PricingSection() {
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
          {PLANS.map((plan, i) => (
            <div
              key={i}
              className={`${styles.card} ${plan.featured ? styles.featured : ''} ${styles[`card--${plan.color}`]}`}
              role="listitem"
            >
              {plan.featured && (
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
                {plan.features.map((f, j) => (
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
                className={`btn btn-lg ${plan.featured ? 'btn-primary' : 'btn-secondary'} ${styles.planBtn}`}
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
