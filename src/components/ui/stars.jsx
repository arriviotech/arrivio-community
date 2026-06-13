import React, { useMemo, useCallback, useEffect, useRef } from 'react';
import { cn } from '../../utils/utils';

function generateStars(count, starColor) {
  const shadows = [];
  for (let i = 0; i < count; i++) {
    const x = Math.floor(Math.random() * 4000) - 2000;
    const y = Math.floor(Math.random() * 4000) - 2000;
    shadows.push(`${x}px ${y}px ${starColor}`);
  }
  return shadows.join(', ');
}

// CSS keyframes injected once at module load — the compositor animates the
// transform on the GPU, no per-frame JS work.
const KEYFRAMES_ID = 'arrivio-stars-keyframes';
if (typeof document !== 'undefined' && !document.getElementById(KEYFRAMES_ID)) {
  const style = document.createElement('style');
  style.id = KEYFRAMES_ID;
  style.textContent = `
    @keyframes arrivio-stars-scroll {
      from { transform: translate3d(0, 0, 0); }
      to   { transform: translate3d(0, -2000px, 0); }
    }
  `;
  document.head.appendChild(style);
}

function StarLayer({ count = 1000, size = 1, duration = 50, starColor = '#fff', className, ...props }) {
  const boxShadow = useMemo(() => generateStars(count, starColor), [count, starColor]);

  return (
    <div
      className={cn('absolute top-0 left-0 w-full h-[2000px]', className)}
      style={{
        animation: `arrivio-stars-scroll ${duration}s linear infinite`,
        willChange: 'transform',
      }}
      {...props}
    >
      <div className="absolute bg-transparent rounded-full" style={{ width: `${size}px`, height: `${size}px`, boxShadow }} />
      <div className="absolute bg-transparent rounded-full top-[2000px]" style={{ width: `${size}px`, height: `${size}px`, boxShadow }} />
    </div>
  );
}

export function StarsBackground({ children, className, factor = 0.05, speed = 50, starColor = '#fff', ...props }) {
  // Parallax: write to a CSS transform on rAF rather than driving framer-motion
  // springs (which would re-render on every frame). The compositor reads the
  // transform and animates entirely off the main thread.
  const wrapperRef = useRef(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef(0);

  useEffect(() => {
    const tick = () => {
      const cur = currentRef.current;
      const tgt = targetRef.current;
      cur.x += (tgt.x - cur.x) * 0.08;
      cur.y += (tgt.y - cur.y) * 0.08;
      if (wrapperRef.current) {
        wrapperRef.current.style.transform = `translate3d(${cur.x}px, ${cur.y}px, 0)`;
      }
      const close = Math.abs(cur.x - tgt.x) < 0.1 && Math.abs(cur.y - tgt.y) < 0.1;
      if (close) {
        rafRef.current = 0;
      } else {
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    // Store the ticker so the mouse handler can kick it off.
    wrapperRef.current.__startTick = () => {
      if (!rafRef.current) rafRef.current = requestAnimationFrame(tick);
    };
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    };
  }, []);

  const handleMouseMove = useCallback((e) => {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    targetRef.current = {
      x: -(e.clientX - centerX) * factor,
      y: -(e.clientY - centerY) * factor,
    };
    wrapperRef.current?.__startTick?.();
  }, [factor]);

  return (
    <div
      className={cn('relative size-full overflow-hidden', className)}
      onMouseMove={handleMouseMove}
      {...props}
    >
      {/* Layer counts trimmed from 1000 + 400 + 200 (1600 total) to
          200 + 80 + 40 (320 total). Same 3-layer parallax depth, but the
          per-layer box-shadow string is ~80% shorter — much cheaper paint. */}
      <div ref={wrapperRef} style={{ willChange: 'transform' }}>
        <StarLayer count={200} size={1} duration={speed} starColor={starColor} />
        <StarLayer count={80}  size={2} duration={speed * 2} starColor={starColor} />
        <StarLayer count={40}  size={3} duration={speed * 3} starColor={starColor} />
      </div>
      {children}
    </div>
  );
}
