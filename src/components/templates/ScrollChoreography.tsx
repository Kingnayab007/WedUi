'use client';

import { useEffect, useRef, useState } from 'react';

interface ScrollProgressBarProps {
  color: string;
}

/**
 * Thin GPU-accelerated scroll progress indicator fixed under the sticky top bar.
 */
export function ScrollProgressBar({ color }: ScrollProgressBarProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const next = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(next);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[3px] w-full bg-black/5 pointer-events-none"
    >
      <div
        className="h-full origin-left transition-transform duration-75 ease-out"
        style={{
          backgroundColor: color,
          transform: `scaleX(${progress})`,
        }}
      />
    </div>
  );
}

interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'left' | 'right' | 'scale' | 'fade';
  delayMs?: number;
}

export function RevealBlock({
  children,
  className = '',
  direction = 'up',
  delayMs = 0,
}: RevealBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform =
    direction === 'up'
      ? 'translate-y-10 opacity-0'
      : direction === 'left'
      ? '-translate-x-10 opacity-0'
      : direction === 'right'
      ? 'translate-x-10 opacity-0'
      : direction === 'scale'
      ? 'scale-95 opacity-0'
      : 'opacity-0';

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
        visible ? 'translate-x-0 translate-y-0 scale-100 opacity-100' : hiddenTransform
      } ${className}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}

interface ParallaxLayerProps {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}

export function ParallaxLayer({
  children,
  speed = 0.08,
  className = '',
}: ParallaxLayerProps) {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const handle = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = window.scrollY || 0;
        setOffsetY(Math.min(72, Math.max(-40, y * speed)));
      });
    };
    window.addEventListener('scroll', handle, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handle);
    };
  }, [speed]);

  return (
    <div
      className={`will-change-transform ${className}`}
      style={{ transform: `translate3d(0, ${offsetY}px, 0)` }}
    >
      {children}
    </div>
  );
}
