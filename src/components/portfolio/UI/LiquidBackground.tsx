'use client';

import { motion } from 'framer-motion';

export function LiquidBackground() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-20">
            {/* Dark Cola Waves */}
            <motion.div
                animate={{
                    y: [0, -20, 0],
                    rotate: [0, 2, -2, 0],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute bottom-0 left-0 w-[120%] h-[40%] bg-gradient-to-t from-[#360808] to-[#5c0e0e] opacity-80 rounded-[50%] blur-3xl transform -translate-x-10 translate-y-20"
            />

            {/* Bubbles */}
            {[...Array(10)].map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ y: '120vh', opacity: 0 }}
                    animate={{
                        y: '-20vh',
                        opacity: [0, 0.5, 0],
                        x: Math.random() * 100 - 50
                    }}
                    transition={{
                        duration: 10 + Math.random() * 10,
                        repeat: Infinity,
                        delay: Math.random() * 10,
                        ease: "linear"
                    }}
                    className="absolute left-[calc(10%+80%*var(--random-x))] w-4 h-4 bg-white/10 rounded-full blur-sm"
                    style={{ '--random-x': Math.random() } as any}
                />
            ))}
        </div>
    );
}
