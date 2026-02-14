'use client';

import { Check, X } from 'lucide-react';
import { GlassCard, GradientButton } from '../UI';

export function PricingCard({ plan }: { plan: any }) {
    return (
        <GlassCard className={`relative flex flex-col h-full ${plan.popular ? 'border-cyan-500 shadow-cyan-500/20 shadow-xl scale-105 z-10' : ''}`}>
            {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                    Most Popular
                </div>
            )}

            <div className="mb-8">
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">${plan.price}</span>
                    <span className="text-gray-500">/{plan.period}</span>
                </div>
                <p className="text-sm text-gray-500 mt-4">{plan.description}</p>
            </div>

            <div className="flex-grow space-y-4 mb-8">
                {plan.features.map((feature: any, i: number) => (
                    <div key={i} className="flex items-start gap-3 text-sm">
                        {feature.included ? (
                            <Check className="w-5 h-5 text-green-500 shrink-0" />
                        ) : (
                            <X className="w-5 h-5 text-gray-300 shrink-0" />
                        )}
                        <span className={feature.included ? 'text-gray-700 dark:text-gray-300' : 'text-gray-400'}>
                            {feature.name}
                        </span>
                    </div>
                ))}
            </div>

            <GradientButton
                variant={plan.popular ? 'primary' : 'outline'}
                className={`w-full ${plan.popular ? '' : 'border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white'}`}
            >
                Choose {plan.name}
            </GradientButton>
        </GlassCard>
    );
}

export function PricingSection() {
    const plans = [
        {
            name: 'Starter',
            price: '₹14,999',
            period: 'mo',
            description: 'Perfect for local distributors and city-level aggregators.',
            features: [
                { name: 'Up to 50k bottles/month', included: true },
                { name: 'Basic Lifecycle Tracking', included: true },
                { name: 'GST Compliant Reports', included: true },
                { name: 'API Access', included: false },
                { name: 'Hindi/English Support', included: false },
            ]
        },
        {
            name: 'Enterprise',
            price: '₹49,999',
            period: 'mo',
            description: 'Full-scale solution for FMCG brands and States.',
            popular: true,
            features: [
                { name: 'Unlimited bottle tracking', included: true },
                { name: 'AI-Enhanced Logistics', included: true },
                { name: 'EPR Compliance Dashboard', included: true },
                { name: 'Full API Integration', included: true },
                { name: '24/7 Priority Support', included: true },
            ]
        },
        {
            name: 'Custom',
            price: 'Let\'s Talk',
            period: '',
            description: 'Tailored solutions for global brands and governments.',
            features: [
                { name: 'Custom implementations', included: true },
                { name: 'White-labeling options', included: true },
                { name: 'Dedicated Account Manager', included: true },
                { name: 'On-premise deployment', included: true },
                { name: 'SLA Guarantees', included: true },
            ]
        }
    ];

    return (
        <section id="pricing" className="py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold mb-4">Transparent Pricing</h2>
                    <p className="text-gray-600 dark:text-gray-400">Choose the plan that fits your scale.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {plans.map((plan, i) => (
                        <PricingCard key={i} plan={plan} />
                    ))}
                </div>
            </div>
        </section>
    );
}
