import React from 'react';
import { Container } from './Container';
import { ShutterRLogo } from '../ui/ShutterRLogo';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] bg-[#050508] py-12 text-slate-400">
      <Container size="lg">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Identity */}
          <div className="flex items-center gap-3">
            <ShutterRLogo className="w-6 h-6 text-purple-400" size={24} />
            <div>
              <span className="font-heading font-extrabold text-slate-200 tracking-wider text-sm block sm:inline">
                ROHIT RAI
              </span>
              <span className="hidden sm:inline text-slate-600 mx-2">|</span>
              <span className="text-xs text-slate-500 font-mono">
                Video Editor / Storyteller
              </span>
            </div>
          </div>

          {/* Direct Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-8 text-xs font-mono text-slate-400">
            <a
              href="mailto:rohitrai9968@gmail.com"
              className="hover:text-purple-300 transition-colors"
            >
              rohitrai9968@gmail.com
            </a>
            <a
              href="https://www.instagram.com/rohit._1028/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-300 transition-colors"
            >
              @rohit._1028
            </a>
            <a
              href="tel:+917838718477"
              className="hover:text-purple-300 transition-colors"
            >
              +91 78387 18477
            </a>
          </div>

          {/* Copyright */}
          <div className="text-xs text-slate-600 font-sans text-center md:text-right">
            &copy; {currentYear} Rohit Rai. All rights reserved.
          </div>
        </div>
      </Container>
    </footer>
  );
};
