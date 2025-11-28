"use client";

import React from "react";
import { motion } from "framer-motion";
import { Crown, ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link"; // We need this to link pages

export default function HomeExclusiveCTA() {
  return (
    <section className="py-24 px-6 bg-white relative overflow-hidden">
      
      {/* Container with "Luxury" Styling */}
      <div className="max-w-7xl mx-auto bg-[#0a0a0a] rounded-[40px] p-10 md:p-20 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12 shadow-2xl">
        
        {/* Background Effects */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-yellow-600/20 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 pointer-events-none" />
        
        {/* Left: Copy */}
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-yellow-500/30 bg-yellow-500/10 text-yellow-500 font-bold text-xs uppercase tracking-widest mb-6">
            <Crown size={14} /> The Seller Suite
          </div>
          
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
            Are you ready to <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-600">Dominate</span> the market?
          </h2>
          
          <p className="text-gray-400 text-lg mb-8 leading-relaxed">
            For serious business owners only. We offer a comprehensive "Business-in-a-Box" protocol: 
            Website + Native App + Flipkart Reg + AI Agents + Ad Campaigns. 
            <span className="text-white font-bold block mt-2">One Price. Total Execution.</span>
          </p>

          <div className="flex flex-wrap gap-6 text-sm text-gray-500 font-mono mb-8">
            <span className="flex items-center gap-2"><ShieldCheck size={16} className="text-yellow-500"/> STRICTLY LIMITED SPOTS</span>
            <span className="flex items-center gap-2"><ShieldCheck size={16} className="text-yellow-500"/> INVENTORY REQUIRED</span>
          </div>

          <Link href="/exclusive">
            <button className="px-8 py-4 bg-gradient-to-r from-yellow-600 to-yellow-500 text-black font-black uppercase tracking-wider rounded-xl hover:scale-105 transition-transform flex items-center gap-3 shadow-[0_0_20px_rgba(234,179,8,0.4)]">
              View The Protocol <ArrowRight size={16} />
            </button>
          </Link>
        </div>

        {/* Right: Visual Badge (The "Black Card" Look) */}
        <motion.div 
          whileHover={{ scale: 1.05, rotate: 2 }}
          className="relative z-10 w-full max-w-sm aspect-[4/5] bg-gradient-to-br from-[#1a1a1a] to-black rounded-3xl border border-yellow-500/30 p-8 flex flex-col justify-between shadow-2xl"
        >
          {/* Card Shine */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent rounded-3xl pointer-events-none" />

          <div className="flex justify-between items-start">
             <Crown className="text-yellow-500" size={32} />
             <div className="text-right">
               <div className="text-xs text-gray-500 uppercase tracking-widest">Access Level</div>
               <div className="text-white font-bold">VIP / PARTNER</div>
             </div>
          </div>

          <div className="text-center my-8">
            <div className="text-6xl font-black text-white/10 tracking-tighter">ALL</div>
            <div className="text-6xl font-black text-white/10 tracking-tighter -mt-4">IN</div>
            <div className="text-6xl font-black text-white/10 tracking-tighter -mt-4">ONE</div>
          </div>

          <div>
             <div className="h-px w-full bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent mb-4" />
             <div className="flex justify-between text-xs font-mono text-yellow-500">
               <span>LOGICSPIKE_EXCLUSIVE</span>
               <span>001</span>
             </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}