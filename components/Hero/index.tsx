'use client';

import React from 'react';
import HeroScene from './HeroScene';
import HeroUI from './HeroUI';

const Hero: React.FC = () => {
    return (
        <section className="relative w-full h-screen overflow-hidden">
            <HeroScene />
            <HeroUI />
        </section>
    );
};

export default Hero;
