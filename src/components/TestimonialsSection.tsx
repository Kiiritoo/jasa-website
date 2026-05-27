import styles from './TestimonialsSection.module.css'
import { createServerClient } from '@/lib/supabase/server'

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

export default async function TestimonialsSection() {
  const supabase = createServerClient()
  const { data: testimonials } = await supabase
    .from('testimonials')
    .select('*')
    .eq('active', true)
    .order('order_index')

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
          {testimonials?.map((t) => (
            <article key={t.id} className={`card ${styles.card}`} role="listitem">
              <StarRating count={t.rating} />
              <blockquote className={styles.quote}>
                <p className={`text-sm ${styles.quoteText}`}>"{t.text}"</p>
              </blockquote>
              <div className={styles.author}>
                <div
                  className={styles.avatar}
                  style={{ background: t.avatar_color }}
                  aria-hidden="true"
                >
                  {t.avatar_initials}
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
