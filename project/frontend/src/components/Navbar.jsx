import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar({ activeSection, onOpenContact }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' }, 
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Footer', href: '#footer' },
  ];

  return (
    <header className="fixed left-1/2 top-4 z-1000 w-[calc(100%-2rem)] max-w-7xl -translate-x-1/2 px-4 sm:top-5">
      <nav className="glass-panel flex items-center justify-between rounded-3xl border border-black/10 bg-white/90 px-4 py-3 shadow-2xl transition-all duration-300 backdrop-blur-xl md:px-6">
        <a href="#home" className="hover-target group flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-black">
          <span className="h-2.5 w-2.5 rounded-full bg-orange-500 shadow-[0_0_12px_#ff5500] transition-transform group-hover:scale-125" />
          <span className="bg-linear-to-r from-black via-neutral-700 to-neutral-500 bg-clip-text text-transparent">
            Apex Builders
          </span>
        </a>

        <div className="hidden items-center gap-3 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover-target rounded-full px-4 py-2 text-sm font-semibold text-neutral-700 transition-colors duration-200 hover:bg-black/5 hover:text-black"
            >
                {link.name}
            </a>
          ))}

          <button
            onClick={onOpenContact}
            className="hover-target inline-flex items-center gap-2 rounded-full bg-linear-to-r from-orange-500 to-rose-600 px-5 py-2.5 text-xs font-bold tracking-wide text-white uppercase shadow-[0_4px_20px_rgba(255,85,0,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_28px_rgba(255,85,0,0.32)] active:scale-95"
          >
            <span>Request a quote</span>
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-xs">
              →
            </span>
          </button>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="hover-target rounded-full border border-black/10 p-2 text-neutral-700 hover:bg-black/5 hover:text-black focus:outline-none lg:hidden"
          aria-label="Toggle Navigation"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="glass-panel mt-3 flex flex-col gap-4 rounded-3xl border border-black/10 bg-white/95 p-5 animate-in fade-in slide-in-from-top-4 duration-200 lg:hidden">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="border-b border-black/5 py-2 text-base font-semibold text-neutral-700 transition hover:text-black"
            >
              {link.name}
            </a>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenContact?.();
            }}
            className="mt-2 w-full rounded-full bg-linear-to-r from-orange-500 to-rose-600 py-3 text-center text-sm font-bold tracking-wide text-white shadow-lg"
          >
            Start a project →
          </button>
          <p className="pt-2 text-xs leading-6 text-neutral-500">
            Responsive design for commercial builds, planning, and delivery.
          </p>
        </div>
      )}
    </header>
  );
}
