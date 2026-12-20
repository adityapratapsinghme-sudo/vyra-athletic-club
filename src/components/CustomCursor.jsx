import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const [mode, setMode] = useState('default'); // 'default' | 'hover' | 'drag'
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const mqPointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!mqPointer.matches || mqMotion.matches) return;

    let rafId = null;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const tick = () => {
      currentX += (targetX - currentX) * 0.2;
      currentY += (targetY - currentY) * 0.2;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    const handleMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) setVisible(true);

      const target = e.target;
      if (target?.closest('[data-cursor="drag"]')) {
        setMode('drag');
      } else if (target?.closest('a, button, input, select, textarea, [data-cursor="hover"]')) {
        setMode('hover');
      } else {
        setMode('default');
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [visible]);

  const className = [
    'custom-cursor',
    mode === 'hover' ? 'is-hover' : '',
    mode === 'drag' ? 'is-drag' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={cursorRef}
      className={className}
      aria-hidden="true"
      style={{ opacity: visible ? 1 : 0 }}
    >
      {mode === 'drag' && <span className="custom-cursor-label">Drag</span>}
    </div>
  );
}
