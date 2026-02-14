'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface GlassCardProps {
    children: ReactNode;
    className?: string;
}

export function GlassCard({ children, className }: GlassCardProps) {
    return (
        <div className={cn('glass-card p-6 border-white/20 bg-white/10 backdrop-blur-md shadow-xl', className)}>
            {children}
        </div>
    );
}

interface GradientButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: 'primary' | 'secondary' | 'outline';
}

export function GradientButton({ children, className, variant = 'primary', ...props }: GradientButtonProps) {
    const baseStyles = 'px-6 py-3 rounded-full font-semibold transition-all duration-300 transform active:scale-95';

    const variants = {
        primary: 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:shadow-lg hover:shadow-blue-500/30',
        secondary: 'bg-white text-blue-900 hover:bg-gray-50',
        outline: 'border-2 border-white/30 text-white hover:bg-white/10'
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(baseStyles, variants[variant], className)}
            {...props}
        >
            {children}
        </motion.button>
    );
}

export function SectionTitle({ children, subtitle, className }: { children: ReactNode; subtitle?: string; className?: string }) {
    return (
        <div className={cn('text-center mb-16', className)}>
            {subtitle && (
                <span className="text-cyan-500 font-semibold tracking-wider uppercase text-sm mb-2 block">
                    {subtitle}
                </span>
            )}
            <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-900 to-cyan-600 dark:from-white dark:to-cyan-400">
                {children}
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-400 mx-auto mt-6 rounded-full" />
        </div>
    );
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
    return (
        <div className={cn('max-w-7xl mx-auto px-4 sm:px-6 lg:px-8', className)}>
            {children}
        </div>
    );
}

export function GlowCard({ children, className }: { children: ReactNode; className?: string }) {
    return (
        <div className={cn('relative group', className)}>
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl blur opacity-20 group-hover:opacity-60 transition duration-500"></div>
            <div className="relative bg-white dark:bg-gray-900 rounded-2xl p-6 h-full border border-gray-100 dark:border-gray-800">
                {children}
            </div>
        </div>
    );
}
