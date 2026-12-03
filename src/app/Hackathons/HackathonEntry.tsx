// components/HackathonEntry.tsx
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface HackathonEntryProps {
  entryNumber: string;
  title: string;
  award: string;
  description: string;
  imageSrc?: string;
  projectLink?: string;
  trophyType: 'first' | 'second' | 'third' | 'special' | 'participant' | string;
  techStackIcons?: string[];
}

const trophyImagePaths: Record<string, string> = {
  first: '/trophies/gold_trophy.png',
  second: '/trophies/silver_tropy.png',
  third: '/trophies/bronze_trophy.png',
  special: '/trophies/special_trophy.png',
  participant: '/trophies/participant_trophy.png',
};

const HackathonEntry: React.FC<HackathonEntryProps> = ({
  entryNumber,
  title,
  award,
  description,
  imageSrc,
  projectLink,
  trophyType,
  techStackIcons,
}) => {
  const trophyImagePath = trophyImagePaths[trophyType];
  const hasLink = projectLink && projectLink !== '#';

  return (
    <div className="group relative flex flex-col md:flex-row gap-6 md:gap-10 bg-white/[0.03] hover:bg-white/[0.05] border border-white/10 rounded-2xl p-5 md:p-8 mb-6 transition-colors duration-300 overflow-hidden">
      {/* Ghost entry number watermark */}
      <span className="absolute top-4 right-6 text-8xl font-extrabold text-white/[0.04] select-none leading-none pointer-events-none">
        {entryNumber}
      </span>

      {/* Project image */}
      {imageSrc && (
        <div className="flex-shrink-0 w-full md:w-72 lg:w-80 aspect-video relative rounded-xl overflow-hidden bg-white/[0.05]">
          {hasLink ? (
            <Link href={projectLink!} target="_blank" rel="noopener noreferrer" className="relative block w-full h-full">
              <Image
                src={imageSrc}
                alt={title}
                fill
                sizes="(max-width: 768px) 100vw, 320px"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </Link>
          ) : (
            <Image
              src={imageSrc}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, 320px"
              className="object-cover"
            />
          )}
        </div>
      )}

      {/* Content */}
      <div className="flex flex-col justify-between flex-1 gap-4 relative z-10">
        {/* Award badge */}
        <div className="flex items-center gap-2">
          {trophyImagePath && (
            <Image
              src={trophyImagePath}
              alt={award}
              width={16}
              height={16}
              className="object-contain opacity-80"
            />
          )}
          <span className="text-violet-400 text-xs font-semibold tracking-widest uppercase">
            {award}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-white text-2xl md:text-3xl lg:text-4xl font-bold leading-tight">
          {title}
        </h3>

        {/* Description */}
        <p className="text-gray-400 text-sm md:text-base leading-relaxed">
          {description}
        </p>

        {/* Footer: tech stack icons + visit button */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/[0.07]">
          {techStackIcons && techStackIcons.length > 0 && (
            <div className="flex items-center gap-3">
              {techStackIcons.map((iconPath, i) => (
                <div key={i} className="relative w-5 h-5 opacity-50 group-hover:opacity-90 transition-opacity duration-300">
                  <Image src={iconPath} alt="" fill sizes="20px" className="object-contain" />
                </div>
              ))}
            </div>
          )}

          {hasLink && (
            <Link
              href={projectLink!}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-violet-500/10 hover:bg-violet-500/20 text-violet-300 border border-violet-500/25 hover:border-violet-400/50 text-xs font-semibold px-4 py-2 rounded-full transition-all duration-300"
            >
              View Project <span className="text-sm">→</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default HackathonEntry;
