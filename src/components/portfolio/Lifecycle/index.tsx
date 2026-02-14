'use client';

import { motion } from 'framer-motion';
import { Factory, Truck, ShoppingBag, User, Recycle, RefreshCw } from 'lucide-react';
import { Container, SectionTitle } from '../UI';

const stages = [
    {
        id: 1,
        title: 'Production',
        icon: Factory,
        description: 'Bottles stamped with unique digital IDs.',
        color: 'bg-blue-500'
    },
    {
        id: 2,
        title: 'Distribution',
        icon: Truck,
        description: 'Smart logistics track movement & conditions.',
        color: 'bg-cyan-500'
    },
    {
        id: 3,
        title: 'Retail',
        icon: ShoppingBag,
        description: 'Inventory optimized for freshness.',
        color: 'bg-teal-500'
    },
    {
        id: 4,
        title: 'Consumer',
        icon: User,
        description: 'Engagement & responsible disposal.',
        color: 'bg-emerald-500'
    },
    {
        id: 5,
        title: 'Recovery',
        icon: Recycle,
        description: 'Collection centers verify returns.',
        color: 'bg-green-500'
    },
    {
        id: 6,
        title: 'New Life',
        icon: RefreshCw,
        description: 'Material re-enters the production cycle.',
        color: 'bg-lime-500'
    }
];

export function Lifecycle() {
    return (
        <section id="lifecycle" className="py-24 bg-gray-50/50 dark:bg-gray-900/50">
            <Container>
                <SectionTitle subtitle="How It Works">
                    The Circular Journey
                </SectionTitle>

                <div className="relative mt-20">
                    {/* Connecting Line */}
                    <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 dark:bg-gray-800 -translate-y-1/2 hidden lg:block" />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
                        {stages.map((stage, index) => {
                            const Icon = stage.icon;
                            return (
                                <motion.div
                                    key={stage.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.15 }}
                                    viewport={{ once: true }}
                                    className="relative z-10 group"
                                >
                                    <div className={`w-16 h-16 rounded-2xl ${stage.color} flex items-center justify-center mx-auto mb-6 shadow-xl shadow-current/30 group-hover:scale-110 transition-transform duration-300`}>
                                        <Icon className="w-8 h-8 text-white" />
                                    </div>

                                    <div className="text-center">
                                        <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Step 0{stage.id}</div>
                                        <h3 className="text-lg font-bold mb-2">{stage.title}</h3>
                                        <p className="text-sm text-gray-500">{stage.description}</p>
                                    </div>

                                    {/* Mobile Connecting Line */}
                                    {index !== stages.length - 1 && (
                                        <div className="absolute bottom-[-2rem] left-1/2 w-0.5 h-8 bg-gray-200 dark:bg-gray-800 -translate-x-1/2 lg:hidden" />
                                    )}
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </Container>
        </section>
    );
}
