'use client';

import { motion } from 'framer-motion';
import { Container, SectionTitle, GlassCard } from '../UI';

const sdgs = [
    {
        id: 12,
        title: 'Responsible Consumption',
        color: '#BF8B2E',
        description: 'Substantially reduce waste generation through prevention, reduction, recycling and reuse.'
    },
    {
        id: 13,
        title: 'Climate Action',
        color: '#3F7E44',
        description: 'Integrate climate change measures into national policies, strategies and planning.'
    },
    {
        id: 11,
        title: 'Sustainable Cities',
        color: '#FD9D24',
        description: 'Make cities and human settlements inclusive, safe, resilient and sustainable.'
    }
];

export function Sustainability() {
    return (
        <section id="impact" className="py-24">
            <Container>
                <SectionTitle subtitle="Global Goals">
                    Sustainable Development
                </SectionTitle>

                <div className="grid md:grid-cols-3 gap-8">
                    {sdgs.map((sdg, index) => (
                        <motion.div
                            key={sdg.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="relative group h-full"
                        >
                            <div
                                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                                style={{ backgroundColor: sdg.color }}
                            />

                            <div className="relative p-8 h-full border border-gray-100 dark:border-gray-800 rounded-2xl hover:shadow-xl transition-shadow bg-white dark:bg-gray-900 overflow-hidden">
                                <div
                                    className="absolute -right-6 -top-6 text-[8rem] font-black opacity-5"
                                    style={{ color: sdg.color }}
                                >
                                    {sdg.id}
                                </div>

                                <div className="relative z-10">
                                    <div
                                        className="inline-block px-3 py-1 rounded text-white text-xs font-bold mb-4"
                                        style={{ backgroundColor: sdg.color }}
                                    >
                                        SDG {sdg.id}
                                    </div>

                                    <h3 className="text-2xl font-bold mb-4">{sdg.title}</h3>
                                    <p className="text-gray-500 leading-relaxed">
                                        {sdg.description}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-gray-900 to-gray-800 text-white relative overflow-hidden text-center">
                    <div className="relative z-10">
                        <h3 className="text-2xl font-bold mb-4">Partner for a Swachh Bharat</h3>
                        <p className="text-gray-300 max-w-2xl mx-auto mb-6">
                            Join India's clean revolution. Align with National Green Tribunal (NGT) mandates and EPR compliance today.
                        </p>
                        <button className="bg-white text-gray-900 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors">
                            Download ESG Report
                        </button>
                    </div>

                    {/* Decorative circles */}
                    <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
                </div>
            </Container>
        </section>
    );
}
