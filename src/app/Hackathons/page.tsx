// src/app/Hackathons.tsx

"use client";
 
import React from "react";
import BlurText from "@/blocks/TextAnimations/BlurText/BlurText";
import CircularGallery from "@/blocks/Components/CircularGallery/CircularGallery";
import Threads from "@/blocks/Backgrounds/Threads/Threads";
import HackathonEntry from "./HackathonEntry";
import ScrollReveal from "@/components/ScrollReveal";

const GALLERY_ITEMS = [
  { image: '/hackathons/ideathon1.jpg', text: 'Kathford Ideathon' },
  { image: '/hackathons/aihack.jpg', text: 'AI Hack' },
  { image: '/hackathons/aihack1.jpg', text: 'AI Hack' },
  { image: '/hackathons/superteam.png', text: 'Superteam' },
  { image: '/hackathons/superteam2.jpg', text: 'Superteam' },
  { image: '/hackathons/superteam3.png', text: 'Superteam' },
];

const hackathonEntriesData = [
  {
    entryNumber: "01",
    title: "GuruPlug",
    award: "1st Prize — Kathford Ideathon 2083",
    description: "Team 4o2 won first prize in the Kathford International College track with GuruPlug, the Nepal Education Layer for AI. We saw that 80% of Nepali students use ChatGPT daily, but global AI models lack knowledge of local TU/IOE syllabi, often giving irrelevant answers. GuruPlug is a universal plugin that brings Nepal's education system—including syllabi, past papers, and local context—into tools like ChatGPT and Gemini. We didn't build another AI; we built the layer that makes every AI work for Nepali students.",
    imageSrc: '/hackathons/ideathon1.jpg',
    projectLink: "#",
    trophyType: "first",
    techStackIcons: [],
  },
  {
    entryNumber: "02",
    title: "TRUVA",
    award: "Featured Project",
    description: "Web3 Trust & Reputation Platform. Built a decentralized trust and reputation platform for on-chain agents and services. TRUVA records agent attestations, calculates reputation scores, enforces trust policies, and provides transaction simulation tools for developers. Frontend: Next.js; SDK: TypeScript; Smart Contracts: Rust (Solana).",
    imageSrc: '/solutions/truva.png',
    projectLink: "https://www.truva-x.tech/",
    trophyType: "special",
    techStackIcons: ['/techstack/react.svg','/techstack/nextjs.svg'],
  },
  {
    entryNumber: "03",
    title: "Jana Sunuwaai",
    award: "Featured Project",
    description: "AI-Powered Pothole Detection & Reporting System. Uses YOLOv8 and OpenCV to analyze user-submitted images to detect potholes, estimate dimensions, evaluate conditions, and predict repair urgency and costs. Helps streamline reporting between citizens and authorities.",
    imageSrc: '/solutions/janasunuwaii.png',
    projectLink: "#",
    trophyType: "special",
    techStackIcons: ['/techstack/python.svg','/techstack/openai.svg'],
  },
  {
    entryNumber: "04",
    title: "GovFund Nepal",
    award: "Featured Project",
    description: "Blockchain-Based Government Budget Transparency Platform. A Solana-powered dApp that records budget allocations, fund releases, milestone tracking, and document verification on-chain to improve public spending transparency. Stack: React, Node.js, MongoDB, IPFS, Solana.",
    imageSrc: '/solutions/Govfund.png',
    projectLink: "https://govfund-nepal.vercel.app/",
    trophyType: "special",
    techStackIcons: ['/techstack/react.svg','/techstack/javascript.svg'],
  },
  {
    entryNumber: "05",
    title: "Civic Complaint Box",
    award: "Featured Project",
    description: "Decentralized Citizen Feedback Platform. Enables citizens to submit, track, and verify civic complaints using IPFS for storage and Solana smart contracts for voting and status updates. Features wallet auth, community voting, and tamper-proof records.",
    imageSrc: '/solutions/civicomplain.png',
    projectLink: "https://civic-complaint-box.vercel.app/",
    trophyType: "special",
    techStackIcons: ['/techstack/nextjs.svg','/techstack/react.svg'],
  }
];

export default function Hackathons() {
  return (
    <>
      {/* Main content area for Hackathons */}
      <main className="flex-grow flex flex-col items-center h-full relative pt-20 bg-[#0d0e1a] text-white">
      { /* Make this hidden on mobile */ }
      {/* Added responsive hidden class */}
        <div className="hidden md:block" style={{ width: '100%', height: '600px', position: 'absolute', top: '0', zIndex: -1, opacity: 0.5 }}>
          <Threads
            amplitude={2.5}
            distance={0}
            enableMouseInteraction={false}
          />
        </div>

        {/* Hackathon Entries Section */}
        <div className="mx-auto flex w-full max-w-6xl items-center justify-center p-4">
          <BlurText
            text="Awards & Selected Projects"
            delay={50}
            animateBy="words"
            direction="top"
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-center"
          />
        </div>

        {/* Circular Gallery photo strip */}
        <div className="w-full py-4" style={{ height: '600px', position: 'relative' }}>
          <CircularGallery
            items={GALLERY_ITEMS}
            bend={3}
            textColor="#ffffff"
            borderRadius={0.05}
          />
        </div>

        {/* Adjusted padding for responsiveness */}
        <div className="flex flex-col w-full max-w-5xl mx-auto p-4 md:p-4 my-10 md:my-20"> {/* Changed p-15 to p-4 */}
          <ScrollReveal className="mx-auto mb-12 max-w-3xl px-4 text-center">
            <p className="text-base leading-relaxed text-gray-300 md:text-xl">
              I enjoy building with other developers and testing ideas in competitions. Hackathons are a
              chance to solve real problems, learn quickly, and turn ambitious ideas into working projects.
              Here are some of the events I&apos;ve taken part in.
            </p>
          </ScrollReveal>

          {/* Render Hackathon Entries */}
          {/* Adjusted margin top for responsiveness */}
          <div className="mt-10 md:mt-16">
            {hackathonEntriesData.map((entry, index) => (
              <HackathonEntry
                key={index}
                entryNumber={entry.entryNumber}
                title={entry.title}
                award={entry.award}
                description={entry.description}
                imageSrc={entry.imageSrc}
                projectLink={entry.projectLink} // Pass the project link
                trophyType={entry.trophyType} // Pass the trophy type
                techStackIcons={entry.techStackIcons} // Pass the tech stack icons array
              />
            ))}
          </div>
        </div>


      </main>

      {/* Footer Section */}
      <footer className="flex w-full items-center justify-center p-4 border-t border-white/[.15] bg-[#0d0e1a] text-white/50 text-sm font-light mt-0">
        <p>&copy; {new Date().getFullYear()} Kushal Ghimire. All rights reserved.</p>
      </footer>
    </>
  );
};
