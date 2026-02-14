'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Box, RefreshCw, Truck } from 'lucide-react';
import { Container, GradientButton } from '../UI';
import { ColaModel } from './ColaModel';

export function HeroBackground() {
    return (
        <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.02]" />
        </div>
    );
}

export function HeroStats() {
    const stats = [
        { label: 'Bottles Saved', value: '2.5M+' },
        { label: 'CO2 Reduced', value: '850T' },
        { label: 'Partners', value: '120+' },
    ];

    return (
        <div className="flex gap-8 mt-12 pt-8 border-t border-gray-200/50 dark:border-gray-800/50">
            {stats.map((stat, i) => (
                <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                >
                    <div className="text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</div>
                </motion.div>
            ))}
        </div>
    );
}

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center pt-20">
            <HeroBackground />

            <Container className="grid lg:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-sm font-medium mb-6">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                        </span>
                        Live Lifecycle Tracking
                    </div>

                    <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
                        Desh Ka Apna <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                            Smart Circular Economy
                        </span>
                    </h1>

                    <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-lg">
                        PackSight transforms every beverage bottle into a traceable asset, supporting the <strong>Swachh Bharat Mission</strong> by ensuring efficient recovery from Kashmir to Kanyakumari.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <GradientButton className="flex items-center gap-2">
                            Start Tracking <ArrowRight className="w-4 h-4" />
                        </GradientButton>
                        <GradientButton variant="outline">
                            View Demo
                        </GradientButton>
                    </div>

                    <HeroStats />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="relative h-[600px] hidden lg:block"
                >
                    <div className="absolute inset-0 perspective-1000">
                        {/* 3D Floating Elements Representation */}
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                            className="absolute top-10 right-10 w-64 h-64 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl p-6"
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 rounded-full bg-blue-100 text-blue-600">
                                    <RefreshCw className="w-6 h-6" />
                                </div>
                                <div>
                                    <div className="font-bold">Recovery Rate</div>
                                    <div className="text-2xl font-bold text-blue-600">94.2%</div>
                                </div>
                            </div>
                            <div className="h-32 bg-gray-50/50 rounded-lg w-full" />
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 30, 0] }}
                            transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 1 }}
                            className="absolute bottom-20 left-10 w-72 h-48 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl border border-white/20 shadow-xl p-6 z-20"
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 rounded-full bg-cyan-100 text-cyan-600">
                                    <Truck className="w-6 h-6" />
                                </div>
                                <div>
                                    <div className="font-bold">Active Logistics</div>
                                    <div className="text-sm text-gray-500">12 Trucks in Transit</div>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="h-2 bg-gray-100 rounded-full w-full overflow-hidden">
                                    <div className="h-full bg-cyan-500 w-3/4 rounded-full" />
                                </div>
                                <div className="flex justify-between text-xs text-gray-500">
                                    <span>Route A</span>
                                    <span>45 mins</span>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            animate={{ z: [0, 50, 0], rotateX: [0, 5, 0] }}
                            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-tr from-blue-600 to-cyan-600 rounded-full opacity-20 blur-3xl"
                        />

                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[600px] z-10">
                            <ColaModel />
                        </div>
                    </div>
                </motion.div>
            </Container>
        </section>
    );
}
