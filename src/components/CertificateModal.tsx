'use client';

import React, { useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import { Certificate } from '@/data/certificates';

type CertificateModalProps = {
  certificates: Certificate[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export default function CertificateModal({
  certificates,
  activeIndex,
  onClose,
  onNavigate,
}: CertificateModalProps) {
  const isOpen = activeIndex !== null;
  const total = certificates.length;

  const goTo = useCallback(
    (delta: number) => {
      if (activeIndex === null) return;
      onNavigate((activeIndex + delta + total) % total);
    },
    [activeIndex, onNavigate, total]
  );

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') goTo(1);
      if (e.key === 'ArrowLeft') goTo(-1);
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, goTo, onClose]);

  const active = activeIndex !== null ? certificates[activeIndex] : null;

  return (
    <AnimatePresence>
      {isOpen && active && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10"
          style={{ background: 'rgba(5,26,36,0.85)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          {/* Close button */}
          <button
            type="button"
            aria-label="Close certificate viewer"
            onClick={onClose}
            className="absolute z-10 top-5 right-5 md:top-8 md:right-8 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {/* Prev arrow */}
          {total > 1 && (
            <button
              type="button"
              aria-label="Previous certificate"
              onClick={(e) => {
                e.stopPropagation();
                goTo(-1);
              }}
              className="absolute z-10 left-2 md:left-6 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
          )}

          {/* Next arrow */}
          {total > 1 && (
            <button
              type="button"
              aria-label="Next certificate"
              onClick={(e) => {
                e.stopPropagation();
                goTo(1);
              }}
              className="absolute z-10 right-2 md:right-6 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          )}

          {/* Content */}
          <motion.div
            key={activeIndex}
            className="flex w-full max-w-3xl flex-col items-center"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="relative w-full overflow-hidden rounded-2xl bg-white"
              style={{ aspectRatio: '4 / 3', boxShadow: '0 20px 60px rgba(0,0,0,0.4)' }}
            >
              <Image
                src={active.image}
                alt={active.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-contain"
                priority
              />
            </div>

            <div className="mt-5 text-center px-2">
              <h3 className="text-white font-semibold text-lg md:text-xl">{active.title}</h3>
              <p className="text-white/60 text-sm mt-1">
                {active.issuer} &middot; {active.date}
              </p>
              {total > 1 && (
                <p className="text-white/40 text-xs mt-3 tracking-wider">
                  {activeIndex! + 1} / {total}
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
