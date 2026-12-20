import { ArrowUpRight } from 'lucide-react';
import { MEMBERSHIP_TIERS, NAV_LINKS } from '../data/clubData';
import MagneticButton from './MagneticButton';

export default function MembershipAndFooter({ onOpenEnquiry }) {
  return (
    <>
      {/* 7. MEMBERSHIP */}
      <section id="membership" className="membership-section" aria-labelledby="membership-heading">
        <div className="container">
          <div className="section-header-split">
            <div>
              <div className="eyebrow-row">
                <span className="eyebrow">06 / Residency</span>
              </div>
              <h2 id="membership-heading" className="section-heading" style={{ marginTop: '1rem' }}>
                <span className="split-line">
                  <span className="split-line-inner gs-split">Limited</span>
                </span>
                <span className="split-line">
                  <span className="split-line-inner gs-split section-heading-serif">Membership</span>
                </span>
              </h2>
            </div>

            <p style={{ maxWidth: '38ch', fontSize: '0.92rem', color: 'rgba(243,239,230,0.76)', lineHeight: 1.65 }}>
              Club capacity is capped to preserve unhurried floor space and coaching attention. Every residency begins
              with a private movement screen.
            </p>
          </div>

          <div className="membership-ledger">
            {MEMBERSHIP_TIERS.map((tier) => (
              <article key={tier.id} className="membership-tier">
                <div className="tier-code">{tier.code}</div>

                <div>
                  <h3 className="tier-name">{tier.name}</h3>
                  <div className="tier-price">
                    {tier.price} <span>{tier.cadence}</span>
                  </div>
                </div>

                <ul className="tier-inclusions">
                  {tier.inclusions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="tier-action">
                  <MagneticButton variant="outline" onClick={() => onOpenEnquiry(tier.name)}>
                    Enquire
                    <ArrowUpRight size={15} />
                  </MagneticButton>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <section className="final-cta-section" aria-labelledby="final-cta-heading">
        <div className="final-cta-bg">
          <img
            src="/images/cta-final.jpg"
            alt="Athlete resting calmly in moody warm architectural light inside VYRA"
            className="gs-parallax-img"
            loading="lazy"
          />
        </div>
        <div className="final-cta-overlay" aria-hidden="true" />

        <div className="container final-cta-content">
          <div className="eyebrow-row">
            <span className="eyebrow">07 / Private Walkthrough</span>
          </div>
          <h2 id="final-cta-heading" className="final-cta-title">
            Step Onto <span className="section-heading-serif">The Floor</span>
          </h2>
          <p className="final-cta-copy">
            Experience a private session with our coaching team—followed by guided contrast recovery in the Thermal
            Vault.
          </p>
          <div style={{ marginTop: '2.25rem' }}>
            <MagneticButton variant="solid" onClick={() => onOpenEnquiry('Private Trial Session')}>
              Book Your Private Trial
              <ArrowUpRight size={16} />
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="brand-mark">
                <span className="brand-word">VYRA</span>
                <span className="brand-sub">Athletic Club</span>
              </div>
              <p style={{ marginTop: '1rem', fontSize: '0.88rem', color: 'var(--warm-grey-light)', maxWidth: '30ch', lineHeight: 1.65 }}>
                A private athletic club dedicated to disciplined strength, metabolic conditioning, and architectural
                recovery.
              </p>
              <span className="footer-placeholder-note">
                Demo Brand · Replace placeholder contact details before launch
              </span>
            </div>

            <div>
              <h3 className="footer-heading">Navigation</h3>
              <ul className="footer-links">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">Clubhouse (Placeholder)</h3>
              <ul className="footer-links">
                <li>[Street Address Placeholder]</li>
                <li>[City, Postal Code Placeholder]</li>
                <li>
                  <a href="tel:+910000000000">+91 00000 00000 (Placeholder)</a>
                </li>
                <li>
                  <a href="mailto:concierge@vyra-demo.example">concierge@vyra-demo.example</a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">Hours &amp; Social</h3>
              <ul className="footer-links">
                <li>Mon–Sat: 05:30 – 22:00</li>
                <li>Sunday: 07:00 – 19:00</li>
                <li style={{ paddingTop: '0.5rem' }}>
                  <a href="https://instagram.com" target="_blank" rel="noreferrer">
                    Instagram ↗
                  </a>
                </li>
                <li>
                  <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                    LinkedIn ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 VYRA Athletic Club (Fictional Demo Brand).</span>
            <span>Crafted with editorial restraint.</span>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile CTA */}
      <div className="mobile-sticky-cta">
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase' }}>
            VYRA · Athletic Club
          </div>
          <div style={{ fontSize: '0.74rem', color: 'var(--warm-grey-light)' }}>Private Trial Sessions</div>
        </div>
        <MagneticButton variant="solid" onClick={() => onOpenEnquiry('Private Trial Session')} style={{ padding: '0.75rem 1.25rem' }}>
          Book a Trial
        </MagneticButton>
      </div>
    </>
  );
}
