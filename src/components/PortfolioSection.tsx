import styles from './PortfolioSection.module.css'
import { createServerClient } from '@/lib/supabase/server'

export default async function PortfolioSection() {
  const supabase = createServerClient()
  const { data: projects } = await supabase
    .from('portfolio_items')
    .select('*')
    .eq('active', true)
    .order('order_index')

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
          {projects?.map((project) => (
            <article key={project.id} className={styles.card} role="listitem">
              {/* Visual */}
              <div className={styles.visual} style={{ background: project.gradient }} aria-hidden="true">
                <div className={styles.visualInner}>
                  <div className={styles.browserBar}>
                    <span /><span /><span />
                  </div>
                  <div className={styles.browserContent} />
                </div>
                <div className={styles.metrics} aria-label={`Metrik ${project.title}`}>
                  {project.metrics.map((m: { val: string; label: string }, j: number) => (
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
                <p className={`text-sm text-muted ${styles.cardDesc}`}>{project.description}</p>
                <div className={styles.tags} aria-label="Teknologi yang digunakan">
                  {project.tags.map((tag: string, j: number) => (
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
