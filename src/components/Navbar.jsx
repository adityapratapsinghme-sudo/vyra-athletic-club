import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS } from '../data/clubData';
import MagneticButton from './MagneticButton';

export default function Navbar({ onOpenEnquiry }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header-inner">
          <a href="#top" className="brand-mark" aria-label="VYRA Athletic Club Home">
            <span className="brand-word">VYRA</span>
            <span className="brand-sub">Athletic Club</span>
          </a>

          <nav className="desktop-nav" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <MagneticButton
              variant="outline"
              className="header-cta"
              onClick={() => onOpenEnquiry('Private Trial Session')}
            >
              Book a Trial
              <ArrowUpRight size={15} />
            </MagneticButton>

            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={16} /> : <Menu size={16} />}
              <span>{menuOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-navigation-drawer"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile Navigation">
          <ul className="mobile-nav-list">
            {NAV_LINKS.map((link, idx) => (
              <li key={link.href} className="mobile-nav-item">
                <a
                  href={link.href}
                  className="mobile-nav-link"
                  onClick={handleNavClick}
                  tabIndex={menuOpen ? 0 : -1}
                >
                  <span>{link.label}</span>
                  <span className="mobile-nav-index">0{idx + 1}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mobile-drawer-footer">
          <MagneticButton
            variant="solid"
            onClick={() => {
              setMenuOpen(false);
              onOpenEnquiry('Private Trial Session');
            }}
            tabIndex={menuOpen ? 0 : -1}
          >
            Request Private Trial
            <ArrowUpRight size={16} />
          </MagneticButton>
          <p style={{ fontSize: '0.78rem', color: 'var(--warm-grey)' }}>
            Private Appointments Daily 06:00–21:30
          </p>
        </div>
      </div>
    </>
  );
}
