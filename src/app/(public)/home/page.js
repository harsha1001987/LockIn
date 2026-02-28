"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation"; 
import LoadingOverlay from "../../components/LoadingOverlay";

export default function HomeLanding() {
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter(); 

    const handleStartPath = (e) => {
        e.preventDefault(); 
        
        // 1. Immediately show the loading overlay
        setIsLoading(true); 
        
        // 2. Wait just a moment for React to render the overlay, then route.
        // Even 500ms is enough to make the transition feel deliberate and smooth.
        setTimeout(() => {
            router.push("/stocks/overview"); 
        }, 2000); 
    };

    return (
        <div className="min-h-screen bg-[#F9F9F8] text-[#2B2F36] font-sans selection:bg-[#1E4D3A] selection:text-white">

            {/* This will now render properly before the page changes */}
            <LoadingOverlay isVisible={isLoading} /> 

            <main className="w-full flex flex-col items-center">

                {/* ── SECTION 1 – BRAND PHILOSOPHY ── */}
                <section className="w-full max-w-[1200px] px-6 py-28 md:py-32 flex flex-col items-center text-center relative">
                    <span style={{
                        fontSize: "10px",
                        fontWeight: 700,
                        letterSpacing: "0.25em",
                        textTransform: "uppercase",
                        color: "#C4A35A",
                        marginBottom: "20px",
                        display: "block",
                    }}>
                        PHILOSOPHY
                    </span>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-[#2B2F36] max-w-[800px] mb-8">
                        <span style={{ color: "#1E4D3A" }}>Wealth</span> is built through knowledge, discipline, and time.
                    </h1>
                    <p className="text-[17px] md:text-lg text-[#7A7F87] max-w-[650px] leading-relaxed select-none">
                        LockIn is a structured platform designed to build financial <span style={{ color: "#C4A35A" }}>intelligence</span> through clarity, discipline, and long-term thinking.
                    </p>
                </section>

                {/* Brass Divider */}
                <div style={{ width: "100%", maxWidth: "1200px", height: "1px", background: "rgba(196, 163, 90, 0.08)", margin: "0 auto" }} />

                {/* ── SECTION 2 – THREE PILLARS ── */}
                <section className="w-full bg-white border-y border-[#E5E7EB]/40">
                    <div className="max-w-[1200px] mx-auto px-6 py-24 lg:py-32">
                        <div className="text-center mb-12">
                            <span style={{
                                fontSize: "10px",
                                fontWeight: 700,
                                letterSpacing: "0.25em",
                                textTransform: "uppercase",
                                color: "#C4A35A",
                                display: "block",
                                marginBottom: "16px",
                            }}>
                                PILLARS
                            </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
                            {/* Pillar 1 */}
                            <div className="bg-[#F9F9F8] p-10 rounded-[8px] shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-[#E5E7EB]/50 flex flex-col h-full" style={{ borderTop: "1px solid rgba(196,163,90,0.12)" }}>
                                <div className="mb-6">
                                    <h3 className="text-xl font-bold text-[#2B2F36] mb-3">Stocks</h3>
                                    <div className="w-8 h-[2px] bg-[#1E4D3A]"></div>
                                </div>
                                <p className="text-[#7A7F87] text-[15px] leading-relaxed mb-8 flex-grow">
                                    Master the <span style={{ color: "#C4A35A" }}>fundamentals</span> of equity valuation. Learn to read balance sheets, understand market cycles, and identify long-term value.
                                </p>
                                <ul className="space-y-3 mb-10">
                                    <li className="text-[14px] text-[#2B2F36] flex items-center gap-3">
                                        <span className="w-1 h-1 bg-[#1E4D3A] rounded-full"></span>
                                        Fundamental Analysis
                                    </li>
                                    <li className="text-[14px] text-[#2B2F36] flex items-center gap-3">
                                        <span className="w-1 h-1 bg-[#1E4D3A] rounded-full"></span>
                                        Risk Assessment
                                    </li>
                                    <li className="text-[14px] text-[#2B2F36] flex items-center gap-3">
                                        <span className="w-1 h-1 bg-[#1E4D3A] rounded-full"></span>
                                        Portfolio Allocation
                                    </li>
                                </ul>
                                <Link
                                    href="/stocks/overview"
                                    className="w-full py-3.5 border hover:border-[#1E4D3A] border-[#E5E7EB] text-[#2B2F36] hover:bg-[#1E4D3A] hover:text-white text-[12px] font-bold tracking-wide uppercase transition-all duration-300 rounded-[4px] text-center"
                                >
                                    Explore Stocks
                                </Link>
                            </div>

                            {/* Pillar 2 */}
                            <div className="bg-[#F9F9F8] p-10 rounded-[8px] shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-[#E5E7EB]/50 flex flex-col h-full" style={{ borderTop: "1px solid rgba(196,163,90,0.12)" }}>
                                <div className="mb-6">
                                    <h3 className="text-xl font-bold text-[#2B2F36] mb-3">Personal Finance</h3>
                                    <div className="w-8 h-[2px] bg-[#1E4D3A]"></div>
                                </div>
                                <p className="text-[#7A7F87] text-[15px] leading-relaxed mb-8 flex-grow">
                                    Build a resilient financial foundation. Optimize tax efficiency, structure your income, and engineer <span style={{ color: "#C4A35A" }}>predictable</span> wealth growth.
                                </p>
                                <ul className="space-y-3 mb-10">
                                    <li className="text-[14px] text-[#2B2F36] flex items-center gap-3">
                                        <span className="w-1 h-1 bg-[#1E4D3A] rounded-full"></span>
                                        Cash Flow Systems
                                    </li>
                                    <li className="text-[14px] text-[#2B2F36] flex items-center gap-3">
                                        <span className="w-1 h-1 bg-[#1E4D3A] rounded-full"></span>
                                        Tax Strategy
                                    </li>
                                    <li className="text-[14px] text-[#2B2F36] flex items-center gap-3">
                                        <span className="w-1 h-1 bg-[#1E4D3A] rounded-full"></span>
                                        Debt Management
                                    </li>
                                </ul>
                                <Link
                                    href="/finance/overview"
                                    className="w-full py-3.5 border hover:border-[#1E4D3A] border-[#E5E7EB] text-[#2B2F36] hover:bg-[#1E4D3A] hover:text-white text-[12px] font-bold tracking-wide uppercase transition-all duration-300 rounded-[4px] text-center"
                                >
                                    Build Systems
                                </Link>
                            </div>

                            {/* Pillar 3 */}
                            <div className="bg-[#F9F9F8] p-10 rounded-[8px] shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-[#E5E7EB]/50 flex flex-col h-full" style={{ borderTop: "1px solid rgba(196,163,90,0.12)" }}>
                                <div className="mb-6">
                                    <h3 className="text-xl font-bold text-[#2B2F36] mb-3">Discipline</h3>
                                    <div className="w-8 h-[2px] bg-[#1E4D3A]"></div>
                                </div>
                                <p className="text-[#7A7F87] text-[15px] leading-relaxed mb-8 flex-grow">
                                    Remove emotion from financial decisions. Develop the psychological framework required to execute long-term strategies <span style={{ color: "#C4A35A" }}>consistently</span>.
                                </p>
                                <ul className="space-y-3 mb-10">
                                    <li className="text-[14px] text-[#2B2F36] flex items-center gap-3">
                                        <span className="w-1 h-1 bg-[#1E4D3A] rounded-full"></span>
                                        Behavioral Biases
                                    </li>
                                    <li className="text-[14px] text-[#2B2F36] flex items-center gap-3">
                                        <span className="w-1 h-1 bg-[#1E4D3A] rounded-full"></span>
                                        Delayed Gratification
                                    </li>
                                    <li className="text-[14px] text-[#2B2F36] flex items-center gap-3">
                                        <span className="w-1 h-1 bg-[#1E4D3A] rounded-full"></span>
                                        Process Execution
                                    </li>
                                </ul>
                                <Link
                                    href="/discipline/overview"
                                    className="w-full py-3.5 border hover:border-[#1E4D3A] border-[#E5E7EB] text-[#2B2F36] hover:bg-[#1E4D3A] hover:text-white text-[12px] font-bold tracking-wide uppercase transition-all duration-300 rounded-[4px] text-center"
                                >
                                    Train Mindset
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Brass Divider */}
                <div style={{ width: "100%", maxWidth: "1200px", height: "1px", background: "rgba(196, 163, 90, 0.08)", margin: "0 auto" }} />

                {/* ── SECTION 3 – STRUCTURED LEARNING PATH ── */}
                <section className="w-full bg-[#F2F3F4] text-center px-6 py-24 lg:py-32 flex flex-col items-center">
                    <span style={{
                        fontSize: "10px",
                        fontWeight: 700,
                        letterSpacing: "0.25em",
                        textTransform: "uppercase",
                        color: "#C4A35A",
                        marginBottom: "16px",
                        display: "block",
                    }}>
                        PROGRESSION
                    </span>

                    <h2 className="text-3xl font-bold tracking-tight text-[#2B2F36] mb-4">
                        Structured Progression.
                    </h2>
                    <div style={{ width: "40px", height: "1px", background: "#C4A35A", margin: "0 auto 40px auto" }} />

                    <div className="w-full max-w-[800px] flex flex-col items-center relative mb-16">
                        <div className="hidden md:block absolute top-[14px] left-0 w-full h-[1px] bg-[#D1D5DB]"></div>

                        <div className="flex flex-col md:flex-row justify-between w-full relative z-10 gap-10 md:gap-0">
                            <div className="flex flex-col items-center bg-[#F2F3F4] px-4">
                                <div className="w-[30px] h-[30px] rounded-full bg-white border border-[#D1D5DB] flex items-center justify-center mb-4">
                                    <span className="w-2 h-2 rounded-full bg-[#7A7F87]"></span>
                                </div>
                                <span className="text-[15px] font-semibold text-[#2B2F36] mb-2">Beginner</span>
                                <span className="text-[13px] text-[#7A7F87]">Foundations & Definitions</span>
                            </div>

                            <div className="hidden md:flex flex-col items-center justify-center -mt-10">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#A0AEC0" strokeWidth="1.5">
                                    <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>

                            <div className="flex flex-col items-center bg-[#F2F3F4] px-4">
                                <div className="w-[30px] h-[30px] rounded-full bg-white border border-[#1E4D3A] shadow-[0_0_0_3px_rgba(30,77,58,0.1)] flex items-center justify-center mb-4">
                                    <span className="w-2 h-2 rounded-full bg-[#1E4D3A]"></span>
                                </div>
                                <span className="text-[15px] font-semibold text-[#2B2F36] mb-2">Intermediate</span>
                                <span className="text-[13px] text-[#1E4D3A] font-medium">Application & Strategy</span>
                            </div>

                            <div className="hidden md:flex flex-col items-center justify-center -mt-10">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#A0AEC0" strokeWidth="1.5">
                                    <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>

                            <div className="flex flex-col items-center bg-[#F2F3F4] px-4">
                                <div className="w-[30px] h-[30px] rounded-full bg-[#F9F9F8] border border-[#D1D5DB] flex items-center justify-center mb-4">
                                    <span className="w-2 h-2 rounded-full bg-transparent"></span>
                                </div>
                                <span className="text-[15px] font-semibold text-[#7A7F87] mb-2">Structured Thinker</span>
                                <span className="text-[13px] text-[#7A7F87]">Execution & Automation</span>
                            </div>
                        </div>
                    </div>

                    <p className="text-[16px] text-[#7A7F87] max-w-[600px] mb-12">
                        Progress linearly from basic principles to advanced strategic implementation. We strip away the noise so you can focus on building true <span style={{ color: "#C4A35A" }}>competence</span>.
                    </p>

                    <button
                        onClick={handleStartPath}
                        className="px-10 py-4 bg-[#1E4D3A] text-white text-[12px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px]"
                    >
                        Start the Path
                    </button>
                </section>

                {/* Brass Divider */}
                <div style={{ width: "100%", maxWidth: "1200px", height: "1px", background: "rgba(196, 163, 90, 0.08)", margin: "0 auto" }} />

                {/* ── SECTION 4 – WHY LOCKIN IS DIFFERENT ── */}
                <section className="w-full bg-white px-6 py-24 lg:py-32 flex flex-col items-center">
                    <span style={{
                        fontSize: "10px",
                        fontWeight: 700,
                        letterSpacing: "0.25em",
                        textTransform: "uppercase",
                        color: "#C4A35A",
                        marginBottom: "16px",
                        display: "block",
                    }}>
                        PRINCIPLES
                    </span>

                    <h2 className="text-3xl font-bold tracking-tight text-[#2B2F36] mb-4">
                        Why LockIn.
                    </h2>
                    <div style={{ width: "40px", height: "1px", background: "#C4A35A", margin: "0 auto 40px auto" }} />

                    <div className="max-w-[800px] w-full mx-auto">
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
                            <li className="flex items-start gap-5">
                                <div className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1E4D3A] flex-shrink-0"></div>
                                <div>
                                    <h4 className="text-[17px] font-bold text-[#2B2F36] mb-2">No stock tips</h4>
                                    <p className="text-[15px] text-[#7A7F87] leading-relaxed">We teach you how to <span style={{ color: "#C4A35A" }}>analyze</span> companies, not which tickers to blindly purchase.</p>
                                </div>
                            </li>

                            <li className="flex items-start gap-5">
                                <div className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1E4D3A] flex-shrink-0"></div>
                                <div>
                                    <h4 className="text-[17px] font-bold text-[#2B2F36] mb-2">No hype-driven content</h4>
                                    <p className="text-[15px] text-[#7A7F87] leading-relaxed">Zero fluff. Only institutional-grade concepts stripped down for individual clarity.</p>
                                </div>
                            </li>

                            <li className="flex items-start gap-5">
                                <div className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1E4D3A] flex-shrink-0"></div>
                                <div>
                                    <h4 className="text-[17px] font-bold text-[#2B2F36] mb-2">No unrealistic promises</h4>
                                    <p className="text-[15px] text-[#7A7F87] leading-relaxed">Wealth is slow. We optimize for high-probability outcomes over a <span style={{ color: "#C4A35A" }}>decade</span>, not overnight.</p>
                                </div>
                            </li>

                            <li className="flex items-start gap-5">
                                <div className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1E4D3A] flex-shrink-0"></div>
                                <div>
                                    <h4 className="text-[17px] font-bold text-[#2B2F36] mb-2">Structured financial systems</h4>
                                    <p className="text-[15px] text-[#7A7F87] leading-relaxed">Information without architecture is useless. We build frameworks around the knowledge.</p>
                                </div>
                            </li>

                            <li className="flex items-start gap-5 md:col-span-2 md:max-w-[50%] md:mx-auto">
                                <div className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1E4D3A] flex-shrink-0"></div>
                                <div>
                                    <h4 className="text-[17px] font-bold text-[#2B2F36] mb-2">Long-term thinking</h4>
                                    <p className="text-[15px] text-[#7A7F87] leading-relaxed">Overcoming the natural human bias for immediate returns through disciplined education.</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </section>

            </main>

            {/* FOOTER */}
            <footer className="w-full bg-[#F9F9F8] border-t border-[#E5E7EB]/60 py-12 flex flex-col items-center">
                <div className="max-w-[1200px] w-full px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-3 grayscale opacity-60">
                        <div className="relative w-5 h-5 border-[1.5px] border-[#2B2F36] flex items-center justify-center">
                            <div className="absolute bottom-1 left-1 w-2 h-[1.5px] bg-[#2B2F36]"></div>
                            <div className="absolute bottom-1 left-1 w-[1.5px] h-2 bg-[#2B2F36]"></div>
                            <div className="absolute top-0.5 right-0.5 w-1 h-1 bg-[#1E4D3A]"></div>
                        </div>
                        <span className="text-[15px] font-bold tracking-tight text-[#2B2F36]">LockIn</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <p className="text-[13px] text-[#7A7F87]">
                            © {new Date().getFullYear()} LockIn
                        </p>
                        <span style={{ width: "3px", height: "3px", borderRadius: "50%", background: "#C4A35A", display: "inline-block" }} />
                        <p className="text-[11px] text-[#7A7F87] tracking-wider flex items-center gap-2">
                            ENGINEERED BY 
                            <span className="flex items-center gap-2 px-3 py-1.5 bg-[#FFFFFF] border border-[#E5E7EB] rounded-md ml-1 shadow-sm">
                                <img 
                                    src="/BasculeLogo.png" 
                                    alt="Bascule Logo" 
                                    className="h-4.5 w-auto object-contain opacity-80" 
                                />
                                <span className="text-[#2B2F36] font-bold tracking-[0.1em]">BASCULE</span>
                            </span>
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}