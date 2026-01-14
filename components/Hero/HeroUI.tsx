'use client';

import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Kinetic Text Component
const KineticText = ({ text, className = '' }: { text: string; className?: string }) => {
    return (
        <div className={`flex overflow-hidden ${className}`}>
            {text.split('').map((char, i) => (
                <motion.span
                    key={i}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                        duration: 0.5,
                        delay: i * 0.05,
                        ease: [0.33, 1, 0.68, 1],
                    }}
                    whileHover={{
                        y: -5,
                        scale: 1.1,
                        color: '#f97316', // Orange-500
                        transition: { duration: 0.2 },
                    }}
                    className="inline-block"
                >
                    {char === ' ' ? '\u00A0' : char}
                </motion.span>
            ))}
        </div>
    );
};

// Brutalist Button Component
const BrutalistButton = ({ children, onClick, href }: { children: React.ReactNode; onClick?: () => void; href?: string; }) => {
    const Component = href ? 'a' : 'button';
    return (
        // @ts-ignore
        <Component
            href={href}
            onClick={onClick}
            className="group relative px-6 py-3 font-mono text-xs tracking-widest uppercase text-white bg-transparent border border-white/20 hover:border-orange-500 transition-colors overflow-hidden clip-corner"
        >
            <div className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
            <span className="relative z-10 group-hover:text-orange-500 transition-colors duration-300">{children}</span>
            {/* Corner Accent */}
            <span className="absolute top-0 right-0 w-2 h-2 border-t border-r border-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
        </Component>
    );
};

const HeroUI: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
            },
        });

        tl.to(contentRef.current, {
            y: 100,
            opacity: 0,
            scale: 0.95,
            filter: 'blur(10px)'
        });
    }, { scope: containerRef });

    const scrollToWork = () => {
        document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div ref={containerRef} className="relative z-10 w-full h-full flex flex-col items-center justify-center p-6 pointer-events-none">

            {/* Floating Widgets */}
            <div className="absolute top-24 left-6 md:left-10 flex flex-col gap-1 pointer-events-auto opacity-60 hover:opacity-100 transition-opacity">
                <span className="font-mono text-[10px] text-orange-500">GAS: 14 GWEI</span>
                <span className="font-mono text-[10px] text-white/50">BLOCK: #19245892</span>
            </div>

            <div className="scanline"></div>

            <div ref={contentRef} className="flex flex-col items-center gap-8 text-center pointer-events-auto">
                {/* Tag */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="flex items-center gap-2"
                >
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]"></div>
                    <span className="font-mono text-xs md:text-sm text-white/70 tracking-widest uppercase">
                        Wariz Abdulsalam
                    </span>
                </motion.div>

                {/* Main Title - Kinetic */}
                <div className="flex flex-col items-center leading-none">
                    <div className="font-serif-display text-6xl md:text-8xl lg:text-9xl font-bold text-white tracking-tight mix-blend-difference">
                        <KineticText text="WEB3" />
                    </div>
                    <div className="font-serif-display text-6xl md:text-8xl lg:text-9xl font-bold text-white tracking-tight mix-blend-difference">
                        <KineticText text="DEVELOPER" />
                    </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-6 mt-4">
                    <BrutalistButton onClick={scrollToWork}>
                        [ View Work ]
                    </BrutalistButton>
                    <BrutalistButton href="#contact">
                        [ Initialize Contact ]
                    </BrutalistButton>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 flex flex-col items-center gap-2 pointer-events-auto cursor-pointer"
                onClick={scrollToWork}
            >
                <div className="h-12 w-[1px] bg-gradient-to-b from-transparent via-orange-500 to-transparent animate-pulse"></div>
            </motion.div>

            <style jsx>{`
                .clip-corner {
                    clip-path: polygon(
                        0 0,
                        100% 0,
                        100% calc(100% - 10px),
                        calc(100% - 10px) 100%,
                        0 100%
                    );
                }
                .scanline {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(to bottom, transparent 50%, rgba(0, 0, 0, 0.3) 50%);
                    background-size: 100% 4px;
                    pointer-events: none;
                    z-index: 50;
                    opacity: 0.1;
                }
            `}</style>
        </div>
    );
};

export default HeroUI;
