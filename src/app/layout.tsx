import type { Metadata } from 'next';
import React from 'react';
import { Geist, Geist_Mono } from 'next/font/google';
import { gilroy } from '@/fonts/fonts';
import SiteShell from '@/components/SiteShell';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Kushal Ghimire | Full-Stack Developer & Web3 Builder',
  description:
    'Portfolio of Kushal Ghimire, a Kathmandu-based full-stack developer and Web3 builder creating useful products across web, blockchain, and AI.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${gilroy.variable} antialiased bg-white text-[#051A24] font-sans`}
      >
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
