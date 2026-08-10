import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar({ activeSection, onOpenContact }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Education', href: '#education' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-5 z-50 w-full max-w-6xl mx-auto px-4">
      <nav className="glass-panel rounded-full px-6 py-3.5 flex items-center justify-between shadow-2xl transition-all duration-300">
        <a
          href="#home"
          className="hover-target flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-white group"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-orange-500 shadow-[0_0_12px_#ff5500] group-hover:scale-125 transition-transform" />
          <span className="text-transform: uppercase bg-gradient-to-r from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent">
            Mohammad TOUSIF sunkat 
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8 text-sm font-semibold">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="hover-target relative text-neutral-400 hover:text-white transition-colors duration-200 py-1"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul> 

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden hover-target p-2 text-neutral-300 hover:text-white focus:outline-none"
          aria-label="Toggle Navigation"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden mt-3 glass-panel rounded-3xl p-6 flex flex-col gap-4 border border-white/10 animate-in fade-in slide-in-from-top-4 duration-200">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-semibold text-neutral-300 hover:text-white py-2 border-b border-white/5"
            >
              {link.name}
            </a>
          ))} 
        </div>
      )}
    </header>
  );
}
