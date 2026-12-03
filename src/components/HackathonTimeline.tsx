'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { hackathons, HackathonOutcome } from '@/data/hackathons';

const outcomeConfig: Record<
  HackathonOutcome,
  { dot: string; badge: string; badgeBg: string; label: string }
> = {
  winner: {
    dot: '#7F77DD',
    badge: 'text-[#7F77DD]',
    badgeBg: 'bg-[#7F77DD]/15',
    label: 'Winner',
  },
  'runner-up': {
    dot: '#1D9E75',
    badge: 'text-[#1D9E75]',
    badgeBg: 'bg-[#1D9E75]/15',
    label: 'Runner-up',
  },
  participant: {
    dot: '#888780',
    badge: 'text-[#888780]',
    badgeBg: 'bg-[#888780]/15',
    label: 'Participant',
  },
};

const HackathonTimeline: React.FC = () => {
  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-8">
      <div className="relative">
        {hackathons.map((h, index) => {
          const config = outcomeConfig[h.outcome];
          const isLast = index === hackathons.length - 1;

          return (
            <motion.div
              key={index}
              className="relative flex gap-6 mb-8"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
            >
              {/* Left: dot + vertical line */}
              <div className="flex flex-col items-center flex-shrink-0" style={{ width: '20px' }}>
                {/* Dot */}
                <div
                  className="w-4 h-4 rounded-full z-10 mt-5 flex-shrink-0 ring-2 ring-offset-2 ring-offset-[#0d0e1a]"
                  style={{ backgroundColor: config.dot, '--tw-ring-color': config.dot } as React.CSSProperties}
                />
                {/* Vertical connector line */}
                {!isLast && (
                  <div
                    className="flex-1 w-px mt-1"
                    style={{ backgroundColor: config.dot, opacity: 0.25, minHeight: '32px' }}
                  />
                )}
              </div>

              {/* Right: card */}
              <div className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded-2xl p-5 hover:border-white/20 transition-colors duration-200">
                {/* Top row: date + badge */}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-500 tracking-wider">{h.date}</span>
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${config.badge} ${config.badgeBg}`}
                  >
                    {config.label}
                  </span>
                </div>

                {/* Event name */}
                <h3 className="text-white font-bold text-lg mb-1">{h.name}</h3>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed mb-3">{h.description}</p>

                {/* Tech pills */}
                <div className="flex flex-wrap gap-1.5">
                  {h.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-0.5 rounded-md bg-violet-500/10 text-violet-300 border border-violet-500/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default HackathonTimeline;
