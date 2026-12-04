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
];

const hackathonEntriesData = [
  {
    entryNumber: "01",
    title: "Codefest 2083",
    award: "Codefest 2083",
    description: "Build the project with my friends and explore the world of AI. We developed a smart plug that can be controlled via a mobile app and voice commands. The project was recognized for its innovative use of AI in home automation.",
    imageSrc: '/hackathons/ideathon1.jpg',
    projectLink: "#",
    trophyType: "special",
    techStackIcons: [],
  },
  {
    entryNumber: "02",
    title: "Swastha Nepal",
    award: "",
    description: "AI-Powered Health Monitoring Platform. Uses AI to analyze health data and provide insights for better health management. Stack: React, Next.js, Node.js, MongoDB.",
    imageSrc: '/solutions/swastha.jpeg',
    projectLink: "https://swastha-nepal.vercel.app/",
    trophyType: "special",
    techStackIcons: ['/techstack/react.svg','/techstack/nextjs.svg'],
  },
  {
    entryNumber: "03",
    title: "College LMS",
    award: "Featured Project",
    description: "Track the record of students, teachers, and courses, manage academic performance, and facilitate communication between stakeholders, including students, faculty, and administration, in a single platform. Stack: React, Node.js, MongoDB.",
    imageSrc: '/solutions/Apollo.jpeg',
    projectLink: "https://college-lms-eight.vercel.app/login",
    trophyType: "special",
    techStackIcons: ['/techstack/python.svg','/techstack/openai.svg'],
  },
  {
    entryNumber: "04",
    title: "Mobile APK Builder",
    award: "Featured Project",
    description: "Build Android APKs from web apps. This tool allows users to convert their web applications into Android APK files, enabling them to distribute their apps on the Google Play Store or install them directly on Android devices, for personal use, also track the personal data. stack : js, firebase, android studio.",
    imageSrc: '/solutions/APk.jpeg',
    projectLink: "#",
    trophyType: "special",
    techStackIcons: ['/techstack/javascript.svg'],
  },
  {
    entryNumber: "05",
    title: "Civic Complaint Box",
    award: "Featured Project",
    description: "Citizen Feedback Platform. Enables citizens to submit, track, and verify civic complaints. Features community voting and clear status updates.",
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
