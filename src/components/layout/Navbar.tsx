import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS } from '../../data/portfolioData';
import { Button } from '../ui/Button';
import { Container } from './Container';

export const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Close mobile menu on Esc key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#07070a]/90 backdrop-blur-md border-b border-white/[0.06] py-3.5 shadow-lg shadow-black/40'
          : 'bg-transparent py-5 sm:py-6'
      }`}
    >
      <Container size="lg">
        <div className="flex items-center justify-between">
          {/* LEFT: Wordmark */}
          <a
            href="#"
            className="group flex items-center gap-2 text-slate-100 font-extrabold text-lg sm:text-xl tracking-tight focus-visible:ring-2 focus-visible:ring-purple-500 rounded"
            aria-label="Rohit Rai Portfolio Home"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-purple-500 group-hover:scale-125 transition-transform duration-300 shadow-[0_0_8px_rgba(139,92,246,0.8)]" />
            <span className="font-heading">ROHIT RAI</span>
          </a>

          {/* CENTER: Navigation Links (Desktop) */}
          <nav
            className="hidden md:flex items-center gap-1 lg:gap-2 px-3 py-1.5 rounded-full bg-[#0d0d14]/70 border border-white/[0.06] backdrop-blur-sm"
            aria-label="Main Navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3.5 py-1.5 text-xs font-semibold tracking-wider text-slate-400 hover:text-white transition-colors duration-200 rounded-full hover:bg-white/[0.04] focus-visible:ring-2 focus-visible:ring-purple-500"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* RIGHT: CTA Button (Desktop) */}
          <div className="hidden md:flex items-center">
            <Button
              href="#contact"
              variant="primary"
              size="sm"
              icon={<ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
              className="group text-xs uppercase font-semibold"
            >
              Let's Work
            </Button>
          </div>

          {/* MOBILE MENU TOGGLE */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white bg-white/[0.04] border border-white/10 hover:border-purple-500/40 transition-colors focus-visible:ring-2 focus-visible:ring-purple-500 cursor-pointer"
            aria-label={isMobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </Container>

      {/* MOBILE DRAWER */}
      <div
        className={`md:hidden fixed inset-x-0 top-[60px] bottom-0 bg-[#07070a]/98 backdrop-blur-xl border-t border-white/[0.06] flex flex-col justify-between p-6 transition-all duration-300 ease-in-out ${
          isMobileMenuOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-4'
        }`}
        style={{ height: 'calc(100vh - 60px)' }}
        aria-hidden={!isMobileMenuOpen}
      >
        <nav className="flex flex-col gap-2 pt-4" aria-label="Mobile Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-4 py-3.5 text-base font-medium tracking-wide text-slate-300 hover:text-white hover:bg-white/[0.04] rounded-xl border border-transparent hover:border-white/[0.06] transition-all flex items-center justify-between"
            >
              <span>{link.label}</span>
              <span className="text-purple-400 text-xs tracking-widest uppercase opacity-60">→</span>
            </a>
          ))}
        </nav>

        <div className="pt-6 border-t border-white/[0.06] pb-8">
          <Button
            href="#contact"
            variant="primary"
            size="lg"
            className="w-full justify-center text-sm font-semibold uppercase tracking-wider"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Let's Work →
          </Button>
        </div>
      </div>
    </header>
  );
};
