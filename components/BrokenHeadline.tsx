"use client";

import React from "react";
import { motion } from "framer-motion";

export default function BrokenHeadline() {
  return (
    <section className="bg-[#050505] text-white py-32 px-6 overflow-hidden">
      <div className="max-w-4xl mx-auto text-center">
        
        {/* TOP LINE */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-black mb-2 tracking-tighter"
        >
          THE AGENCY MODEL IS
        </motion.h2>

        {/* THE SHATTERED TEXT COMPONENT */}
        <div className="relative inline-block my-4">
          
          {/* 1. TOP HALF (Shifts Up & Left) */}
          <motion.div
            initial={{ x: 0, y: 0 }}
            whileInView={{ x: -4, y: -4 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
            className="relative z-10"
            style={{ clipPath: "polygon(0 0, 100% 0, 100% 55%, 0 45%)" }} // Angled cut
          >
            <h2 className="text-7xl md:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-600 to-red-800">
              BROKEN.
            </h2>
          </motion.div>

          {/* 2. BOTTOM HALF (Shifts Down & Right) */}
          <motion.div
            initial={{ x: 0, y: 0 }}
            whileInView={{ x: 4, y: 4 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
            className="absolute top-0 left-0 z-10"
            style={{ clipPath: "polygon(0 45%, 100% 55%, 100% 100%, 0 100%)" }} // Angled cut
          >
            <h2 className="text-7xl md:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-red-800 to-black">
              BROKEN.
            </h2>
          </motion.div>

          {/* 3. THE "CRACK" LINE (Visual jagged beam) */}
          <motion.div 
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1.2, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.1 }}
            className="absolute top-1/2 left-0 w-full h-[2px] bg-red-500 z-20"
            style={{ 
                transform: "rotate(-2deg) translateY(-50%)",
                boxShadow: "0 0 20px rgba(239, 68, 68, 0.8)"
            }}
          />

          {/* 4. GLITCH PARTICLES (Decorations) */}
          <div className="absolute -left-8 top-0 text-red-600 font-mono text-xs animate-pulse opacity-50">ERROR_404</div>
          <div className="absolute -right-8 bottom-0 text-red-600 font-mono text-xs animate-pulse opacity-50">SYS_FAIL</div>

        </div>

        {/* SUBTEXT */}
        <p className="text-gray-400 text-lg md:text-xl font-medium max-w-2xl mx-auto mt-12">
          Stop hiring humans to do a robot's job. We replace manual "grunt work" with
          automated logic that scales infinitely.
        </p>

      </div>
    </section>
  );
}