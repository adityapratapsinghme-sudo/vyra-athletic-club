import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import MagneticButton from './components/MagneticButton';
import ProgrammesSlider from './components/ProgrammesSlider';
import FacilitiesSection from './components/FacilitiesSection';
import PhilosophyAndTrainers from './components/PhilosophyAndTrainers';
import MembershipAndFooter from './components/MembershipAndFooter';
import MembershipModal from './components/MembershipModal';
import NotFoundPage from './components/NotFoundPage';

gsap.registerPlugin(ScrollTrigger);

const isHomePath = (pathname) => pathname === '/' || pathname === '/index.html';

export default function App() {
  const rootRef = useRef(null);
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState('Performance Collective');

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (!isHomePath(pathname)) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 960px)').matches;

    const clipEls = document.querySelectorAll('.clip-reveal');
    if (prefersReduced) {
      clipEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    clipEls.forEach((el) => observer.observe(el));

    const ctx = gsap.context(() => {
      // Hero entrance split-text
      gsap.from('.hero-title .split-line-inner', {
        yPercent: 110,
        opacity: 0,
        duration: 1.05,
        stagger: 0.12,
        ease: 'power4.out',
        delay: 0.1,
      });

      gsap.from('.hero-aside', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        delay: 0.45,
      });

      // Subtle hero background drift on scroll
      if (isDesktop) {
        gsap.to('.hero-bg-img', {
          yPercent: 12,
          scale: 1.12,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Section split headings
      gsap.utils.toArray('.gs-split').forEach((el) => {
        if (el.closest('.hero-title')) return;
        gsap.from(el, {
          yPercent: 105,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // Manifesto staggered lines
      gsap.from('.gs-manifesto-line', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.manifesto-section',
          start: 'top 72%',
          once: true,
        },
      });

      // Controlled image parallax (desktop only for smooth mobile performance)
      if (isDesktop) {
        gsap.utils.toArray('.gs-parallax-img').forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -6, scale: 1.08 },
            {
              yPercent: 6,
              scale: 1.08,
              ease: 'none',
              scrollTrigger: {
                trigger: img.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        });
      }

      // Animated statistics counter
      gsap.utils.toArray('.gs-stat-num').forEach((el) => {
        const targetVal = Number(el.dataset.target || 0);
        const counter = { val: 0 };
        gsap.to(counter, {
          val: targetVal,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = Math.round(counter.val);
          },
        });
      });
    }, rootRef);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, [pathname]);

  const handleOpenEnquiry = (tier = 'Performance Collective') => {
    setSelectedTier(tier);
    setModalOpen(true);
  };

  if (!isHomePath(pathname)) {
    return (
      <>
        <CustomCursor />
        <NotFoundPage
          onNavigateHome={() => {
            window.history.pushState({}, '', '/');
            setPathname('/');
          }}
        />
      </>
    );
  }

  return (
    <div id="top" ref={rootRef}>
      <div className="grain-overlay" aria-hidden="true" />
      <CustomCursor />

      <Navbar onOpenEnquiry={handleOpenEnquiry} />

      <main>
        {/* 1. IMMERSIVE HERO */}
        <section className="hero-section" aria-label="Introduction">
          <div className="hero-bg-wrap">
            <img
              src="/images/hero-athlete.jpg"
              alt="Athlete in silhouette illuminated by warm bronze rim lighting inside VYRA"
              className="hero-bg-img"
            />
          </div>
          <div className="hero-vignette" aria-hidden="true" />

          <div className="container hero-content">
            <div className="hero-grid">
              <div>
                <div className="eyebrow-row">
                  <span className="eyebrow">Private Athletic Club</span>
                </div>
                <h1 className="hero-title">
                  <span className="split-line">
                    <span className="split-line-inner">Discipline</span>
                  </span>
                  <span className="split-line">
                    <span className="split-line-inner">
                      In <span className="hero-title-serif">Form &amp;</span>
                    </span>
                  </span>
                  <span className="split-line">
                    <span className="split-line-inner">Force</span>
                  </span>
                </h1>
              </div>

              <div className="hero-aside">
                <p className="hero-lead">
                  An architectural sanctuary for strength coaching, metabolic conditioning, and contrast recovery—capped
                  for unhurried athletic focus.
                </p>
                <div className="hero-cta-group">
                  <MagneticButton variant="solid" onClick={() => handleOpenEnquiry('Private Trial Session')}>
                    Book a Private Trial
                    <ArrowUpRight size={16} />
                  </MagneticButton>
                  <MagneticButton variant="outline" href="#programmes">
                    Explore Disciplines
                  </MagneticButton>
                </div>
              </div>
            </div>

            <div className="hero-scroll-indicator">
              <span className="scroll-track">
                <span className="scroll-line" aria-hidden="true" />
                <span>Scroll to Enter</span>
              </span>
              <a
                href="#manifesto"
                aria-label="Scroll to Brand Manifesto"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
              >
                <span>01 / Manifesto</span>
                <ArrowDown size={14} />
              </a>
            </div>
          </div>
        </section>

        {/* 2. BRAND MANIFESTO */}
        <section id="manifesto" className="manifesto-section" aria-labelledby="manifesto-heading">
          <div className="container">
            <div className="manifesto-layout">
              <div className="manifesto-meta">
                <div>
                  <div className="eyebrow-row">
                    <span className="eyebrow" style={{ color: 'var(--accent-bronze-dark)' }}>
                      01 / Manifesto
                    </span>
                  </div>
                </div>
                <p className="manifesto-note">
                  Designed against the noise of commercial gyms. Quiet acoustics, calibrated iron, and coaches who track
                  every progression.
                </p>
              </div>

              <div>
                <h2 id="manifesto-heading" className="manifesto-statement">
                  <span className="gs-manifesto-line" style={{ display: 'block' }}>
                    We built VYRA for those who treat physical capability as a <em>daily craft</em>—not a seasonal
                    distraction.
                  </span>
                </h2>

                <div className="manifesto-pillars">
                  <div className="gs-manifesto-line">
                    <div className="pillar-num">i.</div>
                    <h3 className="pillar-title">Unhurried Floor</h3>
                    <p className="pillar-copy">
                      Occupancy is strictly capped at eighteen athletes on the floor so every platform and rack remains
                      ready.
                    </p>
                  </div>
                  <div className="gs-manifesto-line">
                    <div className="pillar-num">ii.</div>
                    <h3 className="pillar-title">Measured Progression</h3>
                    <p className="pillar-copy">
                      Every member begins with a movement screen and force baseline, reviewed quarterly with your lead
                      coach.
                    </p>
                  </div>
                  <div className="gs-manifesto-line">
                    <div className="pillar-num">iii.</div>
                    <h3 className="pillar-title">Integrated Recovery</h3>
                    <p className="pillar-copy">
                      High output demands deliberate down-regulation. Contrast therapy and breathwork live steps from the
                      barbell.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. TRAINING PROGRAMMES */}
        <ProgrammesSlider onSelectProgramme={(title) => handleOpenEnquiry(title)} />

        {/* 4. FACILITIES */}
        <FacilitiesSection />

        {/* 5 & 6. PHILOSOPHY + SVG WAVE + TRAINERS */}
        <PhilosophyAndTrainers />

        {/* 7, 8 & 9. MEMBERSHIP + FINAL CTA + FOOTER + MOBILE STICKY CTA */}
        <MembershipAndFooter onOpenEnquiry={handleOpenEnquiry} />
      </main>

      <MembershipModal
        key={selectedTier}
        isOpen={modalOpen}
        defaultTier={selectedTier}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
