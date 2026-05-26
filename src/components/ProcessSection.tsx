import styles from './ProcessSection.module.css'

const STEPS = [
  {
    num: '01',
    title: 'Discovery & Konsultasi',
    desc: 'Kami mulai dengan memahami bisnis, target audiens, dan tujuan Anda secara mendalam melalui sesi konsultasi gratis.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
    duration: '1–2 hari',
  },
  {
    num: '02',
    title: 'Desain & Wireframing',
    desc: 'Tim desainer kami merancang prototype visual yang stunning — Anda approve dulu sebelum lanjut ke development.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
    duration: '2–3 hari',
  },
  {
    num: '03',
    title: 'Development',
    desc: 'Kode bersih, performa tinggi, dan scalable. Kami build dengan teknologi modern untuk hasil yang solid dan cepat.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    duration: '5–14 hari',
  },
  {
    num: '04',
    title: 'Review & Revisi',
    desc: 'Anda mendapat akses untuk mengecek hasil dan memberikan feedback. Kami revisi hingga Anda benar-benar puas.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
      </svg>
    ),
    duration: '2–3 hari',
  },
  {
    num: '05',
    title: 'Launch & Deploy',
    desc: 'Website diluncurkan ke live server dengan setup domain, SSL, dan semua konfigurasi teknis yang diperlukan.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 2L11 13" /><path d="M22 2L15 22 11 13 2 9l20-7z" />
      </svg>
    ),
    duration: '1 hari',
  },
]

export default function ProcessSection() {
  return (
    <section className="section" id="proses" aria-labelledby="process-heading">
      <div className="container">
        <div className={styles.header}>
          <div className="section-label">Proses Kerja</div>
          <h2 className={`display-lg ${styles.title}`} id="process-heading">
            Transparan dari awal{' '}
            <span className="text-gradient">hingga akhir</span>
          </h2>
          <p className={`text-lg text-muted ${styles.desc}`}>
            Proses kami yang terstruktur memastikan tidak ada kejutan — hanya hasil yang luar biasa, tepat waktu.
          </p>
        </div>

        <div className={styles.timeline} role="list">
          {STEPS.map((step, i) => (
            <div key={i} className={styles.step} role="listitem">
              {/* Connector line */}
              {i < STEPS.length - 1 && (
                <div className={styles.connector} aria-hidden="true" />
              )}

              <div className={styles.stepLeft}>
                <div className={styles.numBubble} aria-hidden="true">
                  {step.num}
                </div>
              </div>

              <div className={`card ${styles.stepCard}`}>
                <div className={styles.stepHeader}>
                  <div className={styles.iconWrap} aria-hidden="true">
                    {step.icon}
                  </div>
                  <div className={styles.duration}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                    </svg>
                    {step.duration}
                  </div>
                </div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={`text-sm text-muted ${styles.stepDesc}`}>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
