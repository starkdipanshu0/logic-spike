import React from "react";
import { CheckCircle2, ShieldCheck, Crown } from "lucide-react";
import Navbar from "@/components/Navbar";
import ExclusiveRoadmap from "@/components/ExclusiveRoadmap";
import Contact from "@/components/Contact";
import ExclusiveApplication from "@/components/ExclusiveApplication";

export default function ExclusivePage() {
    return (
        <main className="bg-[#050505] min-h-screen selection:bg-yellow-500/30">
            <Navbar />

            {/* 1. AGGRESSIVE HERO SECTION */}
            <section className="relative pt-40 pb-20 px-6 overflow-hidden">
                {/* Gold Glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-yellow-600/10 blur-[120px] rounded-full pointer-events-none" />

                <div className="relative z-10 max-w-5xl mx-auto text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-900/20 border border-yellow-500/30 rounded-full text-yellow-500 font-bold uppercase tracking-widest text-xs mb-8">
                        <Crown size={14} /> The Seller's Suite
                    </div>

                    <h1 className="text-5xl md:text-8xl font-black text-white uppercase tracking-tighter leading-[0.9] mb-8">
                        We Build The <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 to-yellow-600">Whole Empire.</span>
                    </h1>

                    <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed mb-12">
                        You don't need a "web developer" and a "marketing guy" and an "app agency."
                        You need <strong className="text-white">One Partner</strong> who does it all.
                        From Website to Flipkart, WhatsApp to AI. We handle everything.
                    </p>

                    <button
                        suppressHydrationWarning
                        className="px-10 py-5 bg-yellow-500 text-black font-black text-lg rounded-xl hover:scale-105 transition-transform shadow-[0_0_30px_rgba(234,179,8,0.3)]"
                    >
                        Start The Process
                    </button>
                </div>
            </section>

            {/* 2. THE ROADMAP */}
            <ExclusiveRoadmap />

            {/* 3. THE "WHY US" LIST */}
            <section className="py-24 bg-[#0a0a0a] border-y border-white/5">
                <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h3 className="text-3xl font-bold text-white mb-6">Why this is the <span className="text-yellow-500">Only Choice</span> for Serious Sellers.</h3>
                        <div className="space-y-6">
                            {[
                                "We register you on Flipkart & Amazon (Others don't do this).",
                                "We setup WhatsApp Automation APIs (Others charge extra).",
                                "We provide Native Apps, not just PWA (Others fake it).",
                                "We create the Content & Reels (Others make you do it)."
                            ].map((item, i) => (
                                <div key={i} className="flex items-start gap-4">
                                    <CheckCircle2 className="text-yellow-500 mt-1 shrink-0" />
                                    <p className="text-gray-300 text-lg">{item}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Visual Trust Badge */}
                    <div className="relative p-1 bg-gradient-to-br from-yellow-500 to-transparent rounded-3xl">
                        <div className="bg-black rounded-[20px] p-10 text-center">
                            <ShieldCheck className="w-20 h-20 text-yellow-500 mx-auto mb-6" />
                            <div className="text-3xl font-black text-white mb-2">100% DONE-FOR-YOU</div>
                            <p className="text-gray-500">
                                You provide the product inventory.<br />We provide the digital infrastructure.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. FINAL CTA */}
            <ExclusiveApplication />

        </main>
    );
}