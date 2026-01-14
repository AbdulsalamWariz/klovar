import React from 'react';
import { PROJECTS } from '../constants';
import { ArrowUpRight } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <section id="work" className="relative w-full py-32 px-6 md:px-10 z-10">

      {/* Section Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b border-white/10 pb-8">
        <div>
          <span className="text-xs font-mono text-orange-500 block mb-2">[ 001 ]</span>
          <h2 className="text-6xl md:text-8xl font-serif-display text-white/90">
            SELECTED <br /> <span className="text-outline italic">WORKS</span>
          </h2>
        </div>
        <div className="text-right mt-6 md:mt-0">
          <span className="text-xs font-mono text-orange-500 block mb-2">[ 2023 — 2024 ]</span>
          <p className="text-white/40 text-sm max-w-xs text-right">
            Explorations in decentralized finance, DAO governance models, and cryptographic primitives.
          </p>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
        {PROJECTS.map((project) => (
          <div
            key={project.id}
            className="group relative flex flex-col gap-4 p-4 -mx-4 rounded-2xl transition-all duration-500 hover:bg-white/[0.03] border border-transparent hover:border-orange-500/30 hover:shadow-[0_0_30px_rgba(249,115,22,0.1)]"
          >

            {/* Image Container */}
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/10 bg-white/5 rounded-lg shadow-2xl shadow-black/50 group-hover:shadow-orange-500/20 transition-all duration-500">
              <div className="absolute inset-0 bg-orange-500/0 group-hover:bg-orange-500/10 transition-colors duration-500 z-10"></div>
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-transform duration-700 ease-out grayscale group-hover:grayscale-0"
              />

              {/* Overlay ID */}
              <div className="absolute top-4 left-4 z-20 font-mono text-xs text-white/50 border border-white/10 px-2 py-1 bg-black/50 backdrop-blur-sm rounded">
                {project.id}
              </div>

              {/* Hover Link Icon */}
              <div className="absolute bottom-4 right-4 z-20 opacity-0 translate-y-4 scale-90 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 transition-all duration-500 ease-out delay-75">
                <div className="w-12 h-12 bg-white text-black flex items-center justify-center rounded-full hover:bg-orange-500 hover:text-white transition-colors shadow-lg">
                  <ArrowUpRight size={22} strokeWidth={2.5} />
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col gap-2 pt-2 px-1">
              <div className="flex justify-between items-baseline border-b border-white/10 pb-2 mb-2 group-hover:border-orange-500/50 transition-colors duration-500">
                <h3 className="text-2xl font-serif-display tracking-wide group-hover:text-white transition-colors">{project.title}</h3>
                <span className="text-xs font-mono text-white/40">{project.category}</span>
              </div>
              <p className="text-sm text-white/50 line-clamp-2 leading-relaxed group-hover:text-white/70 transition-colors">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mt-2">
                {project.tech.map((t) => (
                  <span key={t} className="text-[10px] uppercase tracking-wider text-white/30 border border-white/10 px-2 py-1 rounded-full group-hover:border-white/30 group-hover:text-white/50 transition-colors">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default React.memo(Projects);