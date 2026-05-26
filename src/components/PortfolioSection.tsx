import styles from './PortfolioSection.module.css'

const PROJECTS = [
  {
    title: 'Ruang Kopi — Brand Website',
    category: 'Company Profile',
    desc: 'Website premium untuk brand kopi artisanal dengan storytelling visual yang kuat dan pengalaman immersive.',
    tags: ['Next.js', 'Framer Motion', 'Sanity CMS'],
    gradient: 'linear-gradient(135deg, #7c5cfc 0%, #c084fc 100%)',
    metrics: [
      { val: '+240%', label: 'Traffic' },
      { val: '0.8s', label: 'Load Time' },
    ],
  },
  {
    title: 'Arkana Property — Landing Page',
    category: 'Landing Page',
    desc: 'Landing page high-conversion untuk developer properti dengan 3D visualization dan form terintegrasi CRM.',
    tags: ['React', 'GSAP', 'HubSpot API'],
    gradient: 'linear-gradient(135deg, #22d3ee 0%, #7c5cfc 100%)',
    metrics: [
      { val: '+180%', label: 'Leads' },
      { val: '4.2%', label: 'Conversion' },
    ],
  },
  {
    title: 'Warung Digital — E-Commerce',
    category: 'E-Commerce',
    desc: 'Platform marketplace untuk UMKM lokal dengan fitur manajemen multi-vendor dan payment gateway lengkap.',
    tags: ['Next.js', 'Stripe', 'PostgreSQL'],
    gradient: 'linear-gradient(135deg, #10b981 0%, #22d3ee 100%)',
    metrics: [
      { val: '500+', label: 'Produk' },
      { val: '98%', label: 'Uptime' },
    ],
  },
  {
    title: 'MediQ — Health Dashboard',
    category: 'Web App',
    desc: 'Aplikasi manajemen klinik dengan real-time scheduling, rekam medis digital, dan laporan analitik mendalam.',
    tags: ['React', 'Node.js', 'WebSocket'],
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
    metrics: [
      { val: '1200+', label: 'Pasien' },
      { val: '60%', label: 'Efisiensi' },
    ],
  },
  {
    title: 'Kreatif Agency — Portfolio',
    category: 'Company Profile',
    desc: 'Website agency kreatif dengan animasi lush dan gallery portfolio yang memukau para klien potensial.',
    tags: ['Next.js', 'Three.js', 'Lenis'],
    gradient: 'linear-gradient(135deg, #ec4899 0%, #7c5cfc 100%)',
    metrics: [
      { val: '+320%', label: 'Engagement' },
      { val: '98', label: 'PageSpeed' },
    ],
  },
  {
    title: 'LogiTrack — SaaS Platform',
    category: 'Web App',
    desc: 'Platform SaaS untuk manajemen logistik dengan tracking real-time, dashboard analytics, dan API publik.',
    tags: ['React', 'FastAPI', 'PostgreSQL'],
    gradient: 'linear-gradient(135deg, #7c5cfc 0%, #22d3ee 100%)',
    metrics: [
      { val: '50+', label: 'Perusahaan' },
      { val: '99.9%', label: 'Uptime' },
    ],
  },
]

export default function PortfolioSection() {
  return (
    <section className="section" id="portfolio" aria-labelledby="portfolio-heading">
      <div className="container">
        <div className={styles.header}>
          <div className="section-label">Portfolio</div>
          <h2 className={`display-lg ${styles.title}`} id="portfolio-heading">
            Karya yang{' '}
            <span className="text-gradient">bicara sendiri</span>
          </h2>
          <p className={`text-lg text-muted ${styles.desc}`}>
            Setiap proyek adalah cerita unik tentang transformasi digital. Berikut sebagian hasil karya terbaik kami.
          </p>
        </div>

        <div className={styles.grid} role="list">
          {PROJECTS.map((project, i) => (
            <article key={i} className={styles.card} role="listitem">
              {/* Visual */}
              <div className={styles.visual} style={{ background: project.gradient }} aria-hidden="true">
                <div className={styles.visualInner}>
                  <div className={styles.browserBar}>
                    <span /><span /><span />
                  </div>
                  <div className={styles.browserContent} />
                </div>
                <div className={styles.metrics} aria-label={`Metrik ${project.title}`}>
                  {project.metrics.map((m, j) => (
                    <div key={j} className={styles.metric}>
                      <span className={styles.metricVal}>{m.val}</span>
                      <span className={styles.metricLabel}>{m.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className={styles.content}>
                <div className={styles.categoryRow}>
                  <span className="badge badge--accent">{project.category}</span>
                </div>
                <h3 className={styles.cardTitle}>{project.title}</h3>
                <p className={`text-sm text-muted ${styles.cardDesc}`}>{project.desc}</p>
                <div className={styles.tags} aria-label="Teknologi yang digunakan">
                  {project.tags.map((tag, j) => (
                    <span key={j} className={styles.tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.cta}>
          <a href="#kontak" className="btn btn-secondary btn-lg">
            Lihat Semua Portfolio
          </a>
        </div>
      </div>
    </section>
  )
}
