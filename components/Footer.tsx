"use client";

import React from "react";
import { Terminal, Github, Twitter, Linkedin, Instagram, ArrowUpRight, Heart } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] border-t border-white/10 pt-20 pb-10 px-6">
      <div className="max-w-[1400px] mx-auto">
        
        {/* TOP SECTION: Grid Layout */}
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          
          {/* Col 1: Brand Identity */}
          <div className="col-span-1 md:col-span-1 space-y-6">
            <Link href="/" className="flex items-center gap-2 group cursor-pointer">
              <div className="p-2 bg-green-500/10 rounded-lg border border-green-500/20 group-hover:border-green-500/50 transition-colors">
                 <Terminal size={20} className="text-green-500" />
              </div>
              <span className="font-mono text-xl font-bold tracking-tighter text-white">
                LogicSpike<span className="text-green-500">.</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              We replace manual labor with digital logic. The commerce operating system for high-growth sellers.
            </p>
            <div className="flex gap-4">
              {[Twitter, Linkedin, Instagram, Github].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-green-500 hover:text-black transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Deployments (Services) */}
          <div>
            <h4 className="text-white font-bold mb-6 font-mono text-sm uppercase tracking-wider">Deployments</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link href="#" className="hover:text-green-500 transition-colors flex items-center gap-2">Next.js Storefronts</Link></li>
              <li><Link href="#" className="hover:text-green-500 transition-colors flex items-center gap-2">Mobile Apps (iOS/Android)</Link></li>
              <li><Link href="#" className="hover:text-green-500 transition-colors flex items-center gap-2">AI Voice Agents</Link></li>
              <li><Link href="#" className="hover:text-green-500 transition-colors flex items-center gap-2">Performance Ads</Link></li>
            </ul>
          </div>

          {/* Col 3: Company */}
          <div>
            <h4 className="text-white font-bold mb-6 font-mono text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link href="/exclusive" className="hover:text-yellow-500 transition-colors flex items-center gap-2">Seller Suite <span className="text-[10px] bg-yellow-500/10 text-yellow-500 px-1 rounded border border-yellow-500/20">VIP</span></Link></li>
              <li><Link href="#work" className="hover:text-green-500 transition-colors flex items-center gap-2">Case Studies</Link></li>
              <li><Link href="#process" className="hover:text-green-500 transition-colors flex items-center gap-2">Our Process</Link></li>
              <li><Link href="#contact" className="hover:text-green-500 transition-colors flex items-center gap-2">Book Strategy Call</Link></li>
            </ul>
          </div>

          {/* Col 4: Legal / Contact */}
          <div>
             <h4 className="text-white font-bold mb-6 font-mono text-sm uppercase tracking-wider">Legal Protocol</h4>
             <ul className="space-y-4 text-sm text-gray-400">
              <li><Link href="#" className="hover:text-green-500 transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-green-500 transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-green-500 transition-colors">Refund Policy</Link></li>
            </ul>
            <div className="mt-8">
               <div className="text-xs text-gray-500 font-mono mb-2">SERVER LOCATION</div>
               <div className="flex items-center gap-2 text-white text-sm font-bold">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  India (Asia-South1)
               </div>
            </div>
          </div>

        </div>

        {/* BOTTOM SECTION: Status Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="text-xs text-gray-600 font-mono">
            © {currentYear} LOGICSPIKE SYSTEMS. ALL RIGHTS RESERVED.
          </div>

          <div className="flex items-center gap-6">
             <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-900/10 border border-green-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                <span className="text-[10px] font-bold text-green-500 tracking-widest uppercase">System Operational</span>
             </div>
             <a href="mailto:hello@logicspike.in" className="text-xs text-gray-400 hover:text-white transition-colors flex items-center gap-1">
               hello@logicspike.in <ArrowUpRight size={12} />
             </a>
          </div>

        </div>
      </div>
    </footer>
  );
}