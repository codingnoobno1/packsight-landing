'use client';

import { motion } from 'framer-motion';
import { Smartphone, Zap, Search, RefreshCw, BarChart, ShieldCheck } from 'lucide-react';
import { Container, SectionTitle, GlassCard } from '../UI';

const features = [
    {
        icon: Smartphone,
        title: 'Factory Intelligence',
        description: 'Real-time batch tracking and material classification at the source.',
        color: 'from-blue-500 to-cyan-500'
    },
    {
        icon: Zap,
        title: 'Smart Logistics',
        description: 'AI-driven route optimization for minimal waste and maximum speed.',
        color: 'from-cyan-500 to-teal-500'
    },
    {
        icon: Search,
        title: 'Lifecycle Clarity',
        description: 'End-to-end visibility from production to consumer and back.',
        color: 'from-teal-500 to-emerald-500'
    },
    {
        icon: RefreshCw,
        title: 'Closed Loop',
        description: 'Ensuring every bottle returns to the system effectively.',
        color: 'from-emerald-500 to-green-500'
    },
    {
        icon: BarChart,
        title: 'Impact Analytics',
        description: 'Measurable environmental data for ESG reporting.',
        color: 'from-green-500 to-lime-500'
    },
    {
        icon: ShieldCheck,
        title: 'Brand Integrity',
        description: 'Anti-counterfeit verification through digital twin technology.',
        color: 'from-lime-500 to-yellow-500'
    }
];

export function FeatureCard({ feature, index }: { feature: any; index: number }) {
    const Icon = feature.icon;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
        >
            <GlassCard className="h-full group hover:bg-white/20 dark:hover:bg-white/5 border-white/40 dark:border-white/10">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white group-hover:text-cyan-600 transition-colors">
                    {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {feature.description}
                </p>
            </GlassCard>
        </motion.div>
    );
}

export function Features() {
    return (
        <section id="features" className="py-24 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-1/2 left-0 w-full h-[500px] bg-gradient-to-r from-blue-500/5 to-cyan-500/5 -skew-y-6 transform -z-10" />

            <Container>
                <SectionTitle subtitle="What We Do">
                    Complete Lifecycle Intelligence
                </SectionTitle>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <FeatureCard key={index} feature={feature} index={index} />
                    ))}
                </div>
            </Container>
        </section>
    );
}
