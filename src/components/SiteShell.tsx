'use client';

import React, { useEffect, useRef, useState } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SlideTabs } from '@/components/ui/slide-tabs';

gsap.registerPlugin(ScrollTrigger);

const items = [
  { label: 'Home', href: '/' },
  { label: 'Awards', href: '/Hackathons' },
  { label: 'Contact', href: '/Contact' },
];

export default function SiteShell({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const lenis = useRef<Lenis | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(prefersReducedMotion.matches);
    if (prefersReducedMotion.matches) return;

    lenis.current = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenis.current.on('scroll', ScrollTrigger.update);
    const tickerCallback = (time: number) => {
      lenis.current?.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.current?.destroy();
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 flex w-full items-center justify-between px-4 py-2 md:px-8 md:py-3 bg-white/80 backdrop-blur-sm border-b border-slate-100">
        <Link href="/" aria-label="Kushal Ghimire home">
          <Image
            src="/logo/BM2.png"
            alt="BM Logo"
            width={35}
            height={35}
            priority
            className="m-2 h-[35px] w-[35px] md:m-4 transition-all duration-300 hover:scale-110"
          />
        </Link>
        <div className="hidden md:block">
          <SlideTabs items={items} />
        </div>
        <nav aria-label="Main navigation" className="md:hidden flex gap-4 mr-4">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? 'page' : undefined}
              className={`text-sm font-medium transition-colors ${
                pathname === item.href ? 'text-[#051A24]' : 'text-[#051A24]/50'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          initial={reducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: reducedMotion ? 0 : 0.3, ease: 'easeInOut' }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
