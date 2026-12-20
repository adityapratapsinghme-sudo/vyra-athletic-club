import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { FACILITY_ZONES } from '../data/clubData';

export default function FacilitiesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = FACILITY_ZONES[activeIndex];

  const stepZone = (dir) => {
    setActiveIndex((prev) => (prev + dir + FACILITY_ZONES.length) % FACILITY_ZONES.length);
  };

  return (
    <section id="facilities" className="facilities-section" aria-labelledby="facilities-heading">
      <div className="container">
        <div className="section-header-split">
          <div>
            <div className="eyebrow-row">
              <span className="eyebrow">03 / Architecture</span>
            </div>
            <h2 id="facilities-heading" className="section-heading" style={{ marginTop: '1rem' }}>
              <span className="split-line">
                <span className="split-line-inner gs-split">Built For</span>
              </span>
              <span className="split-line">
                <span className="split-line-inner gs-split section-heading-serif">Quiet Focus</span>
              </span>
            </h2>
          </div>

          <div className="slider-controls">
            <span style={{ fontSize: '0.78rem', fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--accent-bronze-light)', marginRight: '0.5rem' }}>
              0{activeIndex + 1} / 0{FACILITY_ZONES.length}
            </span>
            <button type="button" className="slider-btn" onClick={() => stepZone(-1)} aria-label="Previous facility zone">
              <ArrowLeft size={16} />
            </button>
            <button type="button" className="slider-btn" onClick={() => stepZone(1)} aria-label="Next facility zone">
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <div className="facilities-asymmetric">
          <div className="facilities-visual-stack">
            <div className="facility-main-frame clip-reveal">
              <img
                key={current.mainImage}
                src={current.mainImage}
                alt={current.mainAlt}
                className="gs-parallax-img"
                loading="lazy"
              />
            </div>
            <div className="facility-overlap-frame clip-reveal">
              <img
                key={current.overlapImage}
                src={current.overlapImage}
                alt={current.overlapAlt}
                loading="lazy"
              />
            </div>
          </div>

          <div className="facilities-copy">
            <p style={{ fontSize: '1.05rem', lineHeight: 1.7, color: 'rgba(243, 239, 230, 0.86)' }}>
              {current.detail}
            </p>

            <div className="facilities-zones" role="tablist" aria-label="Club facility zones">
              {FACILITY_ZONES.map((zone, idx) => (
                <button
                  key={zone.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  className={`zone-row ${idx === activeIndex ? 'is-active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <span className="zone-name">{zone.name}</span>
                  <span className="zone-spec">{zone.spec}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
