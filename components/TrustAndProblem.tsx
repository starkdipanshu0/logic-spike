"use client";

import React from "react";
import { motion } from "framer-motion";
import { XCircle, CheckCircle2, ArrowRight, AlertOctagon, Zap } from "lucide-react";

// --- CONFIGURATION ---
const LOGOS = [
  "Shopify Plus", "Next.js", "Meta Ads", "Google Cloud", 
  "Vapi.ai", "OpenAI", "Stripe", "Supabase"
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 }
};

// --- COMPONENT: INFINITE TICKER ---
const LogoTicker = () => {
  return (
    <div className="w-full bg-[#020202] border-y border-white/5 py-10 overflow-hidden relative z-20">
      {/* Side Fade Gradients */}
      <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-[#050505] to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-[#050505] to-transparent z-10" />
      
      <div className="flex relative">
        <div className="absolute left-6 top-1/2 -translate-y-1/2 z-20 hidden md:block">
            <span className="text-[10px] font-mono text-green-500 uppercase tracking-widest border border-green-500/30 px-2 py-1 rounded bg-green-500/10">
                Tech Stack Integration
            </span>
        </div>

        <motion.div 
          initial={{ x: 0 }}
          animate={{ x: "-50%" }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex gap-24 pl-64 whitespace-nowrap hover:pause"
        >
          {[...LOGOS, ...LOGOS, ...LOGOS].map((logo, i) => (
            <div key={i} className="flex items-center gap-2 group cursor-default">
               <span className="w-1.5 h-1.5 rounded-full bg-gray-800 group-hover:bg-green-500 transition-colors" />
               <span className="text-xl font-bold text-gray-700 uppercase tracking-widest font-mono group-hover:text-white transition-colors duration-300">
                 {logo}
               </span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

// --- COMPONENT: THE PROBLEM/SOLUTION SPLIT ---
export default function TrustAndProblem() {
  return (
    <section className="bg-[#050505] text-white relative overflow-hidden">
      
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* Part 1: The Ticker */}
      <LogoTicker />

      {/* Part 2: The "Paradigm Shift" */}
      <div className="max-w-7xl mx-auto px-6 py-32 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-24 max-w-3xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black mb-6 tracking-tighter"
          >
            THE AGENCY MODEL IS <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-800 decoration-red-500/30 underline decoration-4 underline-offset-8">BROKEN.</span>
          </motion.h2>
          <p className="text-gray-400 text-lg md:text-xl font-medium max-w-2xl mx-auto">
            Stop hiring humans to do a robot's job. We replace manual "grunt work" with automated logic that scales infinitely.
          </p>
        </div>

        {/* The Comparison Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-24 items-center relative">
          
          {/* LEFT: THE OLD WAY (Deactivated/Pain) */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="p-10 rounded-3xl border border-white/5 bg-white/[0.01] grayscale opacity-70 hover:opacity-100 transition-opacity duration-500"
          >
            <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-mono text-gray-500 flex items-center gap-3">
                  <AlertOctagon className="w-5 h-5 text-red-500" />
                  LEGACY_MODE
                </h3>
                <span className="text-[10px] bg-red-900/20 text-red-500 px-2 py-1 rounded border border-red-500/20">DEPRECATED</span>
            </div>

            <ul className="space-y-6">
              {[
                "Bloated Shopify Themes (Slow SEO)",
                "Missed calls & ignored DMs",
                "Burning ad budget without tracking",
                "Manual, slow content creation"
              ].map((item, i) => (
                  <motion.li key={i} variants={itemVariants} className="flex items-start gap-4 text-gray-500 group">
                    <XCircle className="w-5 h-5 text-red-900 group-hover:text-red-500 transition-colors mt-0.5 shrink-0" />
                    <span className="group-hover:text-gray-300 transition-colors">{item}</span>
                  </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* ARROW INDICATOR (Animated) */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="bg-[#050505] p-3 rounded-full border border-green-500/30 shadow-[0_0_30px_-5px_rgba(34,197,94,0.3)]">
               <ArrowRight className="w-6 h-6 text-green-500 animate-pulse" />
            </div>
          </div>

          {/* RIGHT: THE LOGICSPIKE WAY (Active/Solution) */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="relative p-10 rounded-3xl border border-green-500/30 bg-gradient-to-b from-green-500/5 to-transparent shadow-[0_0_60px_-20px_rgba(34,197,94,0.15)] overflow-hidden"
          >
            {/* Top Highlight Line */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent opacity-50" />
             
            <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-mono text-green-400 flex items-center gap-3">
                  <Zap className="w-5 h-5" />
                  LOGIC_PROTOCOL
                </h3>
                <span className="text-[10px] bg-green-900/20 text-green-500 px-2 py-1 rounded border border-green-500/20 animate-pulse">ACTIVE</span>
            </div>

            <ul className="space-y-6">
               <motion.li variants={itemVariants} className="flex items-start gap-4 text-white">
                 <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                 <div>
                   <strong className="block text-green-100">Headless Architecture</strong>
                   <span className="text-sm text-gray-400">Sub-100ms loads & dominance in Google Rankings.</span>
                 </div>
               </motion.li>
               
               <motion.li variants={itemVariants} className="flex items-start gap-4 text-white">
                 <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                 <div>
                   <strong className="block text-green-100">AI Voice Agents</strong>
                   <span className="text-sm text-gray-400">24/7 COD verification & abandoned cart recovery calls.</span>
                 </div>
               </motion.li>

               <motion.li variants={itemVariants} className="flex items-start gap-4 text-white">
                 <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                 <div>
                   <strong className="block text-green-100">Profit Dashboard</strong>
                   <span className="text-sm text-gray-400">Real-time P&L tracking (Ads + Sales - COGS).</span>
                 </div>
               </motion.li>

               <motion.li variants={itemVariants} className="flex items-start gap-4 text-white">
                 <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                 <div>
                   <strong className="block text-green-100">Generative Ads</strong>
                   <span className="text-sm text-gray-400">Infinite creative testing powered by Flux.1 AI.</span>
                 </div>
               </motion.li>
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}