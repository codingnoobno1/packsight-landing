'use client';

import { motion } from 'framer-motion';
import { Container, SectionTitle, GlassCard, GradientButton } from '../UI';
import { ArrowLeftRight, Coins, MapPinned, Truck } from 'lucide-react';

const recoverySteps = [
    {
        icon: MapPinned,
        title: 'Locate',
        description: 'Find nearest smart bins or authorized Kabadiwalas.'
    },
    {
        icon: ArrowLeftRight,
        title: 'Return',
        description: 'Deposit bottles via Reverse Vending Machines (RVM).'
    },
    {
        icon: Coins,
        title: 'Reward',
        description: 'Get instant cashback via UPI or Metro card top-ups.'
    },
    {
        icon: Truck,
        title: 'Recover',
        description: 'Optimized fleets collect sorted materials.'
    }
];

export function Recovery() {
    return (
        <section id="recovery" className="py-24 bg-blue-50/50 dark:bg-blue-900/10">
            <Container>
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <SectionTitle subtitle="Consumer Action" className="text-left mb-8">
                            Smart Recovery Network
                        </SectionTitle>
                        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                            PackSight connects consumers directly to the circular economy. Our network of smart collection points incentivizes recycling through instant rewards, ensuring high-quality material recovery.
                        </p>

                        <div className="space-y-6">
                            {recoverySteps.map((step, i) => {
                                const Icon = step.icon;
                                return (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        viewport={{ once: true }}
                                        className="flex gap-4 items-start"
                                    >
                                        <div className="p-3 bg-white dark:bg-gray-800 rounded-xl shadow-md text-cyan-500">
                                            <Icon className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900 dark:text-white mb-1">{step.title}</h4>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">{step.description}</p>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>

                        <div className="mt-10">
                            <GradientButton>Find a Location</GradientButton>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500 to-blue-500 rounded-[2rem] -rotate-6 opacity-20 blur-2xl" />
                        <img
                            src="/recovery-center.jpg"
                            alt="Smart Collection Center"
                            className="relative rounded-[2rem] shadow-2xl border-4 border-white dark:border-gray-800"
                        />

                        {/* Floating Card */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -bottom-8 -left-8 md:bottom-8 md:-left-12 max-w-xs"
                        >
                            <GlassCard>
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                                    <span className="font-bold text-sm">Live Transaction</span>
                                </div>
                                <div className="text-xs text-gray-500 mb-1">just now</div>
                                <div className="font-mono text-sm">
                                    User <span className="text-blue-500">@alex_eco</span> returned <br />
                                    <span className="font-bold text-gray-900 dark:text-white">12 PET Bottles</span>
                                </div>
                                <div className="mt-2 text-xs font-bold text-green-600">
                                    + 24 EcoCredits
                                </div>
                            </GlassCard>
                        </motion.div>
                    </motion.div>
                </div>
            </Container>
        </section>
    );
}
