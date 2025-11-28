"use client";

import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Play, Terminal, Cpu, Globe, TrendingUp } from "lucide-react";

// --- CONFIGURATION (Edit this to change text) ---
const HERO_CONTENT = {
  badge: "SYSTEM V2.0 // ACCEPTING NEW PARTNERS",
  headlineStart: "We Engineer",
  headlineEnd: "Digital Dominance.",
  subHeadline: "LogicSpike is not just an agency. We are your technical co-founder. We deploy Next.js Storefronts, AI Voice Agents, and Automated Marketing loops to scale your revenue on autopilot.",
  stats: [
    { label: "Revenue Generated", value: "₹50Cr+" },
    { label: "Agents Deployed", value: "120+" },
    { label: "Avg. ROI", value: "14x" },
  ],
  trustedBy: ["Shopify Plus", "Google Cloud", "Meta Ads", "Vapi.ai"]
};

// --- COMPONENT: ANIMATED BACKGROUND GRID ---
const BackgroundGrid = () => (
  <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
    {/* Dark Gradient Overlay */}
    <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-[#050505] z-10" />
    
    {/* Moving Grid Lines */}
    <div 
      className="absolute inset-0 z-0 opacity-20"
      style={{
        backgroundImage: `linear-gradient(#22c55e 1px, transparent 1px), linear-gradient(90deg, #22c55e 1px, transparent 1px)`,
        backgroundSize: '50px 50px',
        transform: 'perspective(500px) rotateX(60deg) scale(2.5) translateY(-100px)',
        transformOrigin: 'top center',
        maskImage: 'linear-gradient(to bottom, transparent, black, transparent)'
      }}
    />
  </div>
);

// --- COMPONENT: DECRYPTING TEXT EFFECT ---
const DecryptText = ({ text, className }: { text: string, className?: string }) => {
  const [display, setDisplay] = useState("");
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";

  useEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplay(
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
  }, [text]);

  return <span className={className}>{display}</span>;
};

// --- MAIN HERO COMPONENT ---
export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]); // Parallax effect
  const y2 = useTransform(scrollY, [0, 500], [0, -100]); // Reverse Parallax

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center bg-[#050505] text-white overflow-hidden pt-20">
      
      {/* 1. Background Layers */}
      <BackgroundGrid />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-green-500/20 blur-[120px] rounded-full pointer-events-none z-0 mix-blend-screen" />

      {/* 2. Main Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* LEFT COLUMN: Copywriting */}
        <div className="space-y-8">
          
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-mono text-green-400 tracking-wider">{HERO_CONTENT.badge}</span>
          </motion.div>

          {/* Headline */}
          <div className="space-y-2">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1]">
              <span className="text-white">{HERO_CONTENT.headlineStart}</span>
              <br />
              <DecryptText 
                text={HERO_CONTENT.headlineEnd} 
                className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500"
              />
            </h1>
          </div>

          {/* Subheadline */}
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg text-gray-400 max-w-xl leading-relaxed"
          >
            {HERO_CONTENT.subHeadline}
          </motion.p>

          {/* Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap gap-4"
          >
            {/* Primary Button */}
            <button className="group relative px-8 py-4 bg-white text-black font-bold rounded-lg overflow-hidden hover:scale-105 transition-transform duration-200">
              <span className="relative z-10 flex items-center gap-2">
                Start a Project <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-blue-500 opacity-0 group-hover:opacity-20 transition-opacity" />
            </button>

            {/* Secondary Button */}
            <button className="group px-8 py-4 border border-white/20 text-white rounded-lg hover:bg-white/5 transition-colors flex items-center gap-2">
              <Play className="w-4 h-4 fill-white" /> View Case Studies
            </button>
          </motion.div>

          {/* Trust Indicators */}
          <div className="pt-8 border-t border-white/10">
            <p className="text-xs text-gray-500 font-mono mb-4 uppercase tracking-widest">Powering Next-Gen Brands</p>
            <div className="flex gap-6 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              {HERO_CONTENT.trustedBy.map((brand, i) => (
                <span key={i} className="text-sm font-semibold text-white/60">{brand}</span>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: The "Visual" (Code Terminal / Dashboard) */}
        <motion.div 
          style={{ y: y1 }}
          className="relative hidden lg:block"
        >
          {/* The Glass Card */}
          <div className="relative w-full aspect-square max-w-[600px] bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl overflow-hidden ring-1 ring-white/5">
            
            {/* Top Bar */}
            <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
              </div>
              <div className="text-xs font-mono text-gray-500">logicspike-terminal — -zsh — 80x24</div>
            </div>

            {/* Content: Simulated "System Status" */}
            <div className="space-y-4 font-mono text-sm">
              <div className="flex items-center gap-3 text-green-400">
                <Globe className="w-4 h-4" />
                <span>$ connecting to nextjs_storefront... <span className="text-white">SUCCESS (14ms)</span></span>
              </div>
              <div className="flex items-center gap-3 text-blue-400">
                <Cpu className="w-4 h-4" />
                <span>$ initializing vapi_voice_agent... <span className="text-white">ONLINE</span></span>
              </div>
              <div className="flex items-center gap-3 text-purple-400">
                <TrendingUp className="w-4 h-4" />
                <span>$ analyzing ad_spend_roas... <span className="text-white">OPTIMIZED (+40%)</span></span>
              </div>

              {/* Fake Graph Visual */}
              <div className="mt-8 p-4 bg-white/5 rounded-lg border border-white/5">
                <div className="flex justify-between text-xs text-gray-400 mb-2">
                  <span>Sales Velocity</span>
                  <span className="text-green-400">+124%</span>
                </div>
                <div className="flex items-end gap-1 h-32">
                  {[40, 60, 45, 70, 90, 100, 85, 120, 140, 110, 160, 190].map((h, i) => (
                    <motion.div 
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h/2}%` }}
                      transition={{ delay: i * 0.1, duration: 1 }}
                      className="flex-1 bg-gradient-to-t from-green-500/20 to-green-500 rounded-t-sm"
                    />
                  ))}
                </div>
              </div>

              {/* Typed Command Line */}
              <div className="mt-4 flex gap-2">
                <span className="text-pink-500">➜</span>
                <span className="text-cyan-400">~/logicspike</span>
                <span className="text-white animate-pulse">_</span>
              </div>
            </div>

            {/* Decorative Glow */}
            <div className="absolute -right-20 -bottom-20 w-60 h-60 bg-blue-500/20 blur-[80px] rounded-full pointer-events-none" />
          </div>

          {/* Floating Stats Cards (Parallax Elements) */}
          <motion.div 
            style={{ y: y2 }}
            className="absolute -left-12 bottom-20 bg-[#111] border border-white/10 p-4 rounded-xl shadow-xl flex items-center gap-4 z-20"
          >
            <div className="p-3 bg-green-500/20 rounded-lg text-green-400">
              <Terminal className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase">System Status</p>
              <p className="text-lg font-bold text-white">All Systems Go</p>
            </div>
          </motion.div>

        </motion.div>
      </div>

      {/* 3. Bottom Fade (Seamless Transition) */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#050505] to-transparent z-20" />
    </section>
  );
}