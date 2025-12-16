import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Background Overlay */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 to-slate-950/40 z-10" />
                <img
                    src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop"
                    alt="Gym Background"
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 rounded-full px-4 py-1.5 mb-6 backdrop-blur-sm">
                        <span className="w-2 h-2 rounded-full bg-gym-accent animate-pulse" />
                        <span className="text-gym-accent text-xs font-bold tracking-widest uppercase">Best Gym in City</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold font-display leading-tight mb-6">
                        SCULPT YOUR <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gym-accent to-white">PERFECT BODY</span>
                    </h1>

                    <p className="text-gray-400 text-lg md:text-xl mb-8 max-w-lg leading-relaxed">
                        Unleash your potential with state-of-the-art equipment, expert trainers, and a community driven by results. Your journey starts here.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <button className="bg-gym-accent text-slate-900 px-8 py-4 rounded font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-white transition-all transform hover:-translate-y-1">
                            Start Free Trial <ArrowRight size={20} />
                        </button>
                        <button className="bg-transparent border border-white/20 text-white px-8 py-4 rounded font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-white/10 transition-all">
                            <Play size={20} fill="currentColor" /> Watch Video
                        </button>
                    </div>

                    <div className="mt-12 flex items-center gap-8 text-white/50">
                        <div>
                            <h4 className="text-2xl font-bold text-white mb-1">500+</h4>
                            <p className="text-xs uppercase tracking-wider">Members</p>
                        </div>
                        <div className="w-[1px] h-10 bg-white/20" />
                        <div>
                            <h4 className="text-2xl font-bold text-white mb-1">50+</h4>
                            <p className="text-xs uppercase tracking-wider">Trainers</p>
                        </div>
                        <div className="w-[1px] h-10 bg-white/20" />
                        <div>
                            <h4 className="text-2xl font-bold text-white mb-1">24/7</h4>
                            <p className="text-xs uppercase tracking-wider">Access</p>
                        </div>
                    </div>

                </motion.div>

                {/* Additional visual element for desktop */}
                <div className="hidden md:block relative">
                    {/* We can place floating elements or just keep the clean background focus */}
                </div>
            </div>
        </section>
    );
};

export default Hero;
