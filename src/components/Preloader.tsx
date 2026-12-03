'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const overlayRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (sessionStorage.getItem('visited')) {
      setLoading(false);
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      sessionStorage.setItem('visited', '1');
      setLoading(false);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem('visited', '1');
        setLoading(false);
      },
    });

    tl.from(lettersRef.current, {
      opacity: 0,
      y: 20,
      duration: 0.5,
      stagger: 0.07,
      ease: 'power3.out',
    });

    tl.to(overlayRef.current, {
      y: '-100%',
      duration: 0.9,
      ease: 'power4.inOut',
      delay: 0.4,
    });

    return () => {
      tl.kill();
    };
  }, []);

  if (!loading) return null;

  const name = 'Kushal Ghimire';

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0d0e1a]"
    >
      <span className="text-4xl md:text-6xl font-extrabold text-white tracking-tight">
        {name.split('').map((char, i) => (
          <span
            key={i}
            ref={(el) => {
              if (el) lettersRef.current[i] = el;
            }}
            className="inline-block"
            style={{ whiteSpace: char === ' ' ? 'pre' : undefined }}
          >
            {char}
          </span>
        ))}
      </span>
    </div>
  );
}
