"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Menu, X, Crown, ArrowRight, Terminal } from "lucide-react";
import clsx from "clsx";

// --- CONFIGURATION ---
const NAV_LINKS = [
  { name: "Services", href: "#services" },
  { name: "Work", href: "#work" },
  { name: "Process", href: "#process" },
  { name: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={clsx(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
          isScrolled 
            ? "bg-[#050505]/80 backdrop-blur-xl border-white/10 py-4" 
            : "bg-transparent border-transparent py-6"
        )}
      >
        <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between">
          
          {/* --- LOGO --- */}
          <Link href="/" className="flex items-center gap-2 group cursor-pointer z-50">
            <div className="p-2 bg-green-500/10 rounded-lg border border-green-500/20 group-hover:border-green-500/50 transition-colors">
               <Terminal size={20} className="text-green-500" />
            </div>
            <span className="font-mono text-xl font-bold tracking-tighter text-white">
              LogicSpike<span className="text-green-500">.</span>
            </span>
          </Link>

          {/* --- DESKTOP NAVIGATION --- */}
          <div className="hidden md:flex items-center gap-8">
            {/* Standard Links */}
            <div className="flex gap-6 text-sm font-medium text-gray-400">
              {NAV_LINKS.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  className="hover:text-white transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-500 transition-all group-hover:w-full" />
                </Link>
              ))}
            </div>

            {/* Separator */}
            <div className="h-6 w-px bg-white/10" />

            {/* Exclusive Link (Gold) */}
            <Link 
              href="/exclusive" 
              className="flex items-center gap-2 text-sm font-bold text-yellow-500 hover:text-yellow-400 transition-colors"
            >
              <Crown size={14} /> Seller Suite
            </Link>

            {/* CTA Button */}
            <Link href="#contact">
              <button className="px-5 py-2.5 bg-white text-black text-xs font-bold uppercase tracking-wider rounded-lg hover:bg-green-500 hover:text-black transition-all duration-300">
                Book Demo
              </button>
            </Link>
          </div>

          {/* --- MOBILE MENU TOGGLE --- */}
          <button 
            className="md:hidden z-50 p-2 text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </motion.nav>

      {/* --- MOBILE FULLSCREEN MENU --- */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-[#050505] flex flex-col items-center justify-center space-y-8"
          >
            {/* Mobile Links */}
            {NAV_LINKS.map((link) => (
              <Link 
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-3xl font-bold text-white hover:text-green-500 transition-colors"
              >
                {link.name}
              </Link>
            ))}

            <Link 
              href="/exclusive"
              onClick={() => setMobileMenuOpen(false)}
              className="text-2xl font-bold text-yellow-500 flex items-center gap-2 mt-4"
            >
              <Crown size={24} /> Seller Suite
            </Link>

            <Link href="#contact" onClick={() => setMobileMenuOpen(false)}>
              <button className="mt-8 px-8 py-4 bg-white text-black font-bold text-lg rounded-xl flex items-center gap-2">
                Start Project <ArrowRight size={20} />
              </button>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}