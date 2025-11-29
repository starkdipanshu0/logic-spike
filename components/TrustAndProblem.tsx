"use client";

import React from "react";
import { motion } from "framer-motion";
import { XCircle, CheckCircle2, ArrowRight, AlertOctagon, Zap } from "lucide-react";
import LogoTicker from "./LogoTicker";
import BrokenHeadline from "./BrokenHeadline";

// --- CONFIGURATION ---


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
        <BrokenHeadline />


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