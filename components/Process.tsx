"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Search, PenTool, Code2, Rocket, ArrowRight, Terminal, Cpu, ShieldCheck } from "lucide-react";
import Link from "next/link";
import clsx from "clsx";

const STEPS = [
  {
    id: "01",
    phase: "DIAGNOSTICS",
    title: "The Logic Audit",
    desc: "We plug into your business infrastructure. We analyze your tech stack, ad tracking pixel health, and operational leaks. We identify exactly where money is burning.",
    icon: Search,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20"
  },
  {
    id: "02",
    phase: "ARCHITECTURE",
    title: "Strategic Blueprint",
    desc: "We design the new system logic. No guesswork. You get a complete schema: Headless Next.js architecture, AI agent conversation flows, and the Ad scaling protocol.",
    icon: PenTool,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20"
  },
  {
    id: "03",
    phase: "DEPLOYMENT",
    title: "The Build Phase",
    desc: "Our engineers execute the code. We build the storefront, train the AI models on your inventory data, and rigorous testing environments before going live.",
    icon: Code2,
    color: "text-green-500",
    bg: "bg-green-500/10",
    border: "border-green-500/20"
  },
  {
    id: "04",
    phase: "DOMINANCE",
    title: "Scale & Optimize",
    desc: "The system goes live. We monitor the dashboard, optimize ROAS using generative creatives, and iterate the logic based on real-time customer data.",
    icon: Rocket,
    color: "text-orange-500",
    bg: "bg-orange-500/10",
    border: "border-orange-500/20"
  }
];

// --- COMPONENT: STICKY SIDEBAR ---
const Sidebar = ({ activeStep }: { activeStep: number }) => {
  return (
    <div className="hidden lg:flex flex-col justify-between h-[400px] sticky top-32">
      <div>
        <div className="flex items-center gap-2 text-xs font-mono text-gray-500 mb-2">
          <Terminal size={12} /> PROCESS_THREAD
        </div>
        <div className="text-6xl font-black text-white tracking-tighter tabular-nums">
           0{activeStep + 1}
        </div>
        <div className="text-xl font-bold text-green-500 mt-2 tracking-widest uppercase">
          {STEPS[activeStep].phase}
        </div>
      </div>

      {/* Progress Dots */}
      <div className="space-y-4">
        {STEPS.map((_, i) => (
          <div key={i} className="flex items-center gap-4 transition-all duration-300">
             <div className={clsx(
                "h-px transition-all duration-500",
                i === activeStep ? "w-12 bg-green-500" : "w-4 bg-gray-800"
             )} />
             <span className={clsx(
                "text-xs font-mono transition-colors duration-300",
                i === activeStep ? "text-white" : "text-gray-800"
             )}>
                STEP_0{i+1}
             </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- MAIN COMPONENT ---
export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  // Scroll detection to change the active number
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll(".process-card");
      sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        if (rect.top >= 0 && rect.top <= window.innerHeight / 2) {
          setActiveStep(index);
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="process" className="bg-[#050505] py-32 px-6 relative border-t border-white/5">
      
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-green-900/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-24 max-w-2xl">
           <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-none">
             EXECUTION <br/>
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-700">PIPELINE.</span>
           </h2>
           <p className="text-gray-400 text-lg">
             We don't "freelance." We follow a military-grade deployment protocol to ensure your system succeeds.
           </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 relative">
           
           {/* LEFT COL: STICKY INDICATOR (Cols 1-4) */}
           <div className="lg:col-span-4 relative">
              <Sidebar activeStep={activeStep} />
           </div>

           {/* RIGHT COL: SCROLLING CARDS (Cols 5-12) */}
           <div className="lg:col-span-8 space-y-32 pb-32">
              {STEPS.map((step, index) => (
                 <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="process-card group relative"
                 >
                    {/* The Card */}
                    <div className="bg-[#0a0a0a] border border-white/10 p-8 md:p-12 rounded-[32px] hover:border-green-500/30 transition-colors duration-500 relative overflow-hidden">
                       
                       {/* Background Glow on Hover */}
                       <div className={`absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />
                       
                       {/* Mobile Phase Label (Visible only on mobile) */}
                       <div className="lg:hidden text-xs font-mono text-green-500 mb-4 uppercase tracking-widest font-bold">
                          0{index+1} / {step.phase}
                       </div>

                       <div className="flex items-start justify-between mb-8">
                          <div className={`p-4 rounded-2xl ${step.bg} ${step.color} border ${step.border}`}>
                             <step.icon size={32} />
                          </div>
                          <Cpu className="text-gray-800 group-hover:text-green-500/50 transition-colors" size={48} />
                       </div>

                       <h3 className="text-3xl font-bold text-white mb-4">
                          {step.title}
                       </h3>
                       <p className="text-gray-400 text-lg leading-relaxed">
                          {step.desc}
                       </p>

                       {/* Tech Decor */}
                       <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-between text-xs font-mono text-gray-600">
                          <span>STATUS: READY</span>
                          <span className="group-hover:text-green-500 transition-colors">INIT_SEQ_{index + 10}</span>
                       </div>
                    </div>

                    {/* Connecting Line (Visual only) */}
                    {index !== STEPS.length - 1 && (
                       <div className="absolute left-12 -bottom-32 w-px h-32 bg-gradient-to-b from-white/10 to-transparent hidden lg:block" />
                    )}

                 </motion.div>
              ))}

              {/* Final CTA in the stream */}
              <div className="pt-12">
                 <Link href="#contact">
                    <button className="group flex items-center gap-4 text-2xl font-bold text-white hover:text-green-500 transition-colors">
                       <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-green-500 group-hover:text-black group-hover:border-green-500 transition-all duration-300">
                          <ArrowRight size={24} className="-rotate-45 group-hover:rotate-0 transition-transform" />
                       </div>
                       Initialize Project
                    </button>
                 </Link>
              </div>
           </div>

        </div>

      </div>
    </section>
  );
}