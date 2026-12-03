'use client';

import React from 'react';
import Link from 'next/link';

/* ── Contact info ──────────────────────────────────────── */
const contactInfo = {
  email: 'kushal.upr@gmail.com',
};

export default function Contact() {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = formData.get('name')?.toString() || '';
    const email = formData.get('email')?.toString() || '';
    const message = formData.get('message')?.toString() || '';

    const subject = 'Portfolio Contact';
    const emailBody = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    const encodedSubject = encodeURIComponent(subject);
    const encodedBody = encodeURIComponent(emailBody);

    const mailtoLink = `mailto:${contactInfo.email}?subject=${encodedSubject}&body=${encodedBody}`;
    window.location.href = mailtoLink;
  };

  return (
    <main className="min-h-screen bg-[#EEEBE4] flex items-center justify-center p-6 md:p-12">
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden shadow-xl min-h-[480px]">

        {/* LEFT */}
        <div className="bg-[#EEEBE4] flex flex-col justify-between p-10 md:p-14">
          <div>
            <h1 className="font-mondwest text-5xl md:text-6xl font-normal text-[#051A24] leading-tight mb-4">
              Let&apos;s talk.
            </h1>
            <p className="text-[#051A24]/60 text-sm leading-relaxed max-w-xs">
              Have a project in mind or a question? Fill in the form to open an email draft addressed to me.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 mt-10">
            <Link
              href="https://github.com/Ghimire-Kushal"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="rounded-full bg-[#051A24] px-4 py-2 text-white text-sm transition-transform duration-200 hover:scale-105"
            >
              GitHub
            </Link>

            <Link
              href="https://www.linkedin.com/in/kushal-ghimire-9448093b1/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="rounded-full bg-[#051A24] px-4 py-2 text-white text-sm transition-transform duration-200 hover:scale-105"
            >
              LinkedIn
            </Link>
          </div>
        </div>

        {/* RIGHT */}
        <div className="bg-[#0d0d0d] flex flex-col justify-center p-10 md:p-14 rounded-b-2xl md:rounded-b-none md:rounded-r-2xl">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label htmlFor="name" className="block text-white/70 text-xs font-medium mb-1">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                autoComplete="name"
                placeholder="Enter your name"
                required
                className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-white/30 transition"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-white/70 text-xs font-medium mb-1">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                placeholder="Enter your email"
                required
                className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-white/30 transition"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-white/70 text-xs font-medium mb-1">Message</label>
              <textarea
                name="message"
                id="message"
                placeholder="Tell us about your project"
                rows={4}
                required
                className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-white/30 transition resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-white text-[#0d0d0d] font-medium rounded-lg py-3 text-sm hover:bg-white/90 transition mt-2"
            >
              Open email draft
            </button>
          </form>
        </div>

      </div>
    </main>
  );
}
