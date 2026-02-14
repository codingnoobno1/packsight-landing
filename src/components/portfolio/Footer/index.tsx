'use client';

import { Container } from '../UI';
import { Logo } from '../Navbar';
import Link from 'next/link';
import { Twitter, Linkedin, Github, Mail } from 'lucide-react';

export function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-16 border-t border-gray-800">
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <div className="mb-6">
                            <Logo />
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            Empowering the circular economy through intelligent tracking and recovery solutions.
                        </p>
                        <div className="flex gap-4">
                            {[Twitter, Linkedin, Github, Mail].map((Icon, i) => (
                                <a key={i} href="#" className="p-2 bg-gray-800 rounded-full hover:bg-cyan-600 transition-colors">
                                    <Icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6">Platform</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><Link href="#" className="hover:text-cyan-400">Features</Link></li>
                            <li><Link href="#" className="hover:text-cyan-400">Integrations</Link></li>
                            <li><Link href="#" className="hover:text-cyan-400">Enterprise</Link></li>
                            <li><Link href="#" className="hover:text-cyan-400">Security</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6">Resources</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><Link href="#" className="hover:text-cyan-400">Documentation</Link></li>
                            <li><Link href="#" className="hover:text-cyan-400">API Reference</Link></li>
                            <li><Link href="#" className="hover:text-cyan-400">Case Studies</Link></li>
                            <li><Link href="#" className="hover:text-cyan-400">Blog</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6">Company</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><Link href="#" className="hover:text-cyan-400">About Us</Link></li>
                            <li><Link href="#" className="hover:text-cyan-400">Careers</Link></li>
                            <li><Link href="#" className="hover:text-cyan-400">Legal</Link></li>
                            <li><Link href="#" className="hover:text-cyan-400">Contact</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
                    © {new Date().getFullYear()} PackSight Inc. All rights reserved.
                </div>
            </Container>
        </footer>
    );
}
