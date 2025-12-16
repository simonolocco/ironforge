import React from 'react';
import { Trophy, Clock, Zap, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
    {
        icon: <Trophy className="w-8 h-8 text-slate-900" />,
        title: "Expert Trainers",
        description: "Our certified trainers are here to guide you every step of the way.",
    },
    {
        icon: <Clock className="w-8 h-8 text-slate-900" />,
        title: "24/7 Access",
        description: "Train on your schedule with round-the-clock access to our facilities.",
    },
    {
        icon: <Zap className="w-8 h-8 text-slate-900" />,
        title: "Modern Equipment",
        description: "Top-tier machinery and free weights for an optimal workout experience.",
    },
    {
        icon: <Users className="w-8 h-8 text-slate-900" />,
        title: "Community",
        description: "Join a supportive community that motivates you to push your limits.",
    },
];

const Features = () => {
    return (
        <section className="py-24 bg-slate-900">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-slate-800 p-8 rounded-2xl border border-white/5 hover:border-gym-accent/50 transition-colors group"
                        >
                            <div className="bg-gym-accent w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                            <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
