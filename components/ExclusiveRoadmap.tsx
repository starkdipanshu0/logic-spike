"use client";

import React from "react";
import { motion } from "framer-motion";
import { Globe, ShoppingBag, Smartphone, MessageCircle, Mail, Megaphone, Zap, Check } from "lucide-react";

const PHASES = [
  {
    phase: "PHASE 01",
    title: "Infrastructure Deployment",
    desc: "We build your owned assets first. No rent-seeking platforms. You own the code, the data, and the brand.",
    steps: [
      { icon: Globe, text: "High-Performance Website (Next.js)" },
      { icon: Smartphone, text: "Native Mobile App (Android & iOS)" },
      { icon: Zap, text: "Payment Gateway & Logistics Integration" }
    ]
  },
  {
    phase: "PHASE 02",
    title: "Marketplace Expansion",
    desc: "We don't just rely on your site. We force your products onto every major marketplace to capture existing traffic.",
    steps: [
      { icon: ShoppingBag, text: "Flipkart Seller Registration & Listing" },
      { icon: ShoppingBag, text: "Amazon & Meesho Store Setup" },
      { icon: Check, text: "ONDC Network Integration" }
    ]
  },
  {
    phase: "PHASE 03",
    title: "The Noise Engine",
    desc: "A business without traffic is dead. We turn on the faucet using organic content and paid acquisition.",
    steps: [
      { icon: Megaphone, text: "Social Media Content (Reels/Posts)" },
      { icon: Zap, text: "Meta & Google Ad Campaigns" },
      { icon: MessageCircle, text: "Influencer Outreach Protocol" }
    ]
  },
  {
    phase: "PHASE 04",
    title: "Retention & Automation",
    desc: "The money is in the repeat customers. We automate the follow-up so you never lose a lead.",
    steps: [
      { icon: MessageCircle, text: "WhatsApp Marketing & Newsletters" },
      { icon: Mail, text: "Email Drip Campaigns (Welcome/Cart Abandon)" },
      { icon: Zap, text: "AI Chatbot for 24/7 Support" }
    ]
  }
];

export default function ExclusiveRoadmap() {
  return (
    <div className="max-w-5xl mx-auto py-24 px-6">
      
      {/* Header */}
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 uppercase tracking-tight">
          The <span className="text-yellow-500">Execution</span> Roadmap.
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          We don't guess. We follow a strict 4-phase protocol to bring your business online and dominate the market.
        </p>
      </div>

      {/* The Timeline */}
      <div className="relative border-l-2 border-white/10 ml-4 md:ml-1/2 space-y-16">
        {PHASES.map((phase, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="relative pl-12 md:pl-0"
          >
            {/* Timeline Dot */}
            <div className="absolute top-0 left-[-9px] w-4 h-4 bg-yellow-500 rounded-full shadow-[0_0_15px_rgba(234,179,8,0.5)] z-10" />

            <div className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-8 hover:border-yellow-500/30 transition-colors">
              <div className="text-xs font-mono text-yellow-500 mb-2 tracking-widest">{phase.phase}</div>
              <h3 className="text-2xl font-bold text-white mb-4">{phase.title}</h3>
              <p className="text-gray-400 mb-8 max-w-xl">{phase.desc}</p>

              {/* Steps Grid */}
              <div className="grid md:grid-cols-3 gap-4">
                {phase.steps.map((step, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/5">
                    <step.icon className="text-gray-300 w-5 h-5" />
                    <span className="text-sm font-medium text-white">{step.text}</span>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>
        ))}
      </div>

    </div>
  );
}