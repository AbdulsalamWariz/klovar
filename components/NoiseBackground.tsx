'use client';

import React, { useEffect, useState, useRef, useCallback } from 'react';

const NoiseBackground: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const tickingRef = useRef(false);

  // Throttled scroll handler using requestAnimationFrame
  useEffect(() => {
    const handleScroll = () => {
      if (!tickingRef.current) {
        requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          tickingRef.current = false;
        });
        tickingRef.current = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Noise texture - CSS transform for GPU acceleration */}
      <div
        className="absolute inset-0 opacity-[0.04] gpu-accelerated"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%221%22/%3E%3C/svg%3E")`,
          transform: `translate3d(0, -${scrollY * 0.05}px, 0)`
        }}
      />

      {/* Gradient orbs - reduced blur for GPU performance (120px → 80px) */}
      <div
        className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-900/15 blur-[80px] rounded-full mix-blend-screen animate-float-slow gpu-accelerated"
        style={{ transform: `translate3d(0, ${scrollY * 0.1}px, 0)` }}
      />
      <div
        className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-orange-900/15 blur-[80px] rounded-full mix-blend-screen animate-float-delayed gpu-accelerated"
        style={{ transform: `translate3d(0, -${scrollY * 0.15}px, 0)` }}
      />

      {/* Central glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%] bg-white/[0.02] blur-[80px] rounded-full pointer-events-none" />

      <style>{`
        @keyframes float {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(30px, -30px, 0) scale(1.05); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(-30px, 30px, 0) scale(1.05); }
        }
        .animate-float-slow {
          animation: float 20s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 25s ease-in-out infinite reverse;
        }
      `}</style>
    </div>
  );
};

export default React.memo(NoiseBackground);