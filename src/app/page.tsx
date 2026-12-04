'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

import BlurText from '@/blocks/TextAnimations/BlurText/BlurText';
import TrueFocus from '@/blocks/TextAnimations/TrueFocus/TrueFocus';
import TiltedCard from '@/blocks/Components/TiltedCard/TiltedCard';
import PixelTransition from '@/blocks/Components/PixelTransition/PixelTransition';
import ExperienceTimeline from '@/components/ExperienceTimeline';
import CertificatesSection from '@/components/CertificatesSection';
import SkillTag from '@/components/SkillTag';
import ProjectCard from '@/components/ProjectCard';
import ScrollReveal from '@/components/ScrollReveal';
import StatsCounter from '@/components/StatsCounter';
import BottomNav from '@/components/studio/BottomNav';
import { useInViewAnimation } from '@/hooks/useInViewAnimation';

/* ── Shadow constants ───────────────────────────────────── */
const shadowPrimary =
  '0 1px 2px 0 rgba(5,26,36,0.10), 0 4px 4px 0 rgba(5,26,36,0.09), 0 9px 6px 0 rgba(5,26,36,0.05), inset 0 2px 8px 0 rgba(255,255,255,0.50)';
const shadowCard =
  '0 4px 16px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.04)';

/* ── Data ───────────────────────────────────────────────── */
const projects = [
  {
    id: 1, number: '01', title: 'Swastha Nepal',
    description: 'AI-Powered Health Monitoring Platform',
    techstack: ['/techstack/react.svg', '/techstack/nextjs.svg'],
    imageSrc: '/solutions/swastha.jpeg',
    link: 'https://swastha-nepal.vercel.app/',
  },
  {
    id: 2, number: '02', title: 'Apollo College LMS',
    description: 'Learning Management System for Colleges',
    techstack: ['/techstack/python.svg', '/techstack/openai.svg'],
    imageSrc: '/solutions/Apollo.jpeg',
    link: 'https://college-lms-eight.vercel.app/login',
  },
  {
    id: 3, number: '03', title: 'Personal Data Tracker',
    description: 'Build Android APKs from web apps and track personal data, as well as convert web apps into Android APK files for distribution on the Google Play Store or direct installation on Android devices.',
    techstack: ['/techstack/react.svg', '/techstack/nextjs.svg', '/techstack/javascript.svg'],
    imageSrc: '/solutions/APk.jpeg',
    link: '#',
  },
   {
    id: 4, number: '04', title: 'HealthTracker',
    description: 'A web application that allows users to track their health metrics, set goals, and monitor progress over time. It provides insights and recommendations based on the collected data, Monitoring the health records.',
    techstack: ['/techstack/react.svg', '/techstack/nextjs.svg', '/techstack/javascript.svg'],
    imageSrc: '/solutions/codefest.png',
    link: 'https://genetics-six.vercel.app/',
  },
  
];

const marqueeItems = ['React', 'Next.js', 'Python', 'JavaScript', 'Node.js', 'TypeScript', 'AI/ML'];

const devSkills = ['Next.js', 'Node.js', 'JavaScript', 'React', 'CSS', 'Supabase', 'MySQL', 'Rust', 'MongoDB'];
const focusAreas = ['Full-Stack Applications', 'AI & Computer Vision', 'Civic Technology', 'Developer Tools'];

/* ── CSS Marquee ────────────────────────────────────────── */
function TechMarquee() {
  const doubled = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems];
  return (
    <div
      className="w-full overflow-hidden my-8"
      style={{
        maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
      }}
    >
      <div className="flex animate-marquee" style={{ width: 'max-content' }}>
        {doubled.map((label, i) => (
          <span key={i} className="flex items-center gap-2 text-[#051A24]/50 text-sm mx-5 shrink-0 font-medium">
            {label}
            <span className="text-[#051A24]/20 ml-2">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const skillsDevRef         = useRef<HTMLDivElement>(null);
  const skillsConRef         = useRef<HTMLDivElement>(null);
  const bentoGridRef         = useRef<HTMLDivElement>(null);



  /* Floating photo refs */
  const heroPhotoPlaceholderRef    = useRef<HTMLDivElement>(null);
  const whatIDoPhotoPlaceholderRef = useRef<HTMLDivElement>(null);
  const floatingPhotoRef           = useRef<HTMLDivElement>(null);

  const [reducedMotion, setReducedMotion] = useState(false);
  const { ref: heroRef, inView: heroInView } = useInViewAnimation(0.05);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    const ctxList: gsap.Context[] = [];

    /* ── Skill tag entrance animations ─────────────────── */
    [skillsDevRef, skillsConRef].forEach((ref) => {
      if (!ref.current) return;
      const ctx = gsap.context(() => {
        gsap.fromTo(ref.current!.querySelectorAll('.skill-tag'),
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 0.4, stagger: 0.06, ease: 'back.out(1.4)',
            scrollTrigger: { trigger: ref.current, start: 'top 85%' } }
        );
      });
      ctxList.push(ctx);
    });

    /* ── Floating photo: hero → "What I do" ────────────── */
    const floating     = floatingPhotoRef.current;
    const heroPH       = heroPhotoPlaceholderRef.current;
    const whatIDoPH    = whatIDoPhotoPlaceholderRef.current;

    if (floating && heroPH && whatIDoPH) {
      // Use a ticker that runs every frame to keep the floating photo
      // perfectly aligned with whichever placeholder it should follow.
      const updateFloatingPhoto = () => {
        const heroR = heroPH.getBoundingClientRect();
        const destR = whatIDoPH.getBoundingClientRect();
        const vh    = window.innerHeight;
        const vpCenter = vh / 2;

        // Compute blend: 0 = at hero, 1 = at destination
        const heroCenter = heroR.top + heroR.height / 2;
        const destCenter = destR.top + destR.height / 2;

        let p: number;
        if (heroCenter >= vpCenter) {
          // Hero placeholder is at or below viewport center → stick to hero
          p = 0;
        } else if (destCenter <= vpCenter) {
          // Dest placeholder is at or above viewport center → stick to dest
          p = 1;
        } else {
          // In between → interpolate
          p = (vpCenter - heroCenter) / (destCenter - heroCenter);
        }
        p = Math.max(0, Math.min(1, p));

        // Smooth-step easing for a more polished feel
        p = p * p * (3 - 2 * p);

        const x        = heroR.left   + (destR.left   - heroR.left)   * p;
        const y        = heroR.top    + (destR.top    - heroR.top)    * p;
        const w        = heroR.width  + (destR.width  - heroR.width)  * p;
        const h        = heroR.height + (destR.height - heroR.height) * p;
        const rotation = 8 * (1 - p);

        gsap.set(floating, { x, y, width: w, height: h, rotation, opacity: 1 });
      };

      // Run once immediately so the photo is positioned on load
      updateFloatingPhoto();
      // Then run on every frame
      gsap.ticker.add(updateFloatingPhoto);

      // Store for cleanup
      const cleanupTicker = () => { gsap.ticker.remove(updateFloatingPhoto); };
      ctxList.push({ revert: cleanupTicker } as unknown as gsap.Context);
    }

    /* ── Bento Grid Projects Entrance ────────────────────── */
    if (bentoGridRef.current && !reducedMotion) {
      const ctx = gsap.context(() => {
        gsap.fromTo('.bento-item',
          { y: 40, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.07, ease: 'power3.out',
            scrollTrigger: { trigger: bentoGridRef.current, start: 'top 80%' } }
        );
      });
      ctxList.push(ctx);
    }

    return () => ctxList.forEach((ctx) => ctx.revert());
  }, [reducedMotion]);

  const bentoGrid = [
    { gridColumn: "1 / 4", gridRow: "1 / 3", size: "large" }, // Project 1: Swastha Nepal
    { gridColumn: "4 / 7", gridRow: "1 / 2", size: "medium" }, // Project 2: Jana Sunuwaai
    { gridColumn: "4 / 6", gridRow: "2 / 3", size: "medium" }, // Project 3: GovFund Nepal
    { gridColumn: "6 / 7", gridRow: "2 / 3", size: "small" }, // Project 4: Civic Complaint
    { gridColumn: "1 / 3", gridRow: "3 / 4", size: "small" }, // Project 5
    { gridColumn: "3 / 5", gridRow: "3 / 4", size: "medium" }, // Project 6
    { gridColumn: "5 / 7", gridRow: "3 / 4", size: "small" }, // Project 7
  ];

  return (
    <>
      <main className="flex-grow flex flex-col items-center bg-white min-h-screen relative pb-24">

        {/* ── HERO ──────────────────────────────────────── */}
        <div
          ref={heroRef}
          className="w-full min-h-screen flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20 px-6 pt-12 lg:pt-0"
        >
          {/* Left — name & text */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <p
              className={`font-mono text-xs md:text-sm text-[#051A24]/50 mb-3 tracking-widest uppercase ${heroInView ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{ animationDelay: '0.1s' }}
            >
              Full-Stack Developer · Problem Solver
            </p>

            <div
              className={`${heroInView ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{ animationDelay: '0.2s' }}
            >
              <BlurText
                text="Kushal Ghimire"
                delay={150}
                animateBy="letters"
                direction="top"
                onAnimationComplete={() => {}}
                className="lg:text-9xl md:text-7xl text-5xl text-center md:text-left font-mondwest font-normal text-[#051A24] tracking-tight"
              />
            </div>

            <div
              className={`mt-3 ${heroInView ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{ animationDelay: '0.35s' }}
            >
              <TrueFocus
                sentence="Full-Stack Developer Problem Solver"
                manualMode={false}
                blurAmount={2}
                borderColor="#051A24"
                animationDuration={0.3}
                pauseBetweenAnimations={1}
              />
            </div>

            <div
              className={`flex flex-col sm:flex-row gap-3 mt-6 ${heroInView ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{ animationDelay: '0.5s' }}
            >
              <a
                href="/Contact"
                className="inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-medium text-white transition-opacity hover:opacity-80"
                style={{ background: '#051A24', boxShadow: shadowPrimary }}
              >
                Get in touch
              </a>
              <a
                href="/Hackathons"
                className="inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-medium text-[#051A24] transition-opacity hover:opacity-80 bg-white"
                style={{ boxShadow: '0 0 0 0.5px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.06)' }}
              >
                View awards
              </a>
            </div>
          </div>

          {/* Right — invisible placeholder; the floating photo sits here */}
          <div
            ref={heroPhotoPlaceholderRef}
            className="hidden lg:block flex-shrink-0"
            style={{ width: '340px', height: '440px' }}
          />
        </div>

        {/* ── TECH MARQUEE ──────────────────────────────── */}
        <TechMarquee />

        {/* ── DEVELOP + PHOTO (What I do) ────────────────── */}
        <div className="flex flex-col lg:flex-row items-start justify-center w-full max-w-6xl px-6 lg:mt-24 mt-10 lg:gap-16 gap-10">

          {/* Left — two info cards */}
          <div className="flex flex-col w-full max-w-lg space-y-6">
            <ScrollReveal direction="left">
              <div className="relative p-6 rounded-2xl bg-white custom-corner-border" style={{ boxShadow: shadowCard }}>
                <h3 className="text-[#051A24] font-semibold text-lg tracking-wide mb-3">DEVELOP</h3>
                <p className="text-[#051A24]/60 text-sm mt-2 leading-relaxed mb-5">
                  Full stack developer based in Kathmandu, Nepal — building useful web applications.
                  I work across the full stack with React, Next.js, Node, and TypeScript,
                  creating practical solutions for people and communities.
                </p>
                <h4 className="text-[#051A24] font-semibold mb-3 text-sm uppercase tracking-wider">Skillset &amp; tools</h4>
                <div className="flex flex-wrap gap-2" ref={skillsDevRef}>
                  {devSkills.map(skill => (
                    <div key={skill} className="skill-tag"><SkillTag skillName={skill} /></div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={0.1}>
              <div className="relative p-6 rounded-2xl bg-white custom-corner-border" style={{ boxShadow: shadowCard }}>
                <h3 className="text-[#051A24] font-semibold text-lg tracking-wide mb-3">PROJECTS &amp; IMPACT</h3>
                <p className="text-[#051A24]/60 text-sm mt-2 leading-relaxed mb-5">
                  I build full-stack applications, civic technology, and research-driven ML tools.
                  Pragmatic, production-ready solutions.
                </p>
                <h4 className="text-[#051A24] font-semibold mb-3 text-sm uppercase tracking-wider">Areas of focus</h4>
                <div className="flex flex-wrap gap-2" ref={skillsConRef}>
                  {focusAreas.map(area => (
                    <div key={area} className="skill-tag"><SkillTag skillName={area} /></div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right — "What I do" heading + photo placeholder */}
          {/* The floating photo will animate into this placeholder */}
          <div className="flex flex-col items-center w-full lg:w-auto">
            <h2 className="font-mondwest text-4xl md:text-6xl font-normal text-[#051A24] tracking-tight mb-8">
              What I do
            </h2>

            {/* Invisible placeholder — floating photo targets this */}
            <div
              ref={whatIDoPhotoPlaceholderRef}
              style={{ width: '420px', height: '540px' }}
              className="hidden lg:block rounded-2xl"
            />

            {/* Visible TiltedCard shown only on mobile (floating photo is desktop-only) */}
            <div className="lg:hidden mt-0">
              <TiltedCard
                imageSrc="/photos/tiltedcard.jpg"
                altText="Kushal Ghimire"
                captionText="Kushal Ghimire"
                containerHeight="380px"
                containerWidth="290px"
                imageHeight="380px"
                imageWidth="290px"
                rotateAmplitude={10}
                scaleOnHover={1.05}
                showMobileWarning={false}
                showTooltip={false}
                displayOverlayContent={false}
              />
            </div>
          </div>

        </div>

        {/* ── EXPERIENCE ────────────────────────────────── */}
        <div className="w-full max-w-6xl px-6 mt-24 md:mt-32">
          <ScrollReveal className="flex w-full items-center mb-10">
            <h2 className="font-mondwest text-4xl md:text-6xl font-normal text-[#051A24] tracking-tight">
              My Experience
            </h2>
          </ScrollReveal>
          <ScrollReveal className="w-full">
            <ExperienceTimeline />
          </ScrollReveal>
        </div>

        {/* ── CERTIFICATIONS ────────────────────────────── */}
        <CertificatesSection />

        {/* ── STATS ─────────────────────────────────────── */}
        <div className="w-full max-w-6xl px-6 mt-16">
          <StatsCounter />
        </div>

        {/* ── PROJECTS ──────────────────────────────────── */}
        <div className="w-full max-w-6xl px-6 mt-24 md:mt-32">
          <ScrollReveal className="flex w-full items-center mb-10">
            <h2 className="font-mondwest text-4xl md:text-6xl font-normal text-[#051A24] tracking-tight">
              My Projects
            </h2>
          </ScrollReveal>

          {/* BENTO GRID (Desktop) */}
          <div 
            ref={bentoGridRef}
            className="w-full hidden md:grid gap-[12px]"
            style={{ 
              gridTemplateColumns: 'repeat(6, 1fr)',
              gridAutoRows: 'minmax(0, auto)' 
            }}
          >
            {projects.map((project, index) => {
              const gridItem = bentoGrid[index % bentoGrid.length];
              return (
                <div 
                  key={project.id} 
                  className="bento-item h-full w-full"
                  style={{
                    gridColumn: gridItem.gridColumn,
                    gridRow: gridItem.gridRow,
                  }}
                >
                  <ProjectCard 
                    project={project} 
                    index={index} 
                    className="h-full w-full m-0" 
                    size={gridItem.size as 'large' | 'medium' | 'small'} 
                  />
                </div>
              );
            })}
          </div>

          {/* MOBILE FALLBACK */}
          <div className="w-full md:hidden grid grid-cols-1 gap-6">
            {projects.map((project, index) => (
              <ScrollReveal key={project.id}>
                <ProjectCard project={project} index={index} className="w-full m-0" />
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* ── FOOTER ────────────────────────────────────── */}
        <footer className="w-full max-w-6xl mx-auto px-6 mt-24 pb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-t border-slate-100 pt-8">
          <div className="flex flex-col gap-1">
            <span className="font-mondwest text-lg text-[#051A24]">Kushal Ghimire</span>
            <span className="text-sm text-[#051A24]/50">Kathmandu, Nepal</span>
          </div>
          <div className="flex gap-6">
            <a href="https://github.com/Ghimire-Kushal" target="_blank" rel="noopener noreferrer"
              className="text-sm text-[#051A24]/60 hover:text-[#051A24] transition-colors">GitHub</a>
            <a href="https://www.linkedin.com/in/kushal-ghimire-9448093b1/" target="_blank" rel="noopener noreferrer"
              className="text-sm text-[#051A24]/60 hover:text-[#051A24] transition-colors">LinkedIn</a>
            <a href="mailto:kushal.upr@gmail.com" target="_blank" rel="noopener noreferrer"
              className="text-sm text-[#051A24]/60 hover:text-[#051A24] transition-colors">Email</a>
          </div>
          <span className="text-xs text-[#051A24]/30">© {new Date().getFullYear()} Kushal Ghimire</span>
        </footer>



        {/* ── FLOATING PHOTO (desktop only, travels hero → What I do) ── */}
        {/* Hidden on mobile via CSS; shown only while ScrollTrigger is active */}
        <div
          ref={floatingPhotoRef}
          className="hidden lg:block"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '340px',
            height: '440px',
            borderRadius: '16px',
            overflow: 'hidden',
            pointerEvents: 'auto',
            zIndex: 50,
            willChange: 'transform',
            opacity: 1,
          }}
        >
          <PixelTransition
            firstContent={
              <Image
                src="/photos/tiltedcard.jpg"
                alt="Kushal Ghimire"
                fill
                sizes="(max-width: 1023px) 290px, 420px"
                className="object-cover"
                priority
              />
            }
            secondContent={
              <Image
                src="/photos/titlecard2.JPG"
                alt="Kushal Ghimire hover"
                fill
                sizes="(max-width: 1023px) 290px, 420px"
                className="object-cover"
                priority
              />
            }
            gridSize={12}
            pixelColor="#ffffff"
            animationStepDuration={0.4}
            once={false}
            style={{ width: "100%", height: "100%", borderRadius: "16px" }}
          />
        </div>


      </main>

      {/* ── FIXED BOTTOM NAV ────────────────────────────── */}
      <BottomNav />
    </>
  );
}