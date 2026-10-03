'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import MagneticButton from '@/components/MagneticButton';

interface ProjectCardProps {
  project: {
    id: number;
    number: string;
    title: string;
    description: string;
    techstack: string[];
    imageSrc: string;
    link: string;
  };
  index: number;
  className?: string;
  style?: React.CSSProperties;
  size?: 'large' | 'medium' | 'small';
}

const ProjectCard: React.FC<ProjectCardProps> = React.memo(({ project, className = '', style, size = 'medium' }) => {
  const hasLink = project.link && project.link !== '#';
  
  const cardRef = useRef<HTMLDivElement>(null);
  const shineRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !shineRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Rotate ±5deg
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;
    
    cardRef.current.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    
    // Shine overlay position via CSS vars
    shineRef.current.style.setProperty('--mx', `${x}px`);
    shineRef.current.style.setProperty('--my', `${y}px`);
    shineRef.current.style.opacity = '0.06';
  };

  const handleMouseLeave = () => {
    if (!cardRef.current || !shineRef.current) return;
    
    cardRef.current.style.transform = `perspective(900px) rotateX(0deg) rotateY(0deg)`;
    shineRef.current.style.opacity = '0';
  };

  // Determine image height based on size
  let imageHeightClass = 'h-[140px]';
  if (size === 'large') imageHeightClass = 'h-[180px]';
  if (size === 'small') imageHeightClass = 'h-[110px]';

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative flex flex-col bg-[#051A24] border border-white/10 rounded-[14px] overflow-hidden cursor-default transition-transform duration-400 ease-out ${className}`}
      style={{ ...style, transformStyle: 'preserve-3d' }}
    >
      {/* Shine Sweep Overlay */}
      <div 
        ref={shineRef}
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-400"
        style={{
          background: `radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,1) 0%, transparent 60%)`
        }}
      />

      {/* Project image */}
      <div className={`relative w-full ${imageHeightClass} overflow-hidden shrink-0`}>
        <Image
          src={project.imageSrc}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-400 ease-out group-hover:scale-105"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#051A24]/90 z-10" />
      </div>

      {/* Content */}
      <div className="relative z-10 p-[16px] flex flex-col flex-grow bg-[#051A24]">
        {/* Title + tagline */}
        <div className="mb-4">
          <h3 className="text-white font-medium text-lg leading-snug">{project.title}</h3>
          <p className="text-white/50 text-sm mt-1 leading-relaxed">{project.description}</p>
        </div>

        {/* Tech icons + Visit CTA */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/10">
          <div className="flex items-center gap-3">
            {project.techstack.map((icon, i) => (
              <div
                key={i}
                className="relative w-5 h-5 opacity-50 group-hover:opacity-90 transition-opacity duration-300"
              >
                <Image src={icon} alt="tech" fill sizes="20px" className="object-contain" />
              </div>
            ))}
          </div>

          {hasLink && (
            <MagneticButton>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-white text-xs font-semibold opacity-100 translate-x-0 transition-all duration-300 md:opacity-0 md:translate-x-2 md:group-hover:opacity-100 md:group-hover:translate-x-0 md:group-focus-within:opacity-100 md:group-focus-within:translate-x-0 focus-visible:underline"
              >
                Visit <span className="text-sm leading-none">→</span>
              </a>
            </MagneticButton>
          )}
        </div>
      </div>
    </div>
  );
});

ProjectCard.displayName = 'ProjectCard';

export default ProjectCard;