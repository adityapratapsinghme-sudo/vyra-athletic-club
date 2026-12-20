import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROGRAMMES } from '../data/clubData';

export default function ProgrammesSlider({ onSelectProgramme }) {
  const trackRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ startX: 0, scrollLeft: 0, moved: false });

  const handlePointerDown = (e) => {
    const track = trackRef.current;
    if (!track) return;
    setIsDragging(true);
    dragState.current = {
      startX: e.pageX - track.offsetLeft,
      scrollLeft: track.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const track = trackRef.current;
    if (!track) return;
    const x = e.pageX - track.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.35;
    if (Math.abs(walk) > 6) {
      dragState.current.moved = true;
    }
    track.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const stopDragging = () => {
    setIsDragging(false);
  };

  const scrollByCard = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector('.programme-card');
    const step = card ? card.getBoundingClientRect().width + 32 : 420;
    track.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <section id="programmes" className="programmes-section" aria-labelledby="programmes-heading">
      <div className="container">
        <div className="section-header-split">
          <div>
            <div className="eyebrow-row">
              <span className="eyebrow">02 / Disciplines</span>
            </div>
            <h2 id="programmes-heading" className="section-heading" style={{ marginTop: '1rem' }}>
              <span className="split-line">
                <span className="split-line-inner gs-split">Training</span>
              </span>
              <span className="split-line">
                <span className="split-line-inner gs-split section-heading-serif">Programmes</span>
              </span>
            </h2>
          </div>

          <div className="slider-controls" aria-label="Programme slider controls">
            <span style={{ fontSize: '0.72rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--warm-grey)', marginRight: '0.5rem' }}>
              Drag or Scroll
            </span>
            <button
              type="button"
              className="slider-btn"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous programme"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              className="slider-btn"
              onClick={() => scrollByCard(1)}
              aria-label="Next programme"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        className={`programmes-track ${isDragging ? 'is-dragging' : ''}`}
        data-cursor="drag"
        onMouseDown={handlePointerDown}
        onMouseMove={handlePointerMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        role="region"
        aria-label="Horizontal training programmes showcase"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') scrollByCard(1);
          if (e.key === 'ArrowLeft') scrollByCard(-1);
        }}
      >
        {PROGRAMMES.map((item) => (
          <article key={item.id} className="programme-card">
            <div className="programme-media clip-reveal">
              <img src={item.image} alt={item.alt} loading="lazy" draggable={false} />
              <span className="programme-index">{item.number}</span>
            </div>

            <div className="programme-meta">
              <div className="programme-top">
                <h3 className="programme-title">{item.title}</h3>
                <span className="programme-duration">{item.duration}</span>
              </div>
              <p className="programme-desc">{item.description}</p>
              <ul className="programme-focus-list">
                {item.focus.map((tag) => (
                  <li key={tag}>· {tag}</li>
                ))}
              </ul>
              <div style={{ marginTop: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => {
                    if (!dragState.current.moved) {
                      onSelectProgramme(item.title);
                    }
                  }}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    padding: 0,
                    cursor: 'pointer',
                    color: 'var(--accent-bronze-light)',
                    fontSize: '0.74rem',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                  }}
                >
                  Enquire About {item.title} <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
