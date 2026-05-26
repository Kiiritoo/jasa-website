import styles from './ServicesSection.module.css'

const SERVICES = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2" /><polyline points="8 21 12 17 16 21" />
      </svg>
    ),
    title: 'Company Profile',
    desc: 'Website representatif yang membangun kepercayaan dan memperkuat brand identity bisnis Anda secara profesional.',
    features: ['Desain premium custom', 'SEO-optimized', 'CMS mudah dikelola', 'Responsive semua device'],
    color: 'violet',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: 'Landing Page',
    desc: 'Halaman konversi tinggi yang dirancang khusus untuk mengubah pengunjung menjadi pelanggan nyata.',
    features: ['Conversion-focused', 'A/B test ready', 'Fast loading < 2s', 'Integrasi CRM/email'],
    color: 'cyan',
    featured: true,
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
      </svg>
    ),
    title: 'E-Commerce',
    desc: 'Toko online lengkap dengan sistem pembayaran, manajemen stok, dan pengalaman belanja yang menyenangkan.',
    features: ['Payment gateway', 'Admin dashboard', 'Inventory system', 'Mobile-first UX'],
    color: 'violet',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    title: 'Web App Custom',
    desc: 'Aplikasi web berfitur lengkap yang disesuaikan dengan kebutuhan bisnis spesifik dan alur kerja unik Anda.',
    features: ['Full-stack development', 'Real-time features', 'API integration', 'Scalable architecture'],
    color: 'cyan',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
    title: 'Redesign & Revamp',
    desc: 'Transformasi website lama Anda menjadi pengalaman digital modern yang segar, cepat, dan relevan.',
    features: ['UX audit menyeluruh', 'Performance boost', 'Modern tech stack', 'Data migration'],
    color: 'violet',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      </svg>
    ),
    title: 'Maintenance & Support',
    desc: 'Jaminan ketenangan pikiran dengan monitoring 24/7, update berkala, dan dukungan teknis responsif.',
    features: ['Monitoring 24/7', 'Backup otomatis', 'Update rutin', 'Priority support'],
    color: 'cyan',
  },
]

export default function ServicesSection() {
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
          {SERVICES.map((service, i) => (
            <article
              key={i}
              className={`${styles.card} ${service.featured ? styles.featured : ''}`}
              role="listitem"
            >
              {service.featured && (
                <div className={styles.featuredBadge} aria-label="Layanan terpopuler">
                  ⭐ Paling Populer
                </div>
              )}
              <div className={`${styles.iconWrap} ${styles[`icon--${service.color}`]}`}>
                {service.icon}
              </div>
              <h3 className={`display-md ${styles.cardTitle}`}>{service.title}</h3>
              <p className={`text-muted ${styles.cardDesc}`}>{service.desc}</p>
              <ul className={styles.featureList} aria-label={`Fitur ${service.title}`}>
                {service.features.map((f, j) => (
                  <li key={j} className={styles.feature}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#kontak" className={`btn ${service.featured ? 'btn-primary' : 'btn-secondary'} ${styles.cardBtn}`}>
                Konsultasi Gratis
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
