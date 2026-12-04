'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollReveal from '@/components/ScrollReveal';

gsap.registerPlugin(ScrollTrigger);

interface Stat {
  value: number;
  label: string;
  suffix?: string;
}

const stats: Stat[] = [
  { value: 7, label: 'Featured projects' },
  { value: 1, label: 'Codefest, Hackerthon Success', suffix: '+' },
  { value: 600, label: 'Startup applicants', suffix: '+' },
];

export default function StatsCounter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(prefersReduced);

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      stats.forEach((stat, i) => {
        const el = numberRefs.current[i];
        if (!el) return;

        const obj = { val: 0 };

        gsap.to(obj, {
          val: stat.value,
          duration: 1.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}${stat.suffix ?? ''}`;
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <ScrollReveal direction="up">
      <div
        ref={containerRef}
        className="flex flex-wrap justify-center gap-12 md:gap-24 py-16 md:py-24 px-4"
      >
        {stats.map((stat, i) => (
          <div key={stat.label} className="flex flex-col items-center">
            <span
              ref={(el) => {
                numberRefs.current[i] = el;
              }}
              className="text-6xl md:text-8xl font-extrabold text-[#051A24]"
            >
              {reducedMotion ? `${stat.value}${stat.suffix ?? ''}` : `0${stat.suffix ?? ''}`}
            </span>
            <span className="text-sm text-[#051A24]/50 tracking-widest uppercase mt-2">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </ScrollReveal>
  );
}
