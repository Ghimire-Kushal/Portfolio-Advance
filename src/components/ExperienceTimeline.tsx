'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import Image from 'next/image';
// Removed unused import
// import { comma } from 'postcss/lib/list';


const experiences = [
  {
    id: 1,
    title: 'Computer Science Student',
    company: 'Secondary Education',
    year: '2078',
    description: 'Completed secondary education with Computer Science as a major subject. Developed a strong foundation in programming by learning C and C++, which strengthened logical thinking and problem-solving abilities. My interest in technology and software development began here.',
    logo: '/exp_logos/school.svg',
  },
  {
    id: 2,
    title: 'Science Student with Computer Science',
    company: 'Higher Secondary Education',
    year: '2081',
    description: 'Pursued Science with Computer Science as an additional subject. Learned the fundamentals of web development, including HTML, CSS, and JavaScript. Applied these skills by building personal projects, including a YouTube-inspired web application, which enhanced my understanding of front-end development.',
    logo: '/exp_logos/science.svg',
  },
  {
    id: 3,
    title: 'BSc. CSIT Student',
    company: 'Academic & Technical Growth',
    year: '2081/2082 – Present',
    description: 'Currently pursuing a Bachelor\'s degree in Computer Science and Information Technology (BSc. CSIT). Actively participated in JavaScript and React.js bootcamps, completed industry-recognized courses from Red Hat and Cisco, and developed multiple real-world projects using React.js, Node.js, and modern web technologies.',
    logo: '/exp_logos/university.svg',
  },
  {
    id: 4,
    title: 'Hackathon Competitor',
    company: 'Innovation & Team Collaboration',
    year: '2082 – Present',
    description: 'Participated in numerous hackathons and technology competitions, achieving top positions in several events. These experiences helped strengthen teamwork, communication, leadership, and problem-solving skills while working under pressure to deliver innovative solutions.',
    logo: '/exp_logos/hackathon.svg',
  },
  {
    id: 5,
    title: 'Web3 Builder & Bounty Participant',
    company: 'Blockchain Ecosystem',
    year: '2083 – Present',
    description: 'Began exploring Web3 technologies, focusing on blockchain fundamentals, decentralized applications, and the emerging digital economy. Actively participated in multiple bounty programs organized by Superteam Nepal, earning recognition and rewards through successful project contributions and technical solutions.',
    logo: '/exp_logos/web3.svg',
  },
  {
    id: 6,
    title: 'Startup Program Participant',
    company: 'Superteam Nepal Startup Pokhara',
    year: '2083',
    description: 'Selected among the Top 20 participants from over 600–700 applicants for the Superteam Nepal Startup Pokhara program. Collaborated with my team on TRUVA, a Web3-focused project, gaining valuable experience in startup development, product building, teamwork, networking, and entrepreneurship.',
    logo: '/exp_logos/superteam.svg',
  },
  {
    id: 7,
    title: 'Freelance Developer',
    company: 'Web2 & Web3 Development',
    year: 'Present',
    description: 'Currently working as a freelance developer, building and contributing to both Web2 and Web3 projects. Working with modern technologies including React.js, Node.js, JavaScript, blockchain tools, and decentralized application frameworks while helping clients transform ideas into functional digital products.',
    logo: '/exp_logos/freelance.svg',
  },
];

const ExperienceTimeline: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"] // Adjust offset as needed
  });

  // Smooth the scroll progress value for the line and dot
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    // Increased restDelta slightly. This means the spring animation
    // will consider itself 'at rest' sooner, potentially reducing
    // updates when the dot reaches the end of the scroll.
    restDelta: 0.01
  });

  // Create a motion value for the dot's top position, based on the *sprung* scaleY value
  // We map the scaleY value (which goes from 0 to 1) to the full height of the container (0% to 100%)
  const dotTop = useTransform(scaleY, [0, 1], ['0%', '100%']);

  return (
    <div ref={containerRef} className="relative w-full max-w-5xl mx-auto py-16 px-4 sm:px-6 lg:px-8 mt-10">
      {/* Central Timeline Line */}
      {/* Framer Motion automatically promotes transform properties for hardware acceleration */}
      <motion.div
        className="absolute left-2 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-slate-200 via-slate-300 to-slate-400 transform -translate-x-1/2"
        style={{ scaleY: scaleY, transformOrigin: 'top' }}
      />

      {/* Glowing Dot */}
      {/* Framer Motion handles the 'top' style updates efficiently */}
      <motion.div
        className="absolute left-2 md:left-1/2 w-4 h-4 rounded-full bg-[#051A24] shadow-[0_0_15px_5px_rgba(5,26,36,0.2)] transform -translate-x-1/2"
        // Use the dotTop motion value (derived from the sprung scaleY) for the top style
        style={{ top: dotTop }}
        // Optional: Add will-change property as a hint to the browser (use with caution)
        // className="absolute left-1/2 w-4 h-4 rounded-full bg-cyan-500 shadow-[0_0_15px_5px_rgba(0,255,255,0.5)] transform -translate-x-1/2 will-change-top"
      />


      <div className="relative space-y-24">
        {experiences.map((exp, index) => (
          // Changed grid to 2 columns, removed the 'auto' middle column
          <div key={exp.id} className="relative ml-8 md:ml-0 grid grid-cols-1 md:grid-cols-2 items-start gap-x-20 bg-white rounded-2xl p-6 shadow-sm border border-slate-100 md:bg-transparent md:border-0 md:shadow-none">
            {/* Side 1: Title, Company, Year, Logo - Conditional Alignment */}
            <div className={`flex flex-col ${index % 2 === 0 ? 'md:items-end md:text-right' : 'md:items-start md:text-left'} ${index % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}>
              <h3 className="md:text-2xl text-xl font-bold text-[#051A24]">{exp.title}</h3>

              <p className="text-lg text-[#051A24]/70 mb-1">{exp.company}</p>
              {/* Year */}
              <span
                className="text-sm md:text-xl font-normal text-[#051A24]/40 mb-2"
                style={{ letterSpacing: '0.4em' }}
              >
                {exp.year}
              </span>

              {/* Logo */}
              <div className="w-10 h-10 relative flex items-center justify-center md:my-0 my-5"> {/* Added flex centering for logos */}
                <Image
                  src={exp.logo}
                  alt={`${exp.company} logo`}
                  fill
                  style={{ objectFit: 'contain' }} // Use contain to show the whole logo
                  unoptimized // Keep if necessary for SVGs, but test without if possible
                />
              </div>
            </div>

            {/* Side 2: Description - Conditional Alignment */}
            <div className={`text-[#051A24]/60 text-sm md:text-lg ${index % 2 !== 0 ? 'md:text-right' : 'text-left'} ${index % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
              <p>{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExperienceTimeline;