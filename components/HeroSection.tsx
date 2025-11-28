"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, MoveRight, Fingerprint, Code2, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-screen flex items-center bg-[#050505] overflow-hidden px-6 pt-20">
      
      {/* 1. BACKGROUND: Green Energy (LogicSpike Theme) */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-[60vw] h-[60vw] bg-green-500/10 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-emerald-500/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4 pointer-events-none" />
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="max-w-[1400px] mx-auto w-full grid lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* --- LEFT: THE AGGRESSIVE COPY (Cols 1-7) --- */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          
          {/* The "System Status" Ticker */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="h-px w-12 bg-green-500" />
            <span className="text-green-500 font-mono text-xs uppercase tracking-[0.2em] font-bold">
              LOGIC CORE: ONLINE
            </span>
          </motion.div>

          {/* MASSIVE Typography */}
          <h1 className="text-6xl sm:text-7xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-8">
            <motion.span 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="block text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-500"
            >
              SCALE
            </motion.span>
            <motion.span 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="block"
            >
              WITHOUT
            </motion.span>
            <motion.span 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="block text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500"
            >
              LIMITS.
            </motion.span>
          </h1>

          {/* The Hook */}
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg text-gray-400 max-w-xl leading-relaxed mb-10 border-l-2 border-white/10 pl-6"
          >
            We don't just "design websites." We engineer <strong className="text-white">Commercial War Machines</strong>. 
            Deploy Custom Apps, AI Agents, and Ad Protocols in one synchronized infrastructure.
          </motion.p>

          {/* The Action Buttons (Now with Links) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap items-center gap-6"
          >
            <Link href="#contact">
              <button className="group relative px-8 py-4 bg-white text-black font-bold text-lg rounded-none hover:bg-green-500 hover:text-black transition-all duration-300 flex items-center gap-3">
                <span className="relative z-10">Deploy System</span>
                <MoveRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                {/* Tech Corner Cut */}
                <div className="absolute top-0 right-0 w-3 h-3 bg-[#050505] -translate-y-1/2 translate-x-1/2 rotate-45" />
                <div className="absolute bottom-0 left-0 w-3 h-3 bg-[#050505] translate-y-1/2 -translate-x-1/2 rotate-45" />
              </button>
            </Link>

            <Link href="/exclusive">
              <button className="group flex items-center gap-3 text-gray-400 hover:text-green-400 transition-colors">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-green-500/50 transition-colors">
                  <ArrowRight className="w-4 h-4 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                </div>
                <span className="text-sm font-mono uppercase tracking-widest">Get Exclusive</span>
              </button>
            </Link>
          </motion.div>
        </div>

        {/* --- RIGHT: THE FLOATING STACK (Cols 8-12) --- */}
        <div className="lg:col-span-5 relative h-[600px] hidden lg:block perspective-1000">
          
          {/* Card 1: The Code (Back Layer) */}
          <motion.div 
            initial={{ opacity: 0, rotateX: 10, z: -100, y: 50 }}
            animate={{ opacity: 0.5, rotateX: 10, z: -100, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="absolute top-0 right-0 w-80 h-80 bg-[#111] border border-white/10 rounded-2xl p-6 transform rotate-6 z-0"
          >
            <div className="flex items-center gap-2 mb-4 text-gray-500 font-mono text-xs">
              <Code2 size={16} /> Backend_Logic.tsx
            </div>
            <div className="space-y-2">
              <div className="h-2 w-full bg-white/10 rounded-full" />
              <div className="h-2 w-3/4 bg-white/10 rounded-full" />
              <div className="h-2 w-1/2 bg-white/10 rounded-full" />
              <div className="h-2 w-full bg-white/10 rounded-full mt-4" />
            </div>
          </motion.div>

          {/* Card 2: The AI Voice (Middle Layer - Green Theme) */}
          <motion.div 
            initial={{ opacity: 0, rotateX: 0, x: 40, y: 100 }}
            animate={{ opacity: 1, rotateX: 0, x: 40, y: 80 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="absolute top-12 right-12 w-80 bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl z-10"
          >
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                  <Fingerprint size={20} />
                </div>
                <div>
                  <div className="text-white font-bold text-sm">AI Agent</div>
                  <div className="text-[10px] text-green-500 animate-pulse">● Live Call</div>
                </div>
              </div>
              <div className="text-xs font-mono text-gray-500">00:24</div>
            </div>
            {/* Waveform Animation */}
            <div className="flex items-center justify-between gap-1 h-12">
              {[1,2,3,4,5,6,7,8,9,10,11,12].map((i) => (
                <motion.div 
                  key={i}
                  animate={{ height: ["20%", "80%", "20%"] }}
                  transition={{ repeat: Infinity, duration: 1, delay: i * 0.1 }}
                  className="w-1.5 bg-green-500 rounded-full"
                />
              ))}
            </div>
          </motion.div>

          {/* Card 3: The Revenue (Front Layer - Green Theme) */}
          <motion.div 
            initial={{ opacity: 0, y: 150, scale: 0.9 }}
            animate={{ opacity: 1, y: 180, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="absolute top-20 right-32 w-80 bg-[#050505] border border-green-500/30 rounded-2xl p-6 shadow-[0_0_50px_-10px_rgba(34,197,94,0.3)] z-20"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="text-gray-400 text-xs uppercase tracking-widest font-mono">Net Profit</div>
                <div className="text-4xl font-black text-white mt-1">₹4.2L</div>
              </div>
              <div className="p-2 bg-green-500/10 rounded-lg text-green-500">
                <TrendingUp size={20} />
              </div>
            </div>
            <div className="text-sm text-gray-400 mb-6">+124% vs last month</div>
            {/* The Graph Line */}
            <div className="relative h-24 w-full overflow-hidden">
               <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                 <path d="M0 80 C 20 80, 40 20, 100 0" fill="none" stroke="#22c55e" strokeWidth="3" />
                 <path d="M0 80 C 20 80, 40 20, 100 0 V 100 H 0 Z" fill="url(#gradient)" opacity="0.2" />
                 <defs>
                   <linearGradient id="gradient" x1="0" x2="0" y1="0" y2="1">
                     <stop offset="0%" stopColor="#22c55e" />
                     <stop offset="100%" stopColor="transparent" />
                   </linearGradient>
                 </defs>
               </svg>
               {/* Floating Dot */}
               <motion.div 
                  animate={{ opacity: [0, 1, 0], scale: [1, 1.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute top-0 right-0 w-3 h-3 bg-green-500 rounded-full shadow-[0_0_10px_#22c55e]"
               />
            </div>
          </motion.div>

        </div>

      </div>

    </section>
  );
}