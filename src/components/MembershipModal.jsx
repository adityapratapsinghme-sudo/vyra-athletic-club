import { useEffect, useRef, useState } from 'react';
import { X, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { MEMBERSHIP_TIERS } from '../data/clubData';
import MagneticButton from './MagneticButton';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  tier: 'Performance Collective',
  goal: '',
};

export default function MembershipModal({ isOpen, defaultTier, onClose }) {
  const [form, setForm] = useState(() => ({
    ...INITIAL_FORM,
    tier: defaultTier || INITIAL_FORM.tier,
  }));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'error' | 'success'
  const [serverError, setServerError] = useState('');
  const firstInputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    const timer = setTimeout(() => firstInputRef.current?.focus(), 60);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
      clearTimeout(timer);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      next.phone = 'Please enter a valid 10-digit Indian or international phone number.';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status === 'error') {
      setStatus('idle');
      setServerError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('loading');
    setServerError('');

    try {
      await new Promise((resolve) => setTimeout(resolve, 900));

      // Allow testing error state cleanly if user enters "error@test.com"
      if (form.email.trim().toLowerCase() === 'error@test.com') {
        throw new Error('We could not reach the membership desk right now. Please try again.');
      }

      setStatus('success');
    } catch (err) {
      setStatus('error');
      setServerError(err.message || 'Submission failed. Please try again.');
    }
  };

  const handleResetAndClose = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setStatus('idle');
    setServerError('');
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="membership-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose();
      }}
    >
      <div className="modal-panel">
        <button
          type="button"
          className="modal-close"
          onClick={handleResetAndClose}
          aria-label="Close membership enquiry modal"
        >
          <X size={18} />
        </button>

        <span className="eyebrow">Private Enquiry · VYRA</span>
        <h2
          id="membership-modal-title"
          className="font-display"
          style={{
            fontSize: 'clamp(1.75rem, 3vw, 2.35rem)',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '-0.02em',
            marginTop: '0.6rem',
          }}
        >
          Request a Trial <span className="section-heading-serif">or Residency</span>
        </h2>

        {status === 'success' ? (
          <div className="form-success-box" role="status" aria-live="polite">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--accent-bronze-light)' }}>
              <CheckCircle2 size={22} />
              <strong className="font-display" style={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Enquiry Received
              </strong>
            </div>
            <p style={{ marginTop: '0.85rem', fontSize: '0.95rem', color: 'rgba(243,239,230,0.86)' }}>
              Thank you, {form.fullName}. Our membership desk will contact you within 24 hours to
              schedule your private club walkthrough and baseline assessment for <strong>{form.tier}</strong>.
            </p>
            <div style={{ marginTop: '1.5rem' }}>
              <MagneticButton variant="solid" onClick={handleResetAndClose}>
                Return to Club
              </MagneticButton>
            </div>
          </div>
        ) : (
          <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
            {status === 'error' && (
              <div className="form-alert-error" role="alert" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <AlertCircle size={18} />
                <span>{serverError}</span>
              </div>
            )}

            <div className="form-field">
              <label htmlFor="vyra-name" className="form-label">
                Full Name *
              </label>
              <input
                ref={firstInputRef}
                id="vyra-name"
                name="fullName"
                type="text"
                className="form-input"
                placeholder="e.g. Rohan Chaturvedi"
                value={form.fullName}
                onChange={handleChange}
                aria-invalid={Boolean(errors.fullName)}
              />
              {errors.fullName && <span className="form-error">{errors.fullName}</span>}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '1rem' }}>
              <div className="form-field">
                <label htmlFor="vyra-email" className="form-label">
                  Email Address *
                </label>
                <input
                  id="vyra-email"
                  name="email"
                  type="email"
                  className="form-input"
                  placeholder="name@domain.com"
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="vyra-phone" className="form-label">
                  Phone Number *
                </label>
                <input
                  id="vyra-phone"
                  name="phone"
                  type="tel"
                  className="form-input"
                  placeholder="+91 98XXX XXXXX"
                  value={form.phone}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.phone)}
                />
                {errors.phone && <span className="form-error">{errors.phone}</span>}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="vyra-tier" className="form-label">
                Preferred Membership
              </label>
              <select
                id="vyra-tier"
                name="tier"
                className="form-select"
                value={form.tier}
                onChange={handleChange}
              >
                {MEMBERSHIP_TIERS.map((tier) => (
                  <option key={tier.id} value={tier.name}>
                    {tier.code} {tier.name} ({tier.price}
                    {tier.cadence})
                  </option>
                ))}
                <option value="Private Trial Session">Single Private Trial &amp; Walkthrough</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="vyra-goal" className="form-label">
                Training Background &amp; Intent (Optional)
              </label>
              <textarea
                id="vyra-goal"
                name="goal"
                rows={3}
                className="form-textarea"
                placeholder="Share your current training rhythm, recovery needs, or preferred schedule."
                value={form.goal}
                onChange={handleChange}
              />
            </div>

            <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--warm-grey)' }}>
                Demo enquiry form · No external charge or commitment
              </span>
              <MagneticButton type="submit" variant="solid" disabled={status === 'loading'}>
                {status === 'loading' ? 'Submitting...' : 'Submit Enquiry'}
                <ArrowRight size={15} />
              </MagneticButton>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
