'use client';
import React from 'react';
import Link from 'next/link';

export default function BottomNav() {
  return (
    <div
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 bg-white rounded-full px-6 py-2"
      style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08), 0 8px 32px rgba(0,0,0,0.12)' }}
    >
      <span className="font-mondwest text-xl font-semibold text-[#051A24]" style={{ lineHeight: 1 }}>
        KG
      </span>
      <div className="w-px h-4 bg-[#051A24]/20" />
      <Link
        href="/Contact"
        className="whitespace-nowrap text-sm font-medium text-[#051A24] hover:opacity-70 transition-opacity"
      >
        Get in touch
      </Link>
      <Link
        href="/Hackathons"
        className="inline-flex items-center justify-center whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium text-white transition-opacity hover:opacity-80"
        style={{
          background: '#051A24',
          boxShadow: '0 1px 2px 0 rgba(5,26,36,0.10), inset 0 2px 8px 0 rgba(255,255,255,0.50)',
        }}
      >
        View awards
      </Link>
    </div>
  );
}
