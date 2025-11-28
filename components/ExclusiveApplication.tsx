"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, ShieldCheck, ArrowRight, AlertTriangle, CheckCircle2 } from "lucide-react";
import clsx from "clsx";

export default function ExclusiveApplication() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: "",
        brand: "",
        phone: "",
        inventory: "Ready to Ship",
        revenue: "Just Starting"
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStep(2); // Show Success State
    };

    return (
        <section className="bg-[#050505] py-24 px-6 relative border-t border-white/5">

            {/* Background Ambience */}
            <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-yellow-600/5 blur-[150px] rounded-full pointer-events-none" />

            <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-12 lg:gap-24 items-center">

                {/* LEFT COLUMN: The "Warning" / Scarcity */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="flex items-center gap-2 text-yellow-600 font-mono text-xs uppercase tracking-widest font-bold">
                        <Lock size={14} /> Restricted Access
                    </div>

                    <h2 className="text-4xl font-black text-white leading-tight uppercase">
                        This Protocol is <br />
                        <span className="text-yellow-500">Not For Everyone.</span>
                    </h2>

                    <div className="p-6 bg-red-500/5 border border-red-500/20 rounded-2xl">
                        <div className="flex items-start gap-3">
                            <AlertTriangle className="text-red-500 shrink-0" size={20} />
                            <div className="space-y-2">
                                <h4 className="text-white font-bold text-sm">Prerequisites:</h4>
                                <ul className="text-xs text-gray-400 space-y-1 list-disc pl-4">
                                    <li>You must have physical inventory ready.</li>
                                    <li>You must be willing to scale ad spend.</li>
                                    <li>You must trust the process.</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <p className="text-gray-400 text-sm leading-relaxed">
                        We only take on 5 "Seller Suite" partners per month to ensure quality.
                        If you are just "testing the waters," please use our basic services.
                        If you are ready to dominate, apply below.
                    </p>

                    <div className="flex items-center gap-3 text-xs text-gray-500 font-mono">
                        <ShieldCheck size={14} className="text-green-500" /> SSL ENCRYPTED APPLICATION
                    </div>
                </div>

                {/* RIGHT COLUMN: The Application Form */}
                <div className="lg:col-span-3">
                    <div className="bg-[#0a0a0a] border border-yellow-500/20 rounded-[30px] p-8 md:p-12 shadow-2xl relative overflow-hidden">

                        {/* Top Gold Bar */}
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-700 via-yellow-400 to-yellow-700" />

                        <AnimatePresence mode="wait">
                            {step === 1 ? (
                                <motion.form
                                    key="form"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    onSubmit={handleSubmit}
                                    className="space-y-6"
                                >
                                    <div className="flex justify-between items-center mb-6">
                                        <h3 className="text-2xl font-bold text-white">Seller Application</h3>
                                        <span className="text-xs font-mono text-yellow-500 border border-yellow-500/30 px-2 py-1 rounded">PRIORITY_HIGH</span>
                                    </div>

                                    {/* Row 1 */}
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-gray-500 uppercase">Owner Name</label>
                                            <input
                                                suppressHydrationWarning
                                                required
                                                type="text"
                                                placeholder="Your Full Name"
                                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-yellow-500 outline-none transition-colors placeholder:text-gray-700"
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-gray-500 uppercase">Brand Name</label>
                                            <input
                                                suppressHydrationWarning
                                                required
                                                type="text"
                                                placeholder="Your Business Name"
                                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-yellow-500 outline-none transition-colors placeholder:text-gray-700"
                                                onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    {/* Row 2 */}
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-gray-500 uppercase">Direct Phone (WhatsApp)</label>
                                        <input
                                            suppressHydrationWarning
                                            required
                                            type="tel"
                                            placeholder="+91 ..."
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-yellow-500 outline-none transition-colors placeholder:text-gray-700"
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        />
                                    </div>

                                    {/* Row 3: Qualification */}
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-gray-500 uppercase">Current Status</label>
                                            <select
                                                suppressHydrationWarning
                                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-yellow-500 outline-none transition-colors"
                                                onChange={(e) => setFormData({ ...formData, revenue: e.target.value })}
                                            >
                                                <option className="bg-black">Just Starting (0 Sales)</option>
                                                <option className="bg-black">Making Some Sales</option>
                                                <option className="bg-black">Ready to Scale Aggressively</option>
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-gray-500 uppercase">Inventory Check</label>
                                            <select
                                                suppressHydrationWarning
                                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-yellow-500 outline-none transition-colors"
                                                onChange={(e) => setFormData({ ...formData, inventory: e.target.value })}
                                            >
                                                <option className="bg-black">I have stock ready to ship</option>
                                                <option className="bg-black">I am manufacturing now</option>
                                                <option className="bg-black">I do Dropshipping</option>
                                            </select>
                                        </div>
                                    </div>

                                    <button
                                        suppressHydrationWarning
                                        className="w-full py-5 bg-gradient-to-r from-yellow-600 to-yellow-500 text-black font-black uppercase tracking-wider rounded-xl hover:scale-[1.01] transition-transform flex items-center justify-center gap-3 shadow-lg shadow-yellow-500/20 mt-4"
                                    >
                                        Submit Application <ArrowRight size={16} />
                                    </button>

                                </motion.form>
                            ) : (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="flex flex-col items-center justify-center text-center py-12"
                                >
                                    <div className="w-24 h-24 bg-yellow-500/10 rounded-full flex items-center justify-center mb-6 text-yellow-500 border border-yellow-500/20">
                                        <CheckCircle2 size={48} />
                                    </div>
                                    <h3 className="text-3xl font-bold text-white mb-2">Application Received.</h3>
                                    <p className="text-gray-400 max-w-sm mx-auto mb-8">
                                        Your details have been routed to our Senior Logic Engineer. If your inventory status qualifies, you will receive a call within 6 hours.
                                    </p>
                                    <div className="bg-white/5 px-6 py-4 rounded-xl border border-white/10">
                                        <p className="text-xs font-mono text-gray-500 uppercase">Reference ID</p>
                                        <p className="text-xl font-mono text-yellow-500 font-bold tracking-widest" suppressHydrationWarning>LGX-{Math.floor(Math.random() * 10000)}</p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                    </div>
                </div>

            </div>
        </section>
    );
}