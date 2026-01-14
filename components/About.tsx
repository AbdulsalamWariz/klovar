import React from 'react';

const About: React.FC = () => {
  const statement = "I build resilient systems that bridge the gap between complex algorithms and human experience.";
  const words = statement.split(' ');

  return (
    <section id="about" className="relative w-full py-20 px-6 md:px-10 z-10 border-t border-white/5">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-20">

        {/* Left Label */}
        <div className="md:col-span-3 flex flex-col justify-between h-full">
          <div>
            <span className="text-xs font-mono text-orange-500">[ 002 ]</span>
            <h3 className="text-sm font-medium tracking-widest uppercase text-white/70 mt-4">Profile</h3>
          </div>

          <div className="hidden md:block">
            {/* Profile Image */}
            <div className="w-full aspect-square border border-white/10 rounded-full flex items-center justify-center relative overflow-hidden group cursor-crosshair">

              <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/profile/400/400?grayscale')] bg-cover opacity-30 group-hover:opacity-10 transition-opacity duration-300"></div>
              <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/profile/400/400')] bg-cover opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>

              <div className="absolute top-0 left-0 w-full h-[5px] bg-orange-500/80 shadow-[0_0_15px_#f97316] translate-y-[-100%] group-hover:animate-scan"></div>

              <div className="absolute inset-0 border border-white/5 rounded-full scale-90 group-hover:scale-95 transition-transform duration-700"></div>
              <div className="absolute inset-0 border border-dashed border-white/10 rounded-full scale-[0.85] animate-[spin_20s_linear_infinite] opacity-0 group-hover:opacity-50"></div>
            </div>

            <style>{`
              @keyframes scan {
                0% { transform: translateY(-100%); }
                100% { transform: translateY(500%); }
              }
              .group:hover .animate-scan {
                animation: scan 2s linear infinite;
              }
            `}</style>
          </div>
        </div>

        {/* Right Content */}
        <div className="md:col-span-9 flex flex-col gap-10">

          {/* Main Statement */}
          <div className="relative">
            <h2 className="text-4xl md:text-6xl leading-[1.1] font-serif-display text-white/90">
              {words.map((word, i) => (
                <span
                  key={i}
                  className="animate-wave inline-block mr-[0.3em]"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {word === 'resilient' || word === 'systems' ? (
                    <span className="text-outline italic">{word}</span>
                  ) : word === 'experience.' ? (
                    <span className="text-orange-500">{word}</span>
                  ) : (
                    word
                  )}
                </span>
              ))}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-white/50 text-sm leading-relaxed font-light">
            <div className="flex flex-col gap-4">
              <p>
                Specializing in Solidity and Rust, I construct decentralized protocols that prioritize security without sacrificing user experience. My work lives at the intersection of cryptography, finance, and interface design.
              </p>
              <p>
                Currently exploring Zero-Knowledge proofs and Layer 2 scaling solutions to build the next generation of privacy-preserving applications.
              </p>
            </div>

            <div className="font-mono text-xs flex flex-col gap-6 pt-2">
              <div className="flex flex-col gap-2">
                <span className="uppercase tracking-widest text-white/30">Core Competencies</span>
                <ul className="grid grid-cols-2 gap-y-2">
                  <li className="flex items-center gap-2"><span className="w-1 h-1 bg-orange-500"></span> Smart Contracts</li>
                  <li className="flex items-center gap-2"><span className="w-1 h-1 bg-orange-500"></span> Frontend Architecture</li>
                  <li className="flex items-center gap-2"><span className="w-1 h-1 bg-orange-500"></span> Protocol Design</li>
                  <li className="flex items-center gap-2"><span className="w-1 h-1 bg-orange-500"></span> ZK-Rollups</li>
                </ul>
              </div>

              <div className="flex flex-col gap-2">
                <span className="uppercase tracking-widest text-white/30">Current Status</span>
                <div className="flex items-center gap-2 text-white/80">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  Available for new commissions
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default React.memo(About);