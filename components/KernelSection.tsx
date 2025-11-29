"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Terminal, Shield, Zap, Cpu, ChevronRight } from "lucide-react";
import clsx from "clsx";

const KERNEL_MODULES = [
    {
        id: "01",
        title: "AUTOMATION_FIRST",
        desc: "If a task happens twice, we write a script for it. Humans are for strategy. Bots are for execution. We replace overhead with code.",
        code: "> init_protocol(auto_scale)\n> optimizing_resources...",
        icon: Terminal,
    },
    {
        id: "02",
        title: "SPEED_IS_CURRENCY",
        desc: "A 100ms delay costs 1% in sales. We obsess over headless architecture to ensure instant loads. Speed isn't a feature; it's the product.",
        code: "> ping target_server\n> latency: 14ms (OPTIMAL)",
        icon: Zap,
    },
    {
        id: "03",
        title: "DATA_SOVEREIGNTY",
        desc: "You should own your platform. We build systems you control, not rented land on Instagram. Your data, your servers, your rules.",
        code: "> encrypting_assets\n> access_level: OWNER",
        icon: Shield,
    },
];

export default function KernelSection() {
    const [active, setActive] = useState(0);

    return (
        <section className="py-32 px-6 bg-[#050505] relative z-10 border-t border-white/10">
            <div className="max-w-[1400px] mx-auto">

                {/* Header */}
                <div className="mb-16 flex items-end justify-between">
                    <div>
                        <h2 className="text-sm font-mono text-green-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                            <Cpu size={14} className="animate-pulse" /> Core Logic
                        </h2>
                        <div className="text-5xl md:text-7xl font-black text-white tracking-tighter">THE KERNEL</div>
                    </div>

                    {/* Tech Decor: Status Lights */}
                    <div className="hidden md:flex gap-1">
                        {[...Array(5)].map((_, i) => (
                            <div key={i} className="w-2 h-8 bg-green-900/20 rounded-sm" />
                        ))}
                        <div className="w-2 h-8 bg-green-500 animate-pulse rounded-sm" />
                    </div>
                </div>

                {/* The Accordion Grid */}
                {/* Mobile: Stacked Vertical | Desktop: Side-by-side expanding */}
                <div className="flex flex-col lg:flex-row gap-4 h-auto lg:h-[500px]">
                    {KERNEL_MODULES.map((module, index) => {
                        const isActive = active === index;

                        return (
                            <motion.div
                                key={module.id}
                                onHoverStart={() => setActive(index)}
                                onClick={() => setActive(index)} // Touch support
                                className={clsx(
                                    "relative border bg-[#0a0a0a] overflow-hidden cursor-pointer transition-all duration-500 rounded-3xl",
                                    isActive
                                        ? "flex-[3] border-green-500 bg-[#0c0c0c] shadow-[0_0_50px_-10px_rgba(34,197,94,0.3)]"
                                        : "flex-1 border-white/10 hover:border-white/20"
                                )}
                                layout
                            >
                                {/* Background Texture (Active only) */}
                                {isActive && (
                                    <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] pointer-events-none" />
                                )}

                                <div className="h-full flex flex-col justify-between p-8 relative z-10">

                                    {/* Top: Icon & ID */}
                                    <div className="flex justify-between items-start">
                                        <div className={clsx(
                                            "p-3 rounded-xl border transition-colors duration-300",
                                            isActive ? "bg-green-500/10 border-green-500 text-green-500" : "bg-white/5 border-white/10 text-gray-500"
                                        )}>
                                            <module.icon size={24} />
                                        </div>
                                        <span className={clsx(
                                            "text-4xl font-black transition-colors duration-300 select-none",
                                            isActive ? "text-white/10" : "text-white/5"
                                        )}>
                                            {module.id}
                                        </span>
                                    </div>

                                    {/* Middle: Content */}
                                    <div className="mt-8">
                                        <motion.h3
                                            layout="position"
                                            className={clsx(
                                                "text-xl md:text-3xl font-bold uppercase mb-4 transition-colors duration-300",
                                                isActive ? "text-white" : "text-gray-500"
                                            )}
                                        >
                                            {module.title.replace(/_/g, " ")}
                                        </motion.h3>

                                        <AnimatePresence mode="popLayout">
                                            {isActive && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 20 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: 10 }}
                                                    transition={{ duration: 0.3 }}
                                                >
                                                    <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-xl">
                                                        {module.desc}
                                                    </p>

                                                    {/* The "Terminal Code" Block */}
                                                    <div className="p-4 bg-black rounded-lg border border-white/10 font-mono text-xs text-green-500 shadow-inner">
                                                        <div className="opacity-50 mb-1 select-none">// system_response</div>
                                                        <div className="whitespace-pre-line leading-relaxed">{module.code}</div>
                                                        <span className="inline-block w-2 h-4 bg-green-500 animate-pulse mt-1 align-middle" />
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>

                                    {/* Bottom: Inactive Indicator */}
                                    {!isActive && (
                                        <div className="hidden lg:flex items-center gap-2 text-xs font-mono text-gray-600 uppercase tracking-widest mt-auto">
                                            <ChevronRight size={12} /> EXPAND_NODE
                                        </div>
                                    )}

                                </div>
                            </motion.div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}