"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  ShoppingBag, 
  Cpu, 
  Globe, 
  Database, 
  CreditCard, 
  Bot, 
  Code2, 
  Zap 
} from "lucide-react";


// Helper for the Meta icon since it's not in standard Lucide
const MegaphoneIcon = (props: any) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m3 11 18-5v12L3 14v-3z" />
    <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
  </svg>
);
// --- DATA WITH ICONS ---
const TECH_STACK = [
  { name: "Shopify Plus", icon: ShoppingBag },
  { name: "Next.js 14", icon: Globe },
  { name: "Meta Ads API", icon: MegaphoneIcon }, // Custom icon helper below
  { name: "Google Cloud", icon: Database },
  { name: "Vapi.ai Voice", icon: Bot },
  { name: "OpenAI GPT-4", icon: Cpu },
  { name: "Stripe Connect", icon: CreditCard },
  { name: "n8n Workflows", icon: Zap },
];



export default function LogoTicker() {
  return (
    <div className="w-full bg-[#020202] border-y border-white/5 py-12 overflow-hidden relative z-20 group">
      
      {/* 1. Side Fade Gradients (Wider & Smoother) */}
      <div className="absolute inset-y-0 left-0 w-32 md:w-64 bg-gradient-to-r from-[#020202] via-[#020202]/80 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 md:w-64 bg-gradient-to-l from-[#020202] via-[#020202]/80 to-transparent z-10 pointer-events-none" />
      
      {/* 2. The "Badge" (Now glows on hover) */}
      <div className="absolute left-1/2 -translate-x-1/2 top-0 -translate-y-1/2 z-30">
         <div className="bg-[#020202] px-4">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-[0.2em] border border-white/10 px-3 py-1 rounded-full bg-white/5 backdrop-blur-md flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"/>
                Integrated Ecosystem
            </span>
         </div>
      </div>

      <div className="flex relative">
        <motion.div 
          initial={{ x: 0 }}
          animate={{ x: "-50%" }}
          transition={{ 
            duration: 40, 
            repeat: Infinity, 
            ease: "linear",
          }}
          className="flex gap-4 pr-4 whitespace-nowrap group-hover:[animation-play-state:paused]" 
          // Note: Framer Motion usually overrides CSS hover pause. 
          // For a true pause, we often rely on CSS animation or state control. 
          // Below is a "visual style" improvement, keeping the motion constant for smoothness 
          // but highlighting items on hover.
        >
          {[...TECH_STACK, ...TECH_STACK, ...TECH_STACK].map((tech, i) => (
            <div 
              key={i} 
              className="flex items-center gap-3 px-6 py-3 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-green-900/10 hover:border-green-500/30 transition-all duration-300 group/item cursor-default"
            >
               <tech.icon className="w-5 h-5 text-gray-600 group-hover/item:text-green-500 transition-colors" />
               <span className="text-lg font-bold text-gray-500 uppercase tracking-wider font-mono group-hover/item:text-gray-200 transition-colors">
                 {tech.name}
               </span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};