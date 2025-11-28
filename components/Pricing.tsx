"use client";

import { motion } from "framer-motion";
import { pricingPlans } from "@/lib/data";
import { Check, Zap } from "lucide-react";

export default function Pricing() {
    return (
        <section className="py-24 px-4 bg-[#050505] relative overflow-hidden">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

            <div className="container mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Initialize <span className="text-secondary">Protocol</span>
                    </h2>
                    <p className="text-white/60 max-w-2xl mx-auto">
                        Select your deployment tier.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {pricingPlans.map((plan, index) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`relative p-8 rounded-sm border ${index === 1 ? "border-secondary bg-secondary/5" : "border-white/10 bg-white/5"
                                } flex flex-col`}
                        >
                            {index === 1 && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-secondary text-white text-xs font-mono font-bold uppercase tracking-wider rounded-sm">
                                    Recommended
                                </div>
                            )}

                            <h3 className="text-xl font-bold font-mono mb-2">{plan.name}</h3>
                            <div className="text-3xl font-bold mb-8 text-white">
                                {plan.price}
                            </div>

                            <ul className="space-y-4 mb-8 flex-1">
                                {plan.features.map((feature) => (
                                    <li key={feature} className="flex items-center gap-3 text-sm text-white/80">
                                        <Check className="w-4 h-4 text-primary" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <button className="group relative w-full py-4 bg-white text-black font-bold font-mono text-sm uppercase tracking-wider overflow-hidden">
                                <span className="relative z-10 flex items-center justify-center gap-2 group-hover:text-white transition-colors duration-200">
                                    Start Build <Zap className="w-4 h-4" />
                                </span>
                                <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />

                                {/* Glitch Effect Layers */}
                                <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-20 translate-x-1 translate-y-1 transition-all duration-100" />
                                <div className="absolute inset-0 bg-secondary opacity-0 group-hover:opacity-20 -translate-x-1 -translate-y-1 transition-all duration-100" />
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
