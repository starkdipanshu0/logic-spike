"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Cpu, Zap, Database } from "lucide-react";
import KernelSection from "@/components/KernelSection";

// --- 1. COMPONENT: DECRYPTING TEXT EFFECT ---
const DecryptText = ({ text, className }: { text: string, className?: string }) => {
    const [displayText, setDisplayText] = useState(text);
    const [isHovered, setIsHovered] = useState(false);
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";

    useEffect(() => {
        let iteration = 0;
        const interval = setInterval(() => {
            setDisplayText(
                text
                    .split("")
                    .map((letter, index) => {
                        if (index < iteration) return text[index];
                        return chars[Math.floor(Math.random() * chars.length)];
                    })
                    .join("")
            );
            if (iteration >= text.length) clearInterval(interval);
            iteration += 1 / 3;
        }, 30);
        return () => clearInterval(interval);
    }, [text, isHovered]); // Re-run effect on hover/load

    return (
        <span
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className={`font-mono cursor-default ${className}`}
        >
            {displayText}
        </span>
    );
};

// --- 2. COMPONENT: TECH SPEC CARD (HUD STYLE) ---
const SpecCard = ({ id, role, name, stats, icon: Icon }: { id: string, role: string, name: string, stats: { label: string, value: number }[], icon: any }) => {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
            }}
            className="group relative border-t border-white/10 py-12 transition-all duration-500 hover:bg-white/[0.02]"
        >
            {/* HUD Corners (Visible on Hover) */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="grid md:grid-cols-12 gap-8 items-center relative z-10 px-4">
                {/* Col 1: Icon/ID */}
                <div className="md:col-span-2 text-gray-600 group-hover:text-green-500 transition-colors font-mono text-xs uppercase tracking-widest flex flex-col gap-4">
                    <div className="p-3 border border-white/10 rounded group-hover:border-green-500/50 transition-colors w-fit">
                        <Icon size={24} />
                    </div>
                    <span>ID_{id}</span>
                </div>

                {/* Col 2: Role/Name */}
                <div className="md:col-span-4">
                    <h3 className="text-3xl font-black text-white mb-2 group-hover:tracking-wide transition-all duration-500">
                        {role}
                    </h3>
                    <p className="text-gray-500 font-mono text-xs flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                        OPERATOR: {name.toUpperCase()}
                    </p>
                </div>

                {/* Col 3: Stats Bar */}
                <div className="md:col-span-6 grid grid-cols-2 gap-8">
                    {stats.map((stat: any, i: number) => (
                        <div key={i}>
                            <div className="flex justify-between text-[10px] font-mono text-gray-500 mb-2 uppercase tracking-wider">
                                <span>{stat.label}</span>
                                <span className="text-green-500 font-bold">
                                    <DecryptText text={`${stat.value}%`} />
                                </span>
                            </div>
                            <div className="h-1 w-full bg-white/5 overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${stat.value}%` }}
                                    transition={{ duration: 1.5, ease: "circOut", delay: 0.2 }}
                                    className="h-full bg-green-500 shadow-[0_0_10px_#22c55e]"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default function AboutPage() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: containerRef });

    // Parallax for Background
    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

    return (
        <main className="bg-[#050505] min-h-screen text-white selection:bg-green-500/30 font-sans overflow-hidden" ref={containerRef}>
            <Navbar />

            {/* --- BACKGROUND LAYER --- */}
            <div className="fixed inset-0 pointer-events-none z-0">
                {/* Moving Grid */}
                <motion.div
                    style={{ y: bgY }}
                    className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:50px_50px]"
                />
                {/* CRT Scanline Texture */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03]" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-500/[0.02] to-transparent pointer-events-none" />
            </div>

            {/* --- SECTION 1: THE MANIFESTO --- */}
            <section className="relative w-full min-h-screen flex flex-col justify-center px-6 pt-32 pb-20 border-b border-white/10 z-10">
                <div className="max-w-[1400px] mx-auto w-full">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="flex items-center gap-4 mb-16"
                    >
                        <div className="w-2 h-2 bg-green-500 animate-ping" />
                        <span className="font-mono text-xs text-green-500 uppercase tracking-[0.3em]">
                            Classified // LogicSpike Protocol
                        </span>
                    </motion.div>

                    <h1 className="text-4xl md:text-7xl lg:text-8xl font-medium leading-[1.1] tracking-tight max-w-6xl">
                        <span className="text-gray-500">We do not believe in magic.</span> <br />
                        <span>We believe in </span>
                        <DecryptText text="ARCHITECTURE." className="text-green-500 font-bold" />
                    </h1>

                    <div className="mt-24 grid md:grid-cols-2 gap-12 border-l-2 border-white/10 pl-8 md:pl-12">
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-xl text-gray-400 leading-relaxed"
                        >
                            Most agencies are built on "creativity" and "vibes." We are built on syntax and servers.
                            We saw businesses burning cash on manual labor, broken tracking pixels, and slow websites.
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="text-xl text-gray-400 leading-relaxed"
                        >
                            We realized the problem wasn't the product; it was the <strong className="text-white">infrastructure</strong>.
                            LogicSpike exists to replace human error with code execution.
                        </motion.p>
                    </div>
                </div>
            </section>

            {/* --- SECTION 2: THE KERNEL (Philosophy) --- */}
            <KernelSection />

            {/* --- SECTION 3: SYSTEM SPECS (The Team) --- */}
            <section className="py-32 px-6 relative z-10">
                <div className="max-w-[1400px] mx-auto">
                    <div className="flex items-end justify-between mb-20 border-b border-white/10 pb-8">
                        <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tighter">SYSTEM SPECS</h2>
                        <div className="text-right hidden md:block">
                            <div className="text-xs font-mono text-green-500">CPU LOAD: <DecryptText text="12%" /></div>
                            <div className="text-xs font-mono text-gray-500">MEMORY: OPTIMAL</div>
                        </div>
                    </div>

                    <motion.div
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={{
                            hidden: { opacity: 0 },
                            show: {
                                opacity: 1,
                                transition: {
                                    staggerChildren: 0.2
                                }
                            }
                        }}
                        className="flex flex-col"
                    >
                        <SpecCard
                            id="001"
                            role="System Architect"
                            name="THE FOUNDER"
                            icon={Cpu}
                            stats={[
                                { label: "Full Stack Dev", value: 99 },
                                { label: "Business Logic", value: 95 }
                            ]}
                        />

                        <SpecCard
                            id="002"
                            role="The Swarm"
                            name="AI INFRASTRUCTURE"
                            icon={Database}
                            stats={[
                                { label: "Uptime", value: 100 },
                                { label: "Processing Speed", value: 100 }
                            ]}
                        />

                        <SpecCard
                            id="003"
                            role="Growth Engine"
                            name="AD PROTOCOLS"
                            icon={Zap}
                            stats={[
                                { label: "ROAS Optimization", value: 92 },
                                { label: "Scale Velocity", value: 88 }
                            ]}
                        />
                    </motion.div>
                </div>
            </section>

            <Footer />
        </main>
    );
}