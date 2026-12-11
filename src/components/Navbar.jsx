import React, { useState, useEffect } from 'react';
import { Menu, X, Download, Terminal } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#06080F]/90 backdrop-blur-md border-b border-slate-800/80 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 flex items-center justify-between" aria-label="Primary Navigation">
        <a
          href="#home"
          className="flex items-center gap-2.5 text-slate-100 font-semibold tracking-tight group"
        >
          <span className="p-1.5 rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-400 group-hover:border-purple-400 transition-colors">
            <Terminal className="w-4 h-4" />
          </span>
          <span className="font-mono text-sm sm:text-base">
            ayantika<span className="text-purple-400">.dev</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-slate-400 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href={personalInfo.resumePath}
            download="Ayantika_Jana_Resume.pdf"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-purple-600 hover:bg-purple-500 text-white transition-all shadow-lg shadow-purple-600/20"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/60"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {isOpen && (
        <div className="md:hidden bg-[#0D111C] border-b border-slate-800 px-6 py-5 space-y-4">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-sm text-slate-300 hover:text-purple-400 py-1"
              >
                {link.name}
              </a>
            ))}
          </div>
          <a
            href={personalInfo.resumePath}
            download="Ayantika_Jana_Resume.pdf"
            onClick={() => setIsOpen(false)}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-purple-600 hover:bg-purple-500 text-white"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </a>
        </div>
      )}
    </header>
  );
}
