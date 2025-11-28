"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, Copy } from "lucide-react";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSent(true);
  };

  return (
    <section id="contact" className="bg-[#050505] py-24 px-6 relative border-t border-white/5">
      
      <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-20">
        
        {/* LEFT: THE HOOK */}
        <div>
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-8 leading-[0.9]">
            LET'S TALK <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">LOGIC.</span>
          </h2>
          
          <p className="text-gray-400 text-lg mb-12 max-w-sm">
            You have a bottleneck. We have the architecture. 
            Fill out the details to open a direct line to our engineers.
          </p>

          <div className="space-y-6">
             <div className="group cursor-pointer">
                <div className="text-xs font-mono text-gray-600 uppercase tracking-widest mb-1">Direct Line</div>
                <div className="text-white text-xl font-medium flex items-center gap-3 hover:text-green-500 transition-colors">
                   +91 98765 43210 
                   <Copy size={14} className="opacity-0 group-hover:opacity-100 transition-opacity"/>
                </div>
             </div>
             
             <div className="group cursor-pointer">
                <div className="text-xs font-mono text-gray-600 uppercase tracking-widest mb-1">Uplink</div>
                <div className="text-white text-xl font-medium flex items-center gap-3 hover:text-green-500 transition-colors">
                   hello@logicspike.in
                   <Copy size={14} className="opacity-0 group-hover:opacity-100 transition-opacity"/>
                </div>
             </div>
          </div>
        </div>

        {/* RIGHT: THE MINIMAL FORM */}
        <div className="relative">
          <AnimatePresence mode="wait">
            {!isSent ? (
              <motion.form 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-12"
              >
                {/* Input 1: Name */}
                <div className="relative group">
                  <input 
                    required
                    type="text" 
                    placeholder=" " 
                    className="peer w-full bg-transparent border-b border-white/20 py-4 text-white text-xl focus:outline-none focus:border-green-500 transition-colors"
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                  />
                  <label className="absolute left-0 top-4 text-gray-500 text-lg transition-all peer-focus:-top-6 peer-focus:text-xs peer-focus:text-green-500 peer-not-placeholder-shown:-top-6 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-gray-500 pointer-events-none font-mono">
                    IDENTIFIER (NAME)
                  </label>
                </div>

                {/* Input 2: Email */}
                <div className="relative group">
                  <input 
                    required
                    type="email" 
                    placeholder=" " 
                    className="peer w-full bg-transparent border-b border-white/20 py-4 text-white text-xl focus:outline-none focus:border-green-500 transition-colors"
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                  />
                  <label className="absolute left-0 top-4 text-gray-500 text-lg transition-all peer-focus:-top-6 peer-focus:text-xs peer-focus:text-green-500 peer-not-placeholder-shown:-top-6 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-gray-500 pointer-events-none font-mono">
                    EMAIL ADDRESS
                  </label>
                </div>

                {/* Input 3: Phone */}
                <div className="relative group">
                  <input 
                    required
                    type="tel" 
                    placeholder=" " 
                    className="peer w-full bg-transparent border-b border-white/20 py-4 text-white text-xl focus:outline-none focus:border-green-500 transition-colors"
                    value={formState.phone}
                    onChange={(e) => setFormState({...formState, phone: e.target.value})}
                  />
                  <label className="absolute left-0 top-4 text-gray-500 text-lg transition-all peer-focus:-top-6 peer-focus:text-xs peer-focus:text-green-500 peer-not-placeholder-shown:-top-6 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-gray-500 pointer-events-none font-mono">
                    PHONE NUMBER
                  </label>
                </div>

                {/* Input 4: Description */}
                <div className="relative group">
                  <textarea 
                    required
                    rows={1}
                    placeholder=" " 
                    className="peer w-full bg-transparent border-b border-white/20 py-4 text-white text-xl focus:outline-none focus:border-green-500 transition-colors resize-none min-h-[60px]"
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                  />
                  <label className="absolute left-0 top-4 text-gray-500 text-lg transition-all peer-focus:-top-6 peer-focus:text-xs peer-focus:text-green-500 peer-not-placeholder-shown:-top-6 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-gray-500 pointer-events-none font-mono">
                    MISSION BRIEF (DESCRIPTION)
                  </label>
                </div>

                <div className="pt-8">
                  <button 
                    disabled={isSubmitting}
                    className="group flex items-center gap-4 text-2xl font-bold text-white hover:text-green-500 transition-colors disabled:opacity-50"
                  >
                    {isSubmitting ? "TRANSMITTING..." : "SEND TRANSMISSION"}
                    <span className="p-3 bg-white text-black rounded-full group-hover:bg-green-500 transition-colors">
                      <ArrowRight size={24} className="group-hover:-rotate-45 transition-transform duration-300"/>
                    </span>
                  </button>
                </div>

              </motion.form>
            ) : (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="h-full flex flex-col justify-center"
              >
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-8">
                   <Check className="text-black" size={32} />
                </div>
                <h3 className="text-4xl font-bold text-white mb-4">Signal Received.</h3>
                <p className="text-gray-400 text-xl max-w-md">
                   Our team is reviewing your brief. We will contact you at <span className="text-white">{formState.email}</span> shortly.
                </p>
                <button 
                  onClick={() => setIsSent(false)} 
                  className="mt-12 text-sm font-mono text-gray-500 hover:text-green-500 underline uppercase tracking-widest"
                >
                  New Transmission
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}