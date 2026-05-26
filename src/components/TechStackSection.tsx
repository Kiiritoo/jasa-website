import styles from './TechStackSection.module.css'

const TECHS = [
  { name: 'Next.js', icon: '▲' },
  { name: 'React', icon: '⚛' },
  { name: 'TypeScript', icon: 'TS' },
  { name: 'Node.js', icon: '⬡' },
  { name: 'PostgreSQL', icon: '🐘' },
  { name: 'Figma', icon: '✦' },
  { name: 'Vercel', icon: '▲' },
  { name: 'Supabase', icon: '⚡' },
  { name: 'Stripe', icon: 'S' },
  { name: 'Framer', icon: '◈' },
  { name: 'Prisma', icon: '◆' },
  { name: 'Three.js', icon: '●' },
]

export default function TechStackSection() {
  return (
    <section className={styles.section} aria-label="Teknologi yang kami gunakan">
      <div className="container">
        <p className={styles.label}>Dibangun dengan teknologi terdepan</p>
        <div className={styles.marqueeWrap} aria-hidden="true">
          <div className={styles.marqueeTrack}>
            {[...TECHS, ...TECHS].map((tech, i) => (
              <div key={i} className={styles.techChip}>
                <span className={styles.techIcon}>{tech.icon}</span>
                <span className={styles.techName}>{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
