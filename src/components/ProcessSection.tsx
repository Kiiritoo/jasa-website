import styles from './ProcessSection.module.css'
import { createServerClient } from '@/lib/supabase/server'
import { getProcessIcon } from '@/lib/icons'

export default async function ProcessSection() {
  const supabase = createServerClient()
  const { data: steps } = await supabase
    .from('process_steps')
    .select('*')
    .order('order_index')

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
          {steps?.map((step, i) => (
            <div key={step.id} className={styles.step} role="listitem">
              {/* Connector line */}
              {i < (steps?.length || 0) - 1 && (
                <div className={styles.connector} aria-hidden="true" />
              )}

              <div className={styles.stepLeft}>
                <div className={styles.numBubble} aria-hidden="true">
                  {step.step_number}
                </div>
              </div>

              <div className={`card ${styles.stepCard}`}>
                <div className={styles.stepHeader}>
                  <div className={styles.iconWrap} aria-hidden="true">
                    {getProcessIcon(step.icon_name)}
                  </div>
                  <div className={styles.duration}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                    </svg>
                    {step.duration}
                  </div>
                </div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={`text-sm text-muted ${styles.stepDesc}`}>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
