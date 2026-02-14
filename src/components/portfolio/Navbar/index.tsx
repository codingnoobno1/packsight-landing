'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Recycle, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { GradientButton } from '../UI';

export function Logo() {
    return (
        <Link href="/" className="flex items-center gap-2 group">
            <div className="relative">
                <div className="absolute inset-0 bg-cyan-500 blur-lg opacity-20 group-hover:opacity-40 transition-opacity" />
                <Recycle className="w-8 h-8 text-cyan-500 relative z-10 transform group-hover:rotate-180 transition-transform duration-700 ease-in-out" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">
                PackSight
            </span>
        </Link>
    );
}

export function NavLinks() {
    const links = ['Features', 'Lifecycle', 'Impact', 'Network', 'Pricing'];

    return (
        <div className="hidden md:flex gap-8 items-center">
            {links.map((link) => (
                <Link
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    className="text-sm font-medium text-gray-600 hover:text-cyan-600 dark:text-gray-300 dark:hover:text-cyan-400 transition-colors relative group"
                >
                    {link}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-500 transition-all group-hover:w-full" />
                </Link>
            ))}
        </div>
    );
}

export function MobileMenu() {
    const [isOpen, setIsOpen] = useState(false);
    const links = ['Features', 'Lifecycle', 'Impact', 'Network', 'Pricing'];

    return (
        <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
                {isOpen ? <X /> : <Menu />}
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-16 left-0 right-0 bg-white/95 dark:bg-black/95 backdrop-blur-lg border-b border-gray-100 dark:border-gray-800 p-4 shadow-xl"
                    >
                        <div className="flex flex-col gap-4">
                            {links.map((link) => (
                                <Link
                                    key={link}
                                    href={`#${link.toLowerCase()}`}
                                    onClick={() => setIsOpen(false)}
                                    className="text-lg font-medium p-2 hover:bg-gray-50 dark:hover:bg-gray-900 rounded-lg"
                                >
                                    {link}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={cn(
            'fixed top-0 inset-x-0 z-50 transition-all duration-300',
            scrolled ? 'bg-white/80 dark:bg-black/80 backdrop-blur-md shadow-sm border-b border-gray-200/50' : 'bg-transparent'
        )}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                <Logo />
                <NavLinks />
                <div className="hidden md:flex gap-4">
                    <Link href="https://untutelary-francisco-overtrustfully.ngrok-free.dev/roles" className="text-sm font-semibold hover:text-cyan-600">Login</Link>
                    <GradientButton className="text-sm py-2 px-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full">
                        Get Started
                    </GradientButton>
                </div>
                <MobileMenu />
            </div>
        </nav>
    );
}
