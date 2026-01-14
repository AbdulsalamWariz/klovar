'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, MeshTransmissionMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function Core() {
    const meshRef = useRef<THREE.Mesh>(null);
    const materialRef = useRef<any>(null);

    useFrame((state) => {
        if (!meshRef.current) return;
        const { pointer, clock } = state;
        const t = clock.getElapsedTime();

        // Smooth rotation following mouse
        meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, pointer.y * 0.2 + Math.sin(t * 0.2) * 0.1, 0.1);
        meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, pointer.x * 0.2 + t * 0.1, 0.1);

        // "Pulse" effect on distortion
        if (materialRef.current) {
            materialRef.current.distortion = 0.4 + Math.sin(t * 1.5) * 0.1;
            materialRef.current.color = new THREE.Color("#ffffff").lerp(new THREE.Color("#f97316"), (Math.sin(t) + 1) * 0.05);
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <mesh ref={meshRef} scale={1.2}>
                <torusKnotGeometry args={[0.8, 0.3, 128, 16]} />
                <MeshTransmissionMaterial
                    ref={materialRef}
                    backside
                    samples={6}
                    resolution={256}
                    thickness={0.5}
                    roughness={0.2}
                    ior={1.5}
                    chromaticAberration={0.4}
                    anisotropy={0.3}
                    distortion={0.4}
                    distortionScale={0.5}
                    temporalDistortion={0.2}
                    color="#ffffff"
                />
            </mesh>
        </Float>
    );
}

function Lights() {
    return (
        <>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={2} color="#f97316" />
            <directionalLight position={[-10, -10, -5]} intensity={1} color="#3b82f6" />
        </>
    );
}

const HeroScene: React.FC = () => {
    return (
        <div className="absolute inset-0 z-0 w-full h-full">
            <Canvas
                dpr={[1, 1.5]}
                camera={{ position: [0, 0, 5], fov: 45 }}
                gl={{ antialias: true, alpha: true }}
            >
                <Lights />
                <Core />
                <Sparkles
                    count={50}
                    scale={10}
                    size={2}
                    speed={0.4}
                    opacity={0.4}
                    color="#f97316"
                />
                <Environment preset="city" />
            </Canvas>
        </div>
    );
};

export default HeroScene;
