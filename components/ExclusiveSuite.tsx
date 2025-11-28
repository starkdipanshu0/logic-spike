"use client";

import React from "react";
import { motion } from "framer-motion";
import { Crown, ArrowRight, ShoppingBag, Globe, Smartphone, Megaphone, Zap, BarChart4 } from "lucide-react";
import Link from "next/link";

export default function ExclusiveSuite() {
  return (
    <section className="bg-[#050505] py-24 px-6 relative overflow-hidden">

      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-yellow-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-500/10 border border-yellow-500/20 rounded-full text-yellow-500 font-bold tracking-widest text-xs uppercase mb-6">
            <Crown size={14} /> The All-In-One Protocol
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase italic tracking-tighter leading-tight">
            We Don't Just Build.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 to-yellow-600">We Conquer.</span>
          </h2>
        </div>

        {/* THE MAIN DASHBOARD CARD */}
        <div className="relative bg-[#0a0a0a] rounded-[40px] border border-white/10 overflow-hidden shadow-2xl">
          {/* Gold Top Border */}
          <div className="h-1 w-full bg-gradient-to-r from-yellow-700 via-yellow-400 to-yellow-700" />

          <div className="grid lg:grid-cols-12 min-h-[600px]">

            {/* LEFT: The "Engine" (Features) - Spans 7 cols */}
            <div className="lg:col-span-7 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-white/10 relative">
              <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                <span className="w-2 h-8 bg-yellow-500 rounded-sm"></span>
                The Infrastructure
              </h3>

              {/* The 2x2 Grid of Power */}
              <div className="grid sm:grid-cols-2 gap-6">

                {/* Module 1: The Core */}
                <div className="bg-white/5 rounded-2xl p-6 border border-white/5 hover:border-yellow-500/30 transition-colors group">
                  <div className="w-10 h-10 bg-blue-500/20 text-blue-400 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Globe size={20} />
                  </div>
                  <h4 className="text-white font-bold mb-2">Omni-Channel Store</h4>
                  <ul className="text-sm text-gray-400 space-y-2">
                    <li className="flex gap-2"><span className="text-blue-500">✓</span> Next.js Website</li>
                    <li className="flex gap-2"><span className="text-blue-500">✓</span> iOS & Android App</li>
                    <li className="flex gap-2"><span className="text-blue-500">✓</span> Payment Gateway</li>
                  </ul>
                </div>

                {/* Module 2: The Marketplaces */}
                <div className="bg-white/5 rounded-2xl p-6 border border-white/5 hover:border-yellow-500/30 transition-colors group">
                  <div className="w-10 h-10 bg-orange-500/20 text-orange-400 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <ShoppingBag size={20} />
                  </div>
                  <h4 className="text-white font-bold mb-2">Marketplace Sync</h4>
                  <ul className="text-sm text-gray-400 space-y-2">
                    <li className="flex gap-2"><span className="text-orange-500">✓</span> Flipkart Registration</li>
                    <li className="flex gap-2"><span className="text-orange-500">✓</span> Amazon Listing</li>
                    <li className="flex gap-2"><span className="text-orange-500">✓</span> ONDC Integration</li>
                  </ul>
                </div>

                {/* Module 3: The Traffic */}
                <div className="bg-white/5 rounded-2xl p-6 border border-white/5 hover:border-yellow-500/30 transition-colors group">
                  <div className="w-10 h-10 bg-purple-500/20 text-purple-400 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Megaphone size={20} />
                  </div>
                  <h4 className="text-white font-bold mb-2">Traffic Injection</h4>
                  <ul className="text-sm text-gray-400 space-y-2">
                    <li className="flex gap-2"><span className="text-purple-500">✓</span> Meta & Google Ads</li>
                    <li className="flex gap-2"><span className="text-purple-500">✓</span> Social Content Creation</li>
                    <li className="flex gap-2"><span className="text-purple-500">✓</span> Influencer Outreach</li>
                  </ul>
                </div>

                {/* Module 4: The Automation */}
                <div className="bg-white/5 rounded-2xl p-6 border border-white/5 hover:border-yellow-500/30 transition-colors group">
                  <div className="w-10 h-10 bg-green-500/20 text-green-400 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Zap size={20} />
                  </div>
                  <h4 className="text-white font-bold mb-2">Auto-Pilot Ops</h4>
                  <ul className="text-sm text-gray-400 space-y-2">
                    <li className="flex gap-2"><span className="text-green-500">✓</span> WhatsApp Automation</li>
                    <li className="flex gap-2"><span className="text-green-500">✓</span> Voice Call Agents</li>
                    <li className="flex gap-2"><span className="text-green-500">✓</span> Review Management</li>
                  </ul>
                </div>

              </div>
            </div>

            {/* RIGHT: The "Results" - Spans 5 cols */}
            <div className="lg:col-span-5 relative bg-gradient-to-br from-[#111] to-black p-10 flex flex-col justify-between">

              {/* Decorative Noise */}
              <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 pointer-events-none" />

              <div>
                <p className="text-gray-500 text-xs font-mono uppercase tracking-widest mb-4">Project Outcome</p>
                <div className="text-5xl font-black text-white leading-none mb-2">
                  14 DAYS
                </div>
                <div className="text-yellow-500 text-lg font-bold">To Market Dominance</div>
              </div>

              {/* The "Graph" Visual */}
              <div className="relative my-10 p-6 bg-white/5 rounded-2xl border border-white/10">
                <div className="flex justify-between items-end mb-4">
                  <div className="text-sm text-gray-400">Projected Revenue</div>
                  <div className="text-green-400 font-bold flex items-center gap-1">
                    <BarChart4 size={16} /> +450%
                  </div>
                </div>
                {/* Animated Bars */}
                <div className="flex items-end gap-2 h-24">
                  {[20, 35, 30, 50, 45, 70, 60, 90, 100].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${h}%` }}
                      transition={{ delay: i * 0.1, duration: 0.5 }}
                      className="flex-1 bg-yellow-500 rounded-t-sm opacity-80"
                    />
                  ))}
                </div>
              </div>

              <Link href="/exclusive">
                <button className="px-8 py-4 bg-gradient-to-r from-yellow-600 to-yellow-500 text-black font-black uppercase tracking-wider rounded-xl hover:scale-105 transition-transform flex items-center gap-3 shadow-[0_0_20px_rgba(234,179,8,0.4)]">
                  View The Protocol <ArrowRight size={16} />
                </button>
              </Link>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}