import styles from './TestimonialsSection.module.css'

const TESTIMONIALS = [
  {
    name: 'Budi Santoso',
    role: 'CEO, Arkana Property',
    avatar: 'BS',
    avatarColor: '#7c5cfc',
    rating: 5,
    text: 'Landing page yang dibuat Nexora Studio benar-benar luar biasa. Dalam 2 minggu pertama, leads kami naik 180%. Desainnya premium, loadingnya cepat, dan tim sangat responsif dalam setiap revisi.',
  },
  {
    name: 'Sari Indrawati',
    role: 'Founder, Ruang Kopi',
    avatar: 'SI',
    avatarColor: '#22d3ee',
    rating: 5,
    text: 'Saya sangat puas dengan hasilnya. Website brand kopi kami sekarang terlihat sekelas brand internasional. Prosesnya transparan, komunikasinya jelas, dan deliverynya tepat waktu. Recommended banget!',
  },
  {
    name: 'Dr. Ahmad Fauzi',
    role: 'Direktur, Klinik MediQ',
    avatar: 'AF',
    avatarColor: '#10b981',
    rating: 5,
    text: 'Dashboard manajemen klinik yang mereka bangun benar-benar mengubah operasional kami. Efisiensi naik 60%, antrian lebih teratur, dan pasien lebih puas. Tim Nexora sangat profesional dan ahli.',
  },
  {
    name: 'Rina Maharani',
    role: 'Owner, Warung Digital',
    avatar: 'RM',
    avatarColor: '#f59e0b',
    rating: 5,
    text: 'Platform e-commerce kami dibangun dari nol dalam 3 minggu. Fitur multi-vendor, payment gateway, dan inventory system semua berjalan sempurna. Harga sangat worth it untuk kualitas yang didapat.',
  },
  {
    name: 'Dian Pratiwi',
    role: 'CMO, Kreatif Agency',
    avatar: 'DP',
    avatarColor: '#ec4899',
    rating: 5,
    text: 'Portfolio website kami sekarang adalah karya seni digital. Animasinya smooth, performanya tinggi, dan setiap klien yang melihat langsung terkesan. Nexora Studio benar-benar paham estetika.',
  },
  {
    name: 'Hendra Wijaya',
    role: 'CTO, LogiTrack',
    avatar: 'HW',
    avatarColor: '#7c5cfc',
    rating: 5,
    text: 'SaaS platform kami membutuhkan arsitektur yang solid dan scalable. Nexora delivered beyond expectation — kode bersih, dokumentasi lengkap, dan sistem yang sudah melayani 50+ perusahaan tanpa kendala.',
  },
]

function StarRating({ count }: { count: number }) {
  return (
    <div className={styles.stars} aria-label={`Rating ${count} dari 5 bintang`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  )
}

export default function TestimonialsSection() {
  return (
    <section className="section" id="testimoni" aria-labelledby="testimonials-heading">
      <div className="container">
        <div className={styles.header}>
          <div className="section-label">Testimoni</div>
          <h2 className={`display-lg ${styles.title}`} id="testimonials-heading">
            Yang klien kami{' '}
            <span className="text-gradient">katakan</span>
          </h2>
          <p className={`text-lg text-muted ${styles.desc}`}>
            Kepercayaan klien adalah aset terbesar kami. Ini adalah cerita nyata dari mereka.
          </p>
        </div>

        {/* Summary row */}
        <div className={styles.summary} aria-label="Ringkasan rating">
          <div className={styles.summaryRating}>
            <span className={styles.summaryScore}>5.0</span>
            <div>
              <StarRating count={5} />
              <p className="text-sm text-muted">Rata-rata dari 50+ ulasan</p>
            </div>
          </div>
          <div className={styles.summaryDivider} aria-hidden="true" />
          <div className={styles.summaryStats}>
            {[
              { val: '50+', label: 'Klien Aktif' },
              { val: '100%', label: 'Satisfaction Rate' },
              { val: '4.9/5', label: 'Google Rating' },
            ].map((s, i) => (
              <div key={i} className={styles.summaryStat}>
                <span className={styles.summaryStatVal}>{s.val}</span>
                <span className={styles.summaryStatLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className={styles.grid} role="list">
          {TESTIMONIALS.map((t, i) => (
            <article key={i} className={`card ${styles.card}`} role="listitem">
              <StarRating count={t.rating} />
              <blockquote className={styles.quote}>
                <p className={`text-sm ${styles.quoteText}`}>"{t.text}"</p>
              </blockquote>
              <div className={styles.author}>
                <div
                  className={styles.avatar}
                  style={{ background: t.avatarColor }}
                  aria-hidden="true"
                >
                  {t.avatar}
                </div>
                <div>
                  <div className={styles.authorName}>{t.name}</div>
                  <div className={`text-xs text-muted ${styles.authorRole}`}>{t.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
