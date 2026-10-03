'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

interface SplitRevealProps {
  text: string;
  className?: string;
  delay?: number;
}

export default function SplitReveal({
  text,
  className,
  delay = 0,
}: SplitRevealProps) {
  const elementRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const el = elementRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const split = SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
      });

      gsap.from(split.lines, {
        y: '100%',
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      });
    });

    return () => ctx.revert();
  }, [text, delay]);

  return (
    <p ref={elementRef} className={className}>
      {text}
    </p>
  );
}
