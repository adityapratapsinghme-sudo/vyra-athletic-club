import { ArrowLeft } from 'lucide-react';
import MagneticButton from './MagneticButton';

export default function NotFoundPage({ onNavigateHome }) {
  return (
    <main className="notfound-page">
      <div className="container" style={{ maxWidth: '46rem' }}>
        <span className="eyebrow">VYRA Athletic Club · Error</span>
        <div className="notfound-code">
          404
        </div>
        <h1
          className="font-display"
          style={{
            fontSize: 'clamp(2rem, 4.5vw, 3.4rem)',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '-0.02em',
            marginTop: '1rem',
          }}
        >
          Off the Marked Floor
        </h1>
        <p style={{ marginTop: '1rem', color: 'var(--warm-grey-light)', maxWidth: '42ch' }}>
          The page you requested does not exist or has been archived. Return to the main sanctuary to explore
          programmes, facilities, and membership.
        </p>
        <div style={{ marginTop: '2.25rem' }}>
          <MagneticButton variant="solid" href="/" onClick={(e) => {
            if (onNavigateHome) {
              e.preventDefault();
              onNavigateHome();
            }
          }}>
            <ArrowLeft size={16} />
            Return to VYRA
          </MagneticButton>
        </div>
      </div>
    </main>
  );
}
