import { PHILOSOPHY_STATS, TRAINERS } from '../data/clubData';

export default function PhilosophyAndTrainers() {
  return (
    <>
      {/* 5. TRAINING PHILOSOPHY */}
      <section id="philosophy" className="philosophy-section" aria-labelledby="philosophy-heading">
        <div className="container">
          <div className="philosophy-split">
            <div>
              <div className="eyebrow-row">
                <span className="eyebrow">04 / Method</span>
              </div>
              <h2 id="philosophy-heading" className="section-heading" style={{ marginTop: '1rem' }}>
                <span className="split-line">
                  <span className="split-line-inner gs-split">Precision</span>
                </span>
                <span className="split-line">
                  <span className="split-line-inner gs-split section-heading-serif">Over Volume</span>
                </span>
              </h2>

              <p style={{ marginTop: '1.75rem', color: 'rgba(243,239,230,0.75)', maxWidth: '42ch', lineHeight: 1.7 }}>
                Most training floors mistake exhaustion for progress. At VYRA, every block is measured against
                structural longevity, nervous-system readiness, and repeatable athletic output.
              </p>
            </div>

            <div>
              <p className="philosophy-lead">
                “Strength is only useful when it moves cleanly. Conditioning is only sustainable when recovery is
                treated as part of the session.”
              </p>

              <div className="stats-grid" style={{ marginTop: '3rem' }}>
                {PHILOSOPHY_STATS.map((stat) => (
                  <div key={stat.label}>
                    <div className="stat-value">
                      <span className="gs-stat-num" data-target={stat.value}>
                        {stat.value}
                      </span>
                      {stat.suffix}
                    </div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Organic SVG Wave Transition */}
      <div className="wave-divider" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path
            d="M0,36 C260,110 540,10 820,58 C1080,102 1280,44 1440,18 L1440,120 L0,120 Z"
            fill="#F3EFE6"
          />
        </svg>
      </div>

      {/* 6. TRAINERS */}
      <section id="trainers" className="trainers-section" aria-labelledby="trainers-heading">
        <div className="container">
          <div className="section-header-split">
            <div>
              <div className="eyebrow-row">
                <span className="eyebrow" style={{ color: 'var(--accent-bronze-dark)' }}>
                  05 / Coaching Faculty
                </span>
              </div>
              <h2 id="trainers-heading" className="section-heading" style={{ marginTop: '1rem', color: 'var(--text-charcoal)' }}>
                <span className="split-line">
                  <span className="split-line-inner gs-split">Led By</span>
                </span>
                <span className="split-line">
                  <span className="split-line-inner gs-split section-heading-serif" style={{ color: 'var(--accent-bronze-dark)' }}>
                    Practitioners
                  </span>
                </span>
              </h2>
            </div>

            <p style={{ maxWidth: '34ch', fontSize: '0.92rem', color: '#4f4b44', lineHeight: 1.65 }}>
              Hover or focus each portrait to inspect coaching credentials and technical specialisations.
            </p>
          </div>

          <div className="trainers-grid">
            {TRAINERS.map((trainer) => (
              <article key={trainer.id} className="trainer-card" tabIndex={0}>
                <div className="trainer-portrait clip-reveal">
                  <img src={trainer.image} alt={trainer.alt} loading="lazy" />
                  <div className="trainer-overlay">
                    <p className="trainer-bio">{trainer.bio}</p>
                    <span className="trainer-credential">{trainer.credential}</span>
                  </div>
                </div>
                <div className="trainer-footer">
                  <h3 className="trainer-name">{trainer.name}</h3>
                  <span className="trainer-role">{trainer.role}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
