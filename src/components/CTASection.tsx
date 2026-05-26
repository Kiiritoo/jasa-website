import styles from './CTASection.module.css'

export default function CTASection() {
  return (
    <section className={`section--sm ${styles.cta}`} aria-labelledby="cta-heading">
      <div className="container">
        <div className={styles.inner}>
          {/* Bg blobs */}
          <div className={styles.blob1} aria-hidden="true" />
          <div className={styles.blob2} aria-hidden="true" />

          <div className={styles.content}>
            <div className="section-label" style={{ justifyContent: 'center' }}>
              Siap Memulai?
            </div>
            <h2 className={`display-lg ${styles.title}`} id="cta-heading">
              Wujudkan website impian Anda{' '}
              <span className="text-gradient">bersama kami</span>
            </h2>
            <p className={`text-lg text-muted ${styles.desc}`}>
              Konsultasi gratis, tanpa komitmen. Kami siap membantu bisnis Anda
              berkembang melalui kehadiran digital yang kuat.
            </p>
            <div className={styles.actions}>
              <a href="#kontak" className="btn btn-primary btn-lg" id="cta-start-project">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 2L11 13M22 2L15 22 11 13 2 9l20-7z" />
                </svg>
                Mulai Sekarang — Gratis
              </a>
              <a
                href="https://wa.me/6281234567890"
                className="btn btn-secondary btn-lg"
                target="_blank"
                rel="noopener noreferrer"
                id="cta-whatsapp"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                Chat WhatsApp
              </a>
            </div>

            {/* Trust signals */}
            <div className={styles.trust} role="list" aria-label="Jaminan layanan">
              {[
                { icon: '✓', text: 'Konsultasi gratis' },
                { icon: '✓', text: 'Revisi hingga puas' },
                { icon: '✓', text: 'Harga transparan' },
                { icon: '✓', text: 'Support setelah launch' },
              ].map((item, i) => (
                <div key={i} className={styles.trustItem} role="listitem">
                  <span className={styles.trustCheck} aria-hidden="true">{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
