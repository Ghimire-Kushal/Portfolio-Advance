'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import ScrollReveal from '@/components/ScrollReveal';
import CertificateModal from '@/components/CertificateModal';
import { certificates } from '@/data/certificates';

const shadowCard =
  '0 4px 16px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.04)';

export default function CertificatesSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className="w-full max-w-6xl px-6 mt-24 md:mt-32">
      <ScrollReveal className="flex w-full items-center mb-4">
        <h2 className="font-mondwest text-4xl md:text-6xl font-normal text-[#051A24] tracking-tight">
          Certifications
        </h2>
      </ScrollReveal>

      <ScrollReveal delay={0.05} className="mb-10">
        <p className="text-[#051A24]/60 text-sm md:text-base max-w-xl">
          Want to see my certificates? Click any one below to view it full size,
          then use the arrows to browse through the rest.
        </p>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {certificates.map((cert, index) => (
            <button
              key={cert.title}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group relative flex flex-col text-left bg-white rounded-2xl overflow-hidden custom-corner-border transition-transform duration-300 hover:-translate-y-1"
              style={{ boxShadow: shadowCard }}
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#051A24]/5">
                <Image
                  src={cert.image}
                  alt={cert.title}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#051A24]/0 group-hover:bg-[#051A24]/10 transition-colors duration-300" />
              </div>
              <div className="p-3">
                <h3 className="text-[#051A24] text-sm font-semibold leading-snug line-clamp-2">
                  {cert.title}
                </h3>
                <p className="text-[#051A24]/50 text-xs mt-1 truncate">{cert.issuer}</p>
              </div>
            </button>
          ))}
        </div>
      </ScrollReveal>

      <CertificateModal
        certificates={certificates}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </div>
  );
}
