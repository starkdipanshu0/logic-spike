"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, TrendingUp, Cpu, Globe, Activity, CheckCircle2 } from "lucide-react";

// --- DATA ---
const PROJECTS = [
  {
    id: "01",
    client: "Velocity Fashion",
    title: "AI-Driven Ad Scaling",
    description: "Replaced manual creative testing with Generative AI models. Trained Flux.1 LoRA on brand aesthetic to generate 50+ ad variations daily.",
    stats: [
      { label: "ROAS", value: "4.2x" },
      { label: "Cost Redux", value: "-90%" }
    ],
    tags: ["Meta Ads", "Gen AI", "n8n"],
    color: "#7000FF", // Purple
    icon: TrendingUp,
    status: "Optimized"
  },
  {
    id: "02",
    client: "Echo Electronics",
    title: "Automated Verification",
    description: "Built a custom Vapi.ai Voice Agent that calls customers instantly to confirm orders. Fake orders are cancelled automatically.",
    stats: [
      { label: "RTO Drop", value: "35%" },
      { label: "Calls/Day", value: "500+" }
    ],
    tags: ["Voice AI", "Python", "Automation"],
    color: "#22c55e", // Green
    icon: Cpu,
    status: "Active"
  },
  {
    id: "03",
    client: "Nexus Home",
    title: "Headless Commerce",
    description: "Migrated from WooCommerce to a custom Next.js + Medusa architecture. Achieved perfect Google Web Vital scores.",
    stats: [
      { label: "Load Time", value: "0.4s" },
      { label: "Conversion", value: "+22%" }
    ],
    tags: ["Next.js", "Medusa", "Flutter"],
    color: "#3b82f6", // Blue
    icon: Globe,
    status: "Deployed"
  }
];

// --- COMPONENT: LASER SCANNER EFFECT ---
const LaserScanner = ({ color }: { color: string }) => (
  <motion.div
    animate={{ top: ["0%", "100%", "0%"] }}
    transition={{ duration: 4, ease: "linear", repeat: Infinity }}
    className="absolute left-0 w-full h-[2px] z-20 pointer-events-none opacity-70"
    style={{
      background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
      boxShadow: `0 0 15px ${color}`
    }}
  />
);

// --- COMPONENT: INDIVIDUAL CARD ---
const Card = ({ project, index, range, targetScale }: any) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'start start']
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.3, 1]);
  const scale = useTransform(scrollYProgress, range, [1, targetScale]);
  
  // Calculate top offset for the "Stack" effect
  const topOffset = `calc(10vh + ${index * 40}px)`;

  return (
    <div ref={container} className="h-screen flex items-start justify-center sticky top-0 pt-12">
      <motion.div 
        style={{ scale, top: topOffset }} 
        className="relative flex flex-col w-[95vw] md:w-[1100px] h-[65vh] md:h-[600px] rounded-[32px] p-1 border border-white/10 overflow-hidden transform-gpu bg-[#0a0a0a]"
      >
        {/* Double Border Container */}
        <div className="relative w-full h-full bg-[#050505] rounded-[28px] overflow-hidden p-6 md:p-12 flex flex-col md:flex-row gap-12">
          
          {/* NOISE TEXTURE */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
               style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
          />
          
          {/* AMBIENT GLOW */}
          <div 
             className="absolute -top-32 -right-32 w-96 h-96 blur-[120px] opacity-20 pointer-events-none"
             style={{ background: project.color }}
          />

          {/* --- LEFT SIDE: CONTENT --- */}
          <div className="flex flex-col justify-between flex-1 z-10 relative">
            <div>
              {/* Header Badge */}
              <div className="flex items-center gap-3 mb-8">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-300 uppercase tracking-widest">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_#22c55e]"/>
                  {project.status}
                </div>
                <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent"/>
              </div>

              {/* Title & Desc */}
              <div className="mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-500 font-mono mb-2">
                   <project.icon size={14} style={{ color: project.color }} />
                   <span>LOG_ID_{project.id}</span>
                </div>
                <h3 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                  {project.title}
                </h3>
              </div>
              
              <p className="text-gray-400 text-lg leading-relaxed max-w-md border-l-2 border-white/5 pl-4">
                {project.description}
              </p>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 gap-4 pt-8">
              {project.stats.map((stat: any, i: number) => (
                <div key={i} className="bg-white/[0.02] p-4 rounded-xl border border-white/5 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                     <ArrowUpRight size={12} className="text-gray-500"/>
                  </div>
                  <div className="text-3xl font-bold text-white font-mono mb-1">{stat.value}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest font-bold">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-6">
              {project.tags.map((tag: string) => (
                <span key={tag} className="px-3 py-1 text-[10px] uppercase tracking-wider font-bold text-gray-500 border border-white/10 rounded-md bg-white/[0.01]">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* --- RIGHT SIDE: VISUAL SCANNER --- */}
          <div className="flex-1 relative rounded-2xl overflow-hidden border border-white/10 bg-black group">
             
             {/* The Laser Effect */}
             <LaserScanner color={project.color} />
             
             {/* The Image Area */}
             <motion.div 
               style={{ scale: imageScale }} 
               className="absolute inset-0 bg-grid-pattern opacity-40"
             >
                {/* Visual Pattern */}
                <div className="w-full h-full" 
                     style={{ 
                       backgroundImage: `radial-gradient(${project.color} 2px, transparent 2px)`, 
                       backgroundSize: '30px 30px' 
                     }} 
                />
             </motion.div>

             {/* Overlay Info Card */}
             <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="p-4 bg-[#0a0a0a]/90 backdrop-blur-xl border border-white/10 rounded-xl flex items-center justify-between shadow-2xl">
                   <div className="flex items-center gap-4">
                      <div className="p-2 bg-white/5 rounded-lg border border-white/5">
                        <CheckCircle2 size={20} className="text-white" />
                      </div>
                      <div>
                         <div className="text-sm font-bold text-white">{project.client}</div>
                         <div className="text-[10px] text-gray-500 uppercase tracking-wider">Deployment Successful</div>
                      </div>
                   </div>
                   <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-black hover:scale-110 transition-transform">
                      <ArrowUpRight size={18} />
                   </button>
                </div>
             </div>
          </div>

        </div>
      </motion.div>
    </div>
  )
}

// --- MAIN COMPONENT ---
export default function FeaturedWork() {
  const container = useRef(null);
  
  return (
    <section ref={container} id="work" className="bg-[#050505] relative pt-32 pb-32">
      
      {/* HEADER */}
      <div className="max-w-7xl mx-auto px-6 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-4 text-green-500 font-mono text-sm uppercase tracking-widest font-bold">
             <Activity size={16} /> Deployment Archive
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white max-w-2xl leading-tight">
            SYSTEMS <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">OPERATIONAL.</span>
          </h2>
        </div>
        <div className="text-right hidden md:block">
           <div className="text-3xl font-black text-white">₹50Cr+</div>
           <div className="text-sm text-gray-500 font-mono uppercase tracking-widest">Revenue Generated</div>
        </div>
      </div>

      {/* CARD STACK LOOP */}
      <div>
        {PROJECTS.map((project, i) => {
          // Adjust scale so cards stack nicely
          const targetScale = 1 - ( (PROJECTS.length - i) * 0.05 );
          return <Card key={i} index={i} project={project} range={[i * 0.25, 1]} targetScale={targetScale}/>
        })}
      </div>

    </section>
  );
}