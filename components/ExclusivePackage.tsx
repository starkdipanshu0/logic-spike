"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Crown, ArrowRight, Zap, Smartphone, Globe } from "lucide-react";

export default function ExclusivePackage() {
  return (
    <section className="bg-[#050505] py-32 px-6 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-full bg-yellow-500/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Aggressive Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-500/10 border border-yellow-500/20 rounded-full text-yellow-500 font-bold tracking-widest text-xs uppercase mb-6">
            <Crown size={14} /> Only for Serious Sellers
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase italic tracking-tighter">
            Total Market <span className="text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 to-yellow-600">Dominance</span>.
          </h2>
          <p className="text-gray-400 mt-6 text-lg max-w-xl mx-auto">
            Stop playing small. We don't just build websites. We deploy a complete military-grade infrastructure for your business.
          </p>
        </div>

        {/* THE BLACK BOX CARD */}
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="relative max-w-5xl mx-auto bg-[#0a0a0a] rounded-[40px] border border-white/10 overflow-hidden shadow-2xl shadow-yellow-900/10"
        >
          {/* Gold Top Border */}
          <div className="h-2 w-full bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600" />

          <div className="grid lg:grid-cols-2">
            
            {/* LEFT: The Offer List */}
            <div className="p-10 md:p-14 flex flex-col justify-center">
              <h3 className="text-3xl font-bold text-white mb-2">The Seller Suite</h3>
              <p className="text-gray-500 mb-8">One package. Zero headaches. 100% Ownership.</p>

              <div className="space-y-6">
                {[
                  { icon: Globe, title: "High-Speed Storefront", sub: "Next.js Architecture. Loads instantly." },
                  { icon: Smartphone, title: "Native Mobile App", sub: "iOS & Android. Push notifications included." },
                  { icon: Zap, title: "AI Sales Agent", sub: "Auto-confirms COD orders via Voice Call." },
                  { icon: Crown, title: "Ad Campaign Launch", sub: "We set up your Meta/Google ads to scale." }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="p-3 bg-white/5 rounded-xl text-yellow-500 border border-white/5">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-lg">{item.title}</h4>
                      <p className="text-gray-500 text-sm">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: The "Outcome" Visual */}
            <div className="relative bg-white/[0.02] border-l border-white/5 p-10 md:p-14 flex flex-col items-center justify-center text-center">
              
              <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10" />
              
              <div className="relative z-10">
                <p className="text-gray-400 text-sm font-mono mb-4 tracking-widest uppercase">Your Result</p>
                <div className="text-7xl font-black text-white mb-2 tracking-tighter">
                  Online
                </div>
                <div className="text-xl text-yellow-500 font-bold mb-10">
                  IN 14 DAYS OR LESS
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-sm text-gray-400 justify-center">
                    <Check className="text-green-500" size={16} /> No coding required
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-400 justify-center">
                    <Check className="text-green-500" size={16} /> No hiring marketers
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-400 justify-center">
                    <Check className="text-green-500" size={16} /> No monthly tech fees
                  </div>
                </div>

                <button className="mt-10 w-full py-5 bg-white text-black font-black text-lg uppercase tracking-wider rounded-xl hover:scale-[1.02] transition-transform flex items-center justify-center gap-3 group">
                  Claim Dominance <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
                <p className="mt-4 text-xs text-gray-600">Limited slots available for Q1.</p>
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}