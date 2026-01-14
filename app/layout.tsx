import type { Metadata } from 'next';
import React from 'react';
import './globals.css';
import NoiseBackground from '../components/NoiseBackground';

export const metadata: Metadata = {
    title: 'alex.dev',
    description: 'Web3 Developer Portfolio',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body suppressHydrationWarning>
                <div className="relative min-h-screen text-white">
                    <NoiseBackground />
                    {children}
                </div>
            </body>
        </html>
    );
}
