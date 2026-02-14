'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { Container, SectionTitle, GlassCard } from '../UI';

function Counter({ from, to, duration = 2 }: { from: number; to: number; duration?: number }) {
    const nodeRef = useRef<HTMLSpanElement>(null);
    const inView = useInView(nodeRef, { once: true });

    useEffect(() => {
        if (!inView) return;

        const node = nodeRef.current;
        if (!node) return;

        const controls = {
            value: from,
            stop: false
        };

        const startTime = performance.now();

        const animate = (time: number) => {
            if (controls.stop) return;
            const elapsed = (time - startTime) / 1000;
            const progress = Math.min(elapsed / duration, 1);

            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            controls.value = from + (to - from) * easeOutQuart;

            node.textContent = Math.floor(controls.value).toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                controls.stop = true;
            }
        };

        requestAnimationFrame(animate);

        return () => { controls.stop = true; };
    }, [from, to, duration, inView]);

    return <span ref={nodeRef}>{from}</span>;
}

const stats = [
    { label: 'Bottles Recovered', value: 2500000, suffix: '+', color: 'text-blue-500' },
    { label: 'Kg CO2 Prevented', value: 850000, suffix: '', color: 'text-cyan-500' },
    { label: 'Active Collection Centers', value: 350, suffix: '+', color: 'text-teal-500' },
    { label: 'Indian Cities', value: 28, suffix: '', color: 'text-emerald-500' },
];

export function StatsSection() {
    return (
        <section className="py-24 bg-gradient-to-br from-blue-900 via-slate-900 to-black text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />

            <Container>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1, type: "spring" }}
                            viewport={{ once: true }}
                            className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors"
                        >
                            <div className={`text-4xl md:text-5xl font-bold mb-2 ${stat.color}`}>
                                <Counter from={0} to={stat.value} />
                                {stat.suffix}
                            </div>
                            <div className="text-gray-400 font-medium">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
