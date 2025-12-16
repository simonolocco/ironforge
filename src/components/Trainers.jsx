import React from 'react';
import { Instagram, Twitter, Linkedin } from 'lucide-react';
import { motion } from 'framer-motion';

const trainers = [
    {
        name: "Alex Drago",
        role: "Head Coach",
        image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1887&auto=format&fit=crop",
    },
    {
        name: "Sarah Strike",
        role: "HIIT Specialist",
        image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1887&auto=format&fit=crop",
    },
    {
        name: "Marcus Zen",
        role: "Yoga Master",
        image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop",
    },
];

const Trainers = () => {
    return (
        <section id="trainers" className="py-24 bg-slate-900">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h4 className="text-gym-accent font-bold tracking-widest uppercase mb-2">Expert Team</h4>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Meet The Coaches</h2>
                    <div className="w-24 h-1 bg-gym-accent mx-auto" />
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {trainers.map((trainer, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="group relative overflow-hidden rounded-2xl"
                        >
                            <div className="aspect-[3/4] overflow-hidden">
                                <img
                                    src={trainer.image}
                                    alt={trainer.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
                                />
                            </div>

                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-90" />

                            <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                <h3 className="text-2xl font-bold text-white mb-1">{trainer.name}</h3>
                                <p className="text-gym-accent uppercase tracking-wider text-sm font-medium mb-4">{trainer.role}</p>

                                <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                    <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-gym-accent hover:text-slate-900 transition-colors">
                                        <Instagram size={18} />
                                    </a>
                                    <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-gym-accent hover:text-slate-900 transition-colors">
                                        <Twitter size={18} />
                                    </a>
                                    <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-gym-accent hover:text-slate-900 transition-colors">
                                        <Linkedin size={18} />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Trainers;
