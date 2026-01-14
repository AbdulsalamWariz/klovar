'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const tickingRef = useRef(false);

  // Throttled scroll handler
  useEffect(() => {
    const handleScroll = () => {
      if (!tickingRef.current) {
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 50);
          tickingRef.current = false;
        });
        tickingRef.current = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = useCallback((e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleMenu = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled || isOpen ? 'py-4 px-6 md:px-10 bg-black/80 backdrop-blur-md border-b border-white/5' : 'py-6 px-6 md:px-10 bg-transparent'
          }`}
      >
        <div className="flex justify-between items-center w-full text-xs md:text-sm font-medium tracking-widest uppercase text-white/70">
          {/* Left */}
          <div
            className="flex items-center gap-2 group cursor-pointer relative z-50"
            onClick={scrollToTop}
          >
            <div className={`w-2 h-2 rounded-full animate-pulse transition-colors ${isOpen ? 'bg-white' : 'bg-orange-500'}`}></div>
            <span className="group-hover:text-white transition-colors">Wariz.Dev</span>
          </div>

          {/* Center (Desktop) */}
          <div className={`absolute left-1/2 -translate-x-1/2 hidden md:block transition-opacity duration-300 ${isOpen ? 'opacity-0' : 'opacity-100'}`}>
            <span className="opacity-50 hover:opacity-100 transition-opacity cursor-default">Web3 Developer</span>
          </div>

          {/* Right (Desktop) */}
          <div className="hidden md:flex items-center gap-6 md:gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className="hover:text-orange-500 transition-all duration-300 flex items-center gap-1 cursor-pointer hover:drop-shadow-[0_0_8px_rgba(249,115,22,0.5)]"
              >
                <span>[ {link.label} ]</span>
              </a>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden relative z-50 text-white p-2 hover:bg-white/10 rounded-full transition-colors"
            onClick={toggleMenu}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-[#030303] flex flex-col items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        style={{
          clipPath: isOpen ? 'circle(150% at 100% 0)' : 'circle(0% at 100% 0)'
        }}
      >
        {/* Background Decoration */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] bg-orange-500/20 blur-[80px] rounded-full"></div>
          <div className="absolute bottom-[20%] right-[10%] w-[300px] h-[300px] bg-blue-500/20 blur-[80px] rounded-full"></div>
        </div>

        <nav className="relative z-10 flex flex-col items-start gap-8">
          <span className="text-xs font-mono text-orange-500 mb-4">[ SYSTEM NAVIGATION ]</span>
          {NAV_LINKS.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="group flex items-center gap-4 text-5xl font-serif-display text-white/50 hover:text-white transition-all duration-300 translate-y-4 opacity-0 animate-slideUp"
              style={{ animationDelay: `${100 + index * 100}ms`, animationFillMode: 'forwards' }}
            >
              <span className="text-lg font-mono text-orange-500 opacity-0 group-hover:opacity-100 transition-opacity -ml-8 group-hover:ml-0 duration-300">
                0{index + 1}
              </span>
              <span className="group-hover:translate-x-2 transition-transform duration-300">
                [ {link.label} ]
              </span>
              <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity" size={32} />
            </a>
          ))}
        </nav>

        <div className="absolute bottom-10 left-0 w-full text-center">
          <p className="text-xs font-mono text-white/30 uppercase tracking-widest">
            System Active • v2.4.0
          </p>
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slideUp {
          animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>
    </>
  );
};

export default React.memo(Navbar);