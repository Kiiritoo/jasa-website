'use client'

import { useEffect, useRef } from 'react'
import styles from './HeroSection.module.css'

const STATS = [
  { value: '50+', label: 'Proyek Selesai' },
  { value: '98%', label: 'Klien Puas' },
  { value: '3 Hari', label: 'Rata-rata Delivery' },
  { value: '24/7', label: 'Support Aktif' },
]

export default function HeroSection() {
  const orbRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!orbRef.current) return
      const x = (e.clientX / window.innerWidth - 0.5) * 30
      const y = (e.clientY / window.innerHeight - 0.5) * 30
      orbRef.current.style.transform = `translate(${x}px, ${y}px)`
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <section className={styles.hero} aria-label="Beranda">
      {/* Background Elements */}
      <div className={styles.bgOrbs} aria-hidden="true">
        <div className={`${styles.orb} ${styles.orb1}`} ref={orbRef} />
        <div className={`${styles.orb} ${styles.orb2}`} />
        <div className={`${styles.orb} ${styles.orb3}`} />
        <div className={styles.grid} />
      </div>

      <div className={`container ${styles.inner}`}>
        {/* Badge */}
        <div className={`badge ${styles.badge}`}>
          <span className={styles.badgeDot} aria-hidden="true" />
          Tersedia untuk proyek baru
        </div>

        {/* Headline */}
        <h1 className={`${styles.headline}`}>
          <span className={styles.headlineLine1}>Kami Bangun</span>
          <span className={styles.headlineLine2}>
            <span className={styles.gradientWord}>Website</span>
            {' '}Impian
          </span>
          <span className={styles.headlineLine3}>Bisnis Anda</span>
        </h1>

        {/* Subheadline */}
        <p className={`${styles.sub}`}>
          Dari landing page yang mengkonversi hingga web app yang powerful —
          kami hadirkan desain premium, performa optimal, dan hasil yang nyata
          untuk bisnis Anda.
        </p>

        {/* CTA Buttons */}
        <div className={styles.ctas}>
          <a href="#kontak" className="btn btn-primary btn-lg" id="hero-cta-main">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
            Mulai Proyek Sekarang
          </a>
          <a href="#portfolio" className="btn btn-secondary btn-lg" id="hero-cta-portfolio">
            Lihat Portfolio
          </a>
        </div>

        {/* Stats Row */}
        <div className={styles.stats} role="list" aria-label="Statistik studio">
          {STATS.map((s, i) => (
            <div key={i} className={styles.stat} role="listitem">
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Floating UI Cards */}
      <div className={styles.floatingCards} aria-hidden="true">
        <div className={`${styles.floatCard} ${styles.floatCard1}`}>
          <div className={styles.floatCardIcon}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>
          </div>
          <div>
            <div className={styles.floatCardTitle}>Performance</div>
            <div className={styles.floatCardSub}>Google Score 98</div>
          </div>
        </div>
        <div className={`${styles.floatCard} ${styles.floatCard2}`}>
          <div className={styles.floatCardIcon} style={{ background: 'rgba(34,211,238,0.15)', color: 'var(--color-accent)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
          </div>
          <div>
            <div className={styles.floatCardTitle}>Secure</div>
            <div className={styles.floatCardSub}>SSL + Best Practices</div>
          </div>
        </div>
        <div className={`${styles.floatCard} ${styles.floatCard3}`}>
          <div className={styles.floatCardIcon} style={{ background: 'rgba(16,185,129,0.15)', color: '#10b981' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
          </div>
          <div>
            <div className={styles.floatCardTitle}>Delivered</div>
            <div className={styles.floatCardSub}>On time, every time</div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator} aria-hidden="true">
        <div className={styles.scrollLine} />
        <span className={styles.scrollText}>Scroll</span>
      </div>
    </section>
  )
}
