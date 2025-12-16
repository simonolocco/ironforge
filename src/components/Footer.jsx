import React from 'react';
import { Dumbbell, Instagram, Twitter, Facebook } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 pt-20 pb-10 border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-1">
                        <a href="#" className="flex items-center gap-2 mb-6">
                            <div className="bg-gym-accent p-1.5 rounded group-hover:rotate-12 transition-transform">
                                <Dumbbell className="text-slate-900 w-5 h-5" />
                            </div>
                            <span className="text-xl font-display font-bold text-white tracking-widest">
                                IRON<span className="text-gym-accent">FORGE</span>
                            </span>
                        </a>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            Empowering you to reach your peak performance through expert guidance and world-class facilities.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="text-white/40 hover:text-gym-accent transition-colors"><Instagram size={20} /></a>
                            <a href="#" className="text-white/40 hover:text-gym-accent transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="text-white/40 hover:text-gym-accent transition-colors"><Facebook size={20} /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Quick Links</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-gym-accent transition-colors">Home</a></li>
                            <li><a href="#programs" className="hover:text-gym-accent transition-colors">Programs</a></li>
                            <li><a href="#trainers" className="hover:text-gym-accent transition-colors">Trainers</a></li>
                            <li><a href="#membership" className="hover:text-gym-accent transition-colors">Membership</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Support</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-gym-accent transition-colors">Contact Us</a></li>
                            <li><a href="#" className="hover:text-gym-accent transition-colors">FAQ</a></li>
                            <li><a href="#" className="hover:text-gym-accent transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-gym-accent transition-colors">Terms of Service</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Contact</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li>123 Fitness Blvd, Gym City</li>
                            <li>support@ironforge.com</li>
                            <li>+1 (555) 123-4567</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} IronForge Gym. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
