"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { Code, Megaphone, Cpu, ArrowUpRight, LayoutTemplate, LineChart, Bot, Zap } from "lucide-react";
import clsx from "clsx";

// --- CONFIGURATION ---
const SERVICES = [
  {
    id: "01",
    title: "Web Architecture",
    subtitle: "NEXT.JS / HEADLESS",
    description: "We don't use templates. We engineer high-performance web systems that load in <100ms.",
    icon: Code,
    colSpan: "col-span-1 md:col-span-2",
    color: "#3b82f6" // Blue
  },
  {
    id: "02",
    title: "Ad Protocols",
    subtitle: "META / GOOGLE",
    description: "Algorithmic ad scaling. We optimize ROAS using real-time data feeds.",
    icon: Megaphone,
    colSpan: "col-span-1",
    color: "#22c55e" // Green
  },
  {
    id: "03",
    title: "AI Agents",
    subtitle: "VOICE / CHAT",
    description: "Deploy 24/7 digital workers to handle support and sales autonomously.",
    icon: Cpu,
    colSpan: "col-span-1",
    color: "#a855f7" // Purple
  },
  {
    id: "04",
    title: "UX Logic",
    subtitle: "FIGMA / FRAMER",
    description: "Interfaces designed for conversion, not just aesthetics.",
    icon: LayoutTemplate,
    colSpan: "col-span-1",
    color: "#eab308" // Yellow
  },
  {
    id: "05",
    title: "Data Intelligence",
    subtitle: "ANALYTICS / P&L",
    description: "Custom dashboards that visualize your true net profit in real-time.",
    icon: LineChart,
    colSpan: "col-span-1",
    color: "#f97316" // Orange
  },
  {
    id: "06",
    title: "Neural Chatbots",
    subtitle: "LLM / RAG",
    description: "Custom-trained AI models that learn your inventory and sell like a human expert.",
    icon: Bot,
    colSpan: "col-span-1 md:col-span-3",
    color: "#06b6d4" // Cyan
  }
];

// --- SPOTLIGHT CARD COMPONENT ---
const ServiceCard = ({ service, index }: { service: any, index: number }) => {
  const Icon = service.icon;
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      className={clsx(
        "group relative border border-white/10 bg-[#0a0a0a] overflow-hidden rounded-[2rem]",
        "hover:border-white/20 transition-colors duration-500",
        service.colSpan
      )}
    >
      {/* 1. SPOTLIGHT EFFECT (Follows Mouse) */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-[2rem] opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              ${service.color}15,
              transparent 80%
            )
          `,
        }}
      />

      {/* 2. NOISE TEXTURE */}
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.05] pointer-events-none" />

      {/* 3. CARD CONTENT */}
      <div className="relative h-full p-8 flex flex-col justify-between z-10">
        
        {/* Top Section */}
        <div className="mb-8">
          <div className="flex items-start justify-between mb-6">
            <div 
              className="p-3 rounded-xl border bg-white/5 transition-colors duration-300 group-hover:bg-transparent"
              style={{ borderColor: `${service.color}30` }} // Low opacity border color
            >
              <Icon size={24} style={{ color: service.color }} />
            </div>
            
            <div className="flex flex-col items-end">
               <span className="text-xs font-mono text-gray-600 group-hover:text-white transition-colors">
                  SYS_MOD_{service.id}
               </span>
               <ArrowUpRight 
                  size={20} 
                  className="text-gray-600 mt-2 opacity-0 group-hover:opacity-100 group-hover:text-white transition-all duration-300 -translate-x-2 group-hover:translate-x-0" 
               />
            </div>
          </div>

          <div className="text-xs font-bold font-mono tracking-widest mb-2" style={{ color: service.color }}>
            {service.subtitle}
          </div>
          
          <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">
            {service.title}
          </h3>
          
          <p className="text-gray-400 leading-relaxed text-sm group-hover:text-gray-300 transition-colors">
            {service.description}
          </p>
        </div>

        {/* Bottom "Active" Indicator */}
        <div className="flex items-center gap-2 mt-auto">
          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
             <div className="h-full w-0 bg-white group-hover:w-full transition-all duration-700 ease-out" style={{ backgroundColor: service.color }} />
          </div>
          <div className="text-[10px] text-gray-600 font-mono uppercase group-hover:text-white transition-colors">
             Deploy
          </div>
        </div>

      </div>
    </motion.div>
  );
};

// --- MAIN GRID ---
export default function ServicesGrid() {
  return (
    <section className="bg-[#050505] py-32 px-6 relative">
      
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <div className="flex items-center gap-2 text-green-500 font-mono text-xs uppercase tracking-widest mb-4">
               <Zap size={14} /> Core Capabilities
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
              The <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-600">Engine</span> Room.
            </h2>
          </div>
          <p className="text-gray-400 max-w-sm text-sm leading-relaxed">
            We don't offer "packages." We install specific modules to fix specific bottlenecks in your revenue engine.
          </p>
        </div>

        {/* The Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}