import { useRef } from 'react';

export default function MagneticButton({
  children,
  className = '',
  variant = 'outline',
  href,
  onClick,
  type = 'button',
  ...rest
}) {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate3d(${x * 0.18}px, ${y * 0.22}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (ref.current) {
      ref.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  const classes = `btn-editorial btn-editorial--${variant} ${className}`.trim();

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        className={classes}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), color 0.35s ease, background-color 0.35s ease, border-color 0.35s ease' }}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      className={classes}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), color 0.35s ease, background-color 0.35s ease, border-color 0.35s ease' }}
      {...rest}
    >
      {children}
    </button>
  );
}
