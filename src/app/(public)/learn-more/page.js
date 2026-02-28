"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function LearnMorePage() {
    return (
        <div className="min-h-screen bg-[#0B0D0E] text-[#F2F2F2] font-sans selection:bg-[#1E4D3A] selection:text-white">

            {/* ── HERO SECTION ── */}
            <section className="relative w-full min-h-[70vh] flex flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-12">
                {/* Subtle light leak */}
                <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#1E4D3A]/10 rounded-[100%] blur-[120px] pointer-events-none"></div>

                <div className="relative z-10 max-w-[800px] w-full text-center flex flex-col items-center">
                    <div className="flex items-center gap-3 mb-10 opacity-70">
                        <div className="w-[1px] h-4 bg-[#F2F2F2]"></div>
                        <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#F2F2F2]">
                            The LockIn Method
                        </span>
                        <div className="w-[1px] h-4 bg-[#F2F2F2]"></div>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-8 text-white">
                        Financial Literacy, <br />
                        <span className="text-[#1E4D3A] italic pr-2">Architected.</span>
                    </h1>

                    <p className="text-lg md:text-xl text-[#9A9A9A] leading-relaxed max-w-[550px] font-light">
                        We don't do stock tips. We don't do hype. We build the mental models required to compound wealth over decades.
                    </p>
                </div>
            </section>

            {/* ── BENTO GRID SECTION (Visual Information) ── */}
            <section className="w-full max-w-[1200px] mx-auto px-6 pb-32 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">

                    {/* Block 1: Large Feature */}
                    <div className="md:col-span-8 bg-[#121416] border border-white/5 p-10 md:p-14 rounded-none group hover:border-white/10 transition-colors duration-500 flex flex-col justify-between min-h-[300px]">
                        <div>
                            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#1E4D3A] mb-4 block">Core Principle</span>
                            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Signal over noise.</h3>
                            <p className="text-[#9A9A9A] text-sm md:text-base leading-relaxed max-w-[400px]">
                                The internet is full of financial entertainment disguised as advice. LockIn strips away the daily market panic, leaving only the immutable math and business fundamentals.
                            </p>
                        </div>
                        {/* Abstract visual element */}
                        <div className="w-full h-[2px] bg-gradient-to-r from-[#1E4D3A] to-transparent mt-12 opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
                    </div>

                    {/* Block 2: Small Stat/Focus */}
                    <div className="md:col-span-4 bg-[#121416] border border-white/5 p-10 flex flex-col justify-center rounded-none group hover:border-[#1E4D3A]/30 transition-colors duration-500">
                        <div className="text-[#1E4D3A] text-5xl font-bold mb-4 tracking-tighter group-hover:scale-105 transition-transform duration-500 origin-left">
                            0.00%
                        </div>
                        <p className="text-[#9A9A9A] text-sm leading-relaxed">
                            Amount of content dedicated to day-trading, crypto speculation, or "get rich quick" schemes.
                        </p>
                    </div>

                    {/* Block 3: The Three Pillars */}
                    <div className="md:col-span-12 bg-gradient-to-b from-[#121416] to-[#0E1012] border border-white/5 p-10 md:p-14 rounded-none mt-2">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-6 divide-y md:divide-y-0 md:divide-x divide-white/5">
                            <div className="md:pr-8 pt-8 md:pt-0 first:pt-0 border-t-0">
                                <div className="w-6 h-6 bg-white/5 flex items-center justify-center mb-6">
                                    <div className="w-2 h-2 bg-[#1E4D3A]"></div>
                                </div>
                                <h4 className="text-lg font-bold text-white mb-3">01. Market Mechanics</h4>
                                <p className="text-[#9A9A9A] text-sm leading-relaxed">Deconstruct how exchanges work, why prices move, and how to read financial statements like an owner.</p>
                            </div>
                            <div className="md:px-8 pt-8 md:pt-0">
                                <div className="w-6 h-6 bg-white/5 flex items-center justify-center mb-6">
                                    <div className="w-2 h-2 bg-[#1E4D3A]"></div>
                                </div>
                                <h4 className="text-lg font-bold text-white mb-3">02. Personal Finance</h4>
                                <p className="text-[#9A9A9A] text-sm leading-relaxed">Engineer your cash flow. Optimize taxes, eliminate bad debt, and create a system that automates your savings.</p>
                            </div>
                            <div className="md:pl-8 pt-8 md:pt-0">
                                <div className="w-6 h-6 bg-white/5 flex items-center justify-center mb-6">
                                    <div className="w-2 h-2 bg-[#1E4D3A]"></div>
                                </div>
                                <h4 className="text-lg font-bold text-white mb-3">03. Behavioral Discipline</h4>
                                <p className="text-[#9A9A9A] text-sm leading-relaxed">Your brain is wired to panic during market crashes. We teach you how to override biology and act rationally.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            {/* ── STATEMENT FOOTER ── */}
            <footer className="w-full bg-[#0E1012] border-t border-white/5 relative overflow-hidden">
                {/* Massive background text */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-[0.02] select-none">
                    <span className="text-[15vw] font-bold tracking-tighter leading-none whitespace-nowrap">
                        LOCK IN.
                    </span>
                </div>

                <div className="max-w-[1200px] mx-auto px-6 pt-32 pb-12 relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-end md:items-end gap-16 mb-24">
                        
                        {/* Left side: Call to action */}
                        <div className="max-w-[400px]">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">
                                Ready to build the foundation?
                            </h2>
                            <Link
                                href="/signup"
                                className="inline-flex items-center gap-4 group"
                            >
                                <div className="w-12 h-12 bg-[#1E4D3A] flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </div>
                                <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-white group-hover:text-[#1E4D3A] transition-colors duration-300">
                                    Create Account
                                </span>
                            </Link>
                        </div>

                        {/* Right side: Architectural Logo */}
                        <div className="flex flex-col items-end">
                            <div className="relative w-16 h-16 bg-transparent border-[1.5px] border-white/20 flex items-center justify-center mb-6">
                                <div className="absolute bottom-3 left-3 w-6 h-[1.5px] bg-white/40"></div>
                                <div className="absolute bottom-3 left-3 w-[1.5px] h-6 bg-white/40"></div>
                                <div className="absolute top-3 right-3 w-2 h-2 bg-[#1E4D3A]"></div>
                            </div>
                            <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-white/40">
                                Financial Intelligence
                            </span>
                        </div>
                    </div>

                    {/* Bottom Utility Bar */}
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 border-t border-white/5">
                        <p className="text-[11px] text-[#9A9A9A] tracking-wider">
                            © {new Date().getFullYear()} LOCKIN. ALL RIGHTS RESERVED.
                        </p>
                        
                        <p className="text-[11px] text-[#9A9A9A] tracking-wider flex items-center gap-2">
                            ENGINEERED BY 
                            {/* Updated Bascule Logo Section */}
                            <span className="flex items-center gap-2 px-3 py-1.5 bg-[#0B0D0E] border border-white/5 rounded-md ml-1">
                                <img 
                                    src="/BasculeLogo.png" 
                                    alt="Bascule Logo" 
                                    className="h-7 w-auto object-contain opacity-90 mix-blend-screen" 
                                />
                                <span className="text-[#F2F2F2] font-bold tracking-[0.1em]">BASCULE</span>
                            </span>
                        </p>
                    </div>
                </div>
            </footer>

        </div>
    );
}