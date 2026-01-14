'use client';

import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import { SKILLS_DATA } from '../constants';
import { Cpu } from 'lucide-react';

const Skills: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Disconnect after first intersection to avoid re-runs
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Memoized delay calculation
  const getDelay = useCallback((groupIdx: number, itemIdx: number) => {
    return groupIdx * 150 + itemIdx * 60 + 300;
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="relative w-full py-20 px-6 md:px-10 z-10 border-t border-white/5 bg-black/20">

      <style>{`
        @keyframes bounceIn {
          0% { opacity: 0; transform: translateY(20px); }
          60% { opacity: 1; transform: translateY(-5px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-bounceIn {
          animation: bounceIn 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }
      `}</style>

      <div className="flex flex-col md:flex-row gap-12 md:gap-20">

        {/* Left Column: Header */}
        <div className="md:w-1/3 flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono text-orange-500">[ 003 ]</span>
            <h2 className="text-4xl md:text-6xl font-serif-display text-white/90 mt-4 leading-none">
              TECHNICAL <br />
              <span className="text-outline italic">ARSENAL</span>
            </h2>
          </div>

          <div className={`hidden md:block mt-12 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="w-16 h-16 rounded-lg border border-white/10 flex items-center justify-center bg-white/5 animate-pulse">
              <Cpu size={24} className="text-orange-500 opacity-80" />
            </div>
            <p className="mt-4 text-xs font-mono text-white/30 uppercase tracking-widest max-w-[150px]">
              System Modules <br /> initialized
            </p>
          </div>
        </div>

        {/* Right Column: Grid */}
        <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {SKILLS_DATA.map((group, groupIdx) => (
            <div
              key={group.category}
              className={`group border border-white/10 bg-white/[0.02] p-6 rounded-xl hover:bg-white/[0.04] hover:border-orange-500/30 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${groupIdx * 100}ms` }}
            >
              <h3 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-6 group-hover:text-orange-500 transition-colors">
                {group.category}
              </h3>

              <div className="flex flex-wrap gap-2">
                {group.items.map((skill, itemIdx) => (
                  <span
                    key={skill}
                    className={`text-sm font-light text-white/80 border border-white/10 px-3 py-1.5 rounded bg-black/20 hover:bg-white/10 hover:border-white/30 transition-all cursor-crosshair ${isVisible ? 'animate-bounceIn' : 'opacity-0'}`}
                    style={{ animationDelay: `${getDelay(groupIdx, itemIdx)}ms` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default React.memo(Skills);