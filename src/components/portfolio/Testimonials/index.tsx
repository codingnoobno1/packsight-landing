'use client';

import { Container, SectionTitle, GlassCard } from '../UI';
import { Quote } from 'lucide-react';

const testimonials = [
    {
        quote: "PackSight helped us meet our EPR targets 3 months ahead of schedule. The tracking from retailer to recycler is flawless.",
        author: "Rajesh Gupta",
        role: "Supply Chain Head, Hindustan BevCo",
        image: "https://randomuser.me/api/portraits/men/44.jpg"
    },
    {
        quote: "Connecting with informal waste collectors through this platform has revolutionized our city's waste management.",
        author: "Anita Desai",
        role: "Commissioner, Smart City Initiative",
        image: "https://randomuser.me/api/portraits/women/32.jpg"
    },
    {
        quote: "The UPI-based reward system for returning bottles has been a massive hit with our customers in Tier-2 cities.",
        author: "Vikram Malhotra",
        role: "CEO, FreshDrops India",
        image: "https://randomuser.me/api/portraits/men/68.jpg"
    }
];

export function Testimonials() {
    return (
        <section className="py-24 bg-gradient-to-b from-transparent to-blue-50/30 dark:to-blue-900/10">
            <Container>
                <SectionTitle subtitle="Success Stories">
                    Trusted by Leaders
                </SectionTitle>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <GlassCard key={i} className="hover:-translate-y-2 transition-transform duration-300">
                            <Quote className="w-10 h-10 text-cyan-500/20 mb-6" />
                            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 italic">
                                &quot;{t.quote}&quot;
                            </p>

                            <div className="flex items-center gap-4">
                                <img
                                    src={i === 0 ? '/Coca-Cola-Logo.png' : t.image}
                                    alt={t.author}
                                    className="w-12 h-12 rounded-full object-contain bg-white border-2 border-cyan-500 p-1"
                                />
                                <div>
                                    <div className="font-bold text-gray-900 dark:text-white">{t.author}</div>
                                    <div className="text-xs text-gray-500 uppercase tracking-wide">{t.role}</div>
                                </div>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </Container>
        </section>
    );
}
