'use client';

import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { Container, SectionTitle, GlassCard } from '../UI';

export function MapSection() {
    return (
        <section id="network" className="py-24 relative">
            <Container>
                <SectionTitle subtitle="Global Reach">
                    Connected Ecosystem
                </SectionTitle>

                <div className="relative w-full h-[600px] bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-gray-800">
                    <div className="absolute inset-0 bg-[url('/map-bg.png')] bg-cover bg-center opacity-30" />

                    {/* Simulated Map Nodes - Indian Cities */}
                    {[
                        { x: '25%', y: '30%', name: 'Delhi NCR' },
                        { x: '35%', y: '45%', name: 'Mumbai' },
                        { x: '45%', y: '65%', name: 'Bangalore' },
                        { x: '55%', y: '50%', name: 'Hyderabad' },
                        { x: '70%', y: '40%', name: 'Kolkata' },
                    ].map((node, i) => (
                        <motion.div
                            key={i}
                            className="absolute"
                            style={{ left: node.x, top: node.y }}
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            transition={{ delay: i * 0.2 }}
                            viewport={{ once: true }}
                        >
                            <div className="relative group cursor-pointer">
                                <span className="absolute -inset-4 rounded-full bg-cyan-500/20 animate-ping" />
                                <div className="relative z-10 p-2 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full shadow-lg shadow-cyan-500/50">
                                    <MapPin className="w-4 h-4 text-white" />
                                </div>

                                <div className="absolute top-12 left-1/2 -translate-x-1/2 bg-white dark:bg-black px-3 py-1 rounded-full text-xs font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
                                    {node.name} Hub
                                </div>
                            </div>
                        </motion.div>
                    ))}

                    {/* Connection Lines (Simulated SVG overlays) */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-cyan-500/20 stroke-2">
                        <motion.path
                            d="M 20% 40% Q 32.5% 20% 45% 30%"
                            initial={{ pathLength: 0 }}
                            whileInView={{ pathLength: 1 }}
                            transition={{ duration: 2, ease: "easeInOut" }}
                        />
                        <motion.path
                            d="M 45% 30% Q 57.5% 20% 70% 50%"
                            initial={{ pathLength: 0 }}
                            whileInView={{ pathLength: 1 }}
                            transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
                        />
                        {/* Add more paths as needed */}
                    </svg>

                    <div className="absolute bottom-6 left-6 max-w-xs">
                        <GlassCard className="bg-black/40 border-white/10 text-white backdrop-blur-md">
                            <h4 className="font-bold mb-2">Network Status</h4>
                            <div className="flex items-center gap-2 text-sm text-cyan-400">
                                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                System Operational
                            </div>
                        </GlassCard>
                    </div>
                </div>
            </Container>
        </section>
    );
}
