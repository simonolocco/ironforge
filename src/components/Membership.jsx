import React from 'react';
import { Check } from 'lucide-react';

const plans = [
    {
        name: "Standard",
        price: "49",
        features: ["Access to Gym Floor", "Locker Room Access", "1 Free PT Session", "Free WiFi"],
        recommended: false,
    },
    {
        name: "Premium",
        price: "89",
        features: ["All Standard Features", "Unlimited Classes", "Sauna & Spa Access", "Monthly Body Checkup", "Guest Pass (2/month)"],
        recommended: true,
    },
    {
        name: "Elite",
        price: "129",
        features: ["All Premium Features", "Private Locker", "Nutrition Plan", "Weekly PT Session", "Priority Support"],
        recommended: false,
    },
];

const Membership = () => {
    return (
        <section id="membership" className="py-24 bg-slate-950 relative overflow-hidden">
            {/* Decorative background blur */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gym-accent/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <h4 className="text-gym-accent font-bold tracking-widest uppercase mb-2">Pricing Plans</h4>
                    <h2 className="text-4xl md:text-5xl font-bold text-white">Choose Your Plan</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`relative bg-slate-900 rounded-2xl p-8 border ${plan.recommended ? 'border-gym-accent shadow-[0_0_30px_rgba(163,230,53,0.1)]' : 'border-white/10'} hover:border-gym-accent/50 transition-all duration-300 flex flex-col`}
                        >
                            {plan.recommended && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gym-accent text-slate-900 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                    Recommended
                                </div>
                            )}

                            <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                            <div className="flex items-end gap-1 mb-8">
                                <span className="text-4xl font-bold text-white">${plan.price}</span>
                                <span className="text-gray-400 mb-1">/month</span>
                            </div>

                            <ul className="space-y-4 mb-8 flex-1">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-3 text-gray-300">
                                        <Check className="text-gym-accent w-5 h-5 flex-shrink-0" />
                                        <span className="text-sm">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button className={`w-full py-4 rounded-lg font-bold uppercase tracking-wider transition-all ${plan.recommended ? 'bg-gym-accent text-slate-900 hover:bg-white' : 'bg-white/10 text-white hover:bg-white/20'}`}>
                                Choose {plan.name}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Membership;
