"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, MessageSquare } from "lucide-react";
import clsx from "clsx";

const FAQS = [
  {
    question: "Why LogicSpike instead of a Freelancer?",
    answer: "Freelancers execute tasks. We build systems. A freelancer builds you a website and leaves. We deploy a 'Commerce Operating System' including AI agents, automated marketing, and a headless storefront that scales as you grow."
  },
  {
    question: "Why Next.js? Isn't Shopify enough?",
    answer: "Shopify is great for starting, but slow for scaling. We build 'Headless'—using Shopify/Medusa only for the backend, but Next.js for the frontend. This gives you sub-100ms load times, which Google loves and directly increases conversion rates."
  },
  {
    question: "Do you guarantee results?",
    answer: "We guarantee the architecture. For marketing, we work on a 'performance-first' basis. We don't lock you into 12-month contracts. Our AI agents and ad campaigns are optimized weekly based on real-time ROAS data."
  },
  {
    question: "How fast can you deploy?",
    answer: "Our 'MVP Store' protocol takes 2-3 weeks. Full 'Growth OS' implementation (including custom AI model training) takes 4-6 weeks. We move fast because we use pre-built logic libraries, not templates."
  },
  {
    question: "What is an 'AI Agent' exactly?",
    answer: "It is not a chatbot. It is a voice-enabled worker. It can call your customers to verify COD orders, answer support tickets on WhatsApp, and even email leads. It works 24/7 and costs a fraction of a human team."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#050505] py-24 px-6 relative overflow-hidden">
      
      {/* Decorative Elements */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-32 bg-gradient-to-b from-transparent via-green-500 to-transparent opacity-50"></div>

      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-green-500 font-mono text-sm mb-4">
              <MessageSquare size={16} /> FAQ_PROTOCOL
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              Common <span className="text-gray-600">Queries</span>.
            </h2>
          </div>
          <p className="text-gray-400 max-w-xs text-sm">
            Everything you need to know about our engineering and engagement process.
          </p>
        </div>

        {/* The Accordion */}
        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={clsx(
                  "border rounded-2xl overflow-hidden transition-all duration-300",
                  isOpen 
                    ? "bg-white/[0.03] border-green-500/30 shadow-[0_0_30px_-10px_rgba(34,197,94,0.1)]" 
                    : "bg-transparent border-white/5 hover:border-white/10"
                )}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-6 md:p-8 text-left"
                >
                  <span className={clsx("text-lg md:text-xl font-medium transition-colors", isOpen ? "text-white" : "text-gray-400")}>
                    {faq.question}
                  </span>
                  <div className={clsx(
                    "p-2 rounded-full border transition-all duration-300",
                    isOpen ? "bg-green-500 text-black border-green-500" : "bg-transparent text-gray-500 border-white/10"
                  )}>
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 md:px-8 pb-8 text-gray-400 leading-relaxed border-t border-white/5 pt-6">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}