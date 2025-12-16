import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const classes = [
    {
        title: "Strength & Conditioning",
        image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
        desc: "Build muscle and increase power with our signature strength program."
    },
    {
        title: "HIIT & Cardio",
        image: "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?q=80&w=1925&auto=format&fit=crop",
        desc: "Burn calories and boost endurance with high-intensity interval training."
    },
    {
        title: "Yoga & Mobility",
        image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop",
        desc: "Improve flexibility, balance, and mental focus with expert-led yoga sessions."
    },
];

const Classes = () => {
    return (
        <section id="programs" className="py-24 bg-slate-950 relative">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <h4 className="text-gym-accent font-bold tracking-widest uppercase mb-2">Our Programs</h4>
                        <h2 className="text-4xl md:text-5xl font-bold text-white">Find Your Strength</h2>
                    </div>
                    <p className="text-gray-400 max-w-md">
                        Whether you're a beginner or an athlete, we have a program designed to help you reach your peak performance.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {classes.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="group relative h-[400px] rounded-2xl overflow-hidden cursor-pointer"
                        >
                            <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/20 transition-colors z-10" />
                            <img
                                src={item.image}
                                alt={item.title}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end bg-gradient-to-t from-slate-900 via-transparent to-transparent">
                                <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                                <p className="text-gray-300 mb-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                                    {item.desc}
                                </p>
                                <div className="flex items-center gap-2 text-gym-accent font-bold uppercase tracking-wider text-sm">
                                    View Schedule <ArrowRight size={16} />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Classes;
