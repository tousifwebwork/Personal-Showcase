import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(gridRef.current?.children || [], {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 85%',
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer id="footer" ref={footerRef} className="bg-white px-6 pb-10 pt-4 text-black md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl rounded-4xl border border-black/10 bg-white p-8 shadow-xl md:p-12">
        <div className="mb-10 flex flex-col gap-6 border-b border-black/10 pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-black uppercase tracking-[0.32em] text-orange-600">
              Apex Builders
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-black md:text-5xl">
              Built with precision, delivered with confidence.
            </h2>
            <p className="max-w-xl text-sm leading-7 text-neutral-600">
              Commercial construction, planning, and delivery with a polished client experience from first call to final handover.
            </p>
          </div>

          <a
            href="#home"
            className="inline-flex w-fit items-center rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-semibold text-black transition hover:border-orange-500 hover:text-orange-600"
          >
            Back to top
          </a>
        </div>

        <div ref={gridRef} className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-[0.24em] text-neutral-500">Company</h3>
            <p className="max-w-sm text-sm leading-7 text-neutral-700">
              Apex Builders delivers commercial construction, renovation, and project management with a disciplined, client-first process.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-[0.24em] text-neutral-500">Quick Links</h3>
            <div className="flex flex-col gap-3 text-sm font-medium text-neutral-700">
              <a className="transition hover:text-black" href="#home">Home</a>
              <a className="transition hover:text-black" href="#about">About</a>
              <a className="transition hover:text-black" href="#services">Services</a>
              <a className="transition hover:text-black" href="#experience">Experience</a>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-[0.24em] text-neutral-500">Services</h3>
            <div className="flex flex-col gap-3 text-sm font-medium text-neutral-700">
              <span>Commercial Builds</span>
              <span>Project Planning</span>
              <span>Safety & Compliance</span>
              <span>Renovation & Fit-Out</span>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-[0.24em] text-neutral-500">Contact</h3>
            <div className="space-y-3 text-sm leading-7 text-neutral-700">
              <p>info@apexbuilders.com</p>
              <p>+1 (555) 014-2026</p>
              <p>Mon - Fri, 8:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-black/10 pt-6 text-sm text-neutral-500 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Apex Builders. All rights reserved.</p>
          <p>Responsive construction portfolio with GSAP motion.</p>
        </div>
      </div>
    </footer>
  );
}
