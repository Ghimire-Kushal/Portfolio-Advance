'use client';

import React, { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, useAnimation, useMotionValue } from 'framer-motion';

interface InfiniteMarqueeProps {
  images: string[]; // paths like '/hackathons/aihack.jpg'
  speed?: number;   // pixels per second, default 60
}

const InfiniteMarquee: React.FC<InfiniteMarqueeProps> = ({
  images,
  speed = 60,
}) => {
  // Duplicate for seamless loop
  const doubled = [...images, ...images];

  const controls = useAnimation();
  const x = useMotionValue(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const [trackWidth, setTrackWidth] = useState(0);
  const isPaused = useRef(false);
  const isDragging = useRef(false);
  const startXRef = useRef(0);
  const startMotionX = useRef(0);

  // Measure the width of one set of images (half the duplicated track)
  useEffect(() => {
    if (trackRef.current) {
      setTrackWidth(trackRef.current.scrollWidth / 2);
    }
  }, [images]);

  // Run infinite scroll animation
  const startScroll = (fromX: number) => {
    if (!trackWidth || isPaused.current || isDragging.current) return;
    const remaining = -(trackWidth) - fromX; // distance to end of first copy
    const duration = Math.abs(remaining) / speed;

    controls.start({
      x: -trackWidth,
      transition: {
        duration,
        ease: 'linear',
        onComplete: () => {
          // Snap back silently to 0 (same visual position) and loop
          x.set(0);
          if (!isPaused.current && !isDragging.current) {
            startScroll(0);
          }
        },
      },
    });
  };

  useEffect(() => {
    if (trackWidth > 0) {
      startScroll(x.get());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trackWidth]);

  const handleMouseEnter = () => {
    isPaused.current = true;
    controls.stop();
  };

  const handleMouseLeave = () => {
    if (isDragging.current) return;
    isPaused.current = false;
    startScroll(x.get());
  };

  // Manual drag with mouse
  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    isPaused.current = true;
    controls.stop();
    startXRef.current = e.clientX;
    startMotionX.current = x.get();
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    const delta = e.clientX - startXRef.current;
    let next = startMotionX.current + delta;
    // Wrap around
    if (next < -trackWidth) next = next + trackWidth;
    if (next > 0) next = next - trackWidth;
    x.set(next);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
    isPaused.current = false;
    startScroll(x.get());
  };

  // Touch drag
  const handleTouchStart = (e: React.TouchEvent) => {
    isDragging.current = true;
    isPaused.current = true;
    controls.stop();
    startXRef.current = e.touches[0].clientX;
    startMotionX.current = x.get();
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    const delta = e.touches[0].clientX - startXRef.current;
    let next = startMotionX.current + delta;
    if (next < -trackWidth) next = next + trackWidth;
    if (next > 0) next = next - trackWidth;
    x.set(next);
  };

  const handleTouchEnd = () => {
    isDragging.current = false;
    isPaused.current = false;
    startScroll(x.get());
  };

  return (
    <div
      className="relative w-full overflow-hidden select-none"
      style={{
        maskImage:
          'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <motion.div
        ref={trackRef}
        className="flex gap-4 cursor-grab active:cursor-grabbing"
        style={{ x }}
        animate={controls}
      >
        {doubled.map((src, i) => (
          <div
            key={i}
            className="flex-shrink-0 rounded-xl overflow-hidden border border-white/10"
            style={{ width: '320px', height: '220px' }}
          >
            <Image
              src={src}
              alt={`hackathon-${i}`}
              width={320}
              height={220}
              className="w-full h-full object-cover"
              unoptimized
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default InfiniteMarquee;
