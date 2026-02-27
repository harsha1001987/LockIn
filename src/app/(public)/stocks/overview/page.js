"use client";

import Link from "next/link";

export default function StocksOverview() {
    return (
        <div className="min-h-screen bg-[#F9F9F8] text-[#2B2F36] font-sans selection:bg-[#1E4D3A] selection:text-white pb-32">

            {/* Header Section */}
            <section className="w-full max-w-[1200px] mx-auto px-6 pt-32 pb-24 flex flex-col items-center text-center">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#2B2F36] mb-6">
                    Stocks
                </h1>
                <p className="text-[17px] md:text-lg text-[#7A7F87] max-w-[650px] leading-relaxed">
                    Learn how markets work, how companies create value, and how disciplined investors think.
                </p>
            </section>

            {/* Main Content: Category Cards */}
            <section className="w-full max-w-[1200px] mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Card 1 - Market Basics */}
                    <div className="bg-white p-10 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col h-full hover:shadow-[0_4px_16px_rgba(0,0,0,0.04)] transition-shadow duration-300">
                        <div className="mb-6">
                            <h3 className="text-xl font-bold text-[#2B2F36] mb-3">Market Basics</h3>
                            <div className="w-8 h-[2px] bg-[#1E4D3A]"></div>
                        </div>
                        <p className="text-[#7A7F87] text-[15px] leading-relaxed mb-8">
                            Understand what a stock is, how markets function, and why prices move.
                        </p>
                        <ul className="space-y-3 mb-10 flex-grow">
                            <li className="text-[13px] text-[#7A7F87] flex items-center gap-3">
                                <span className="w-1 h-1 bg-[#1E4D3A]/60 rounded-full"></span>
                                What a stock represents
                            </li>
                            <li className="text-[13px] text-[#7A7F87] flex items-center gap-3">
                                <span className="w-1 h-1 bg-[#1E4D3A]/60 rounded-full"></span>
                                How exchanges work
                            </li>
                            <li className="text-[13px] text-[#7A7F87] flex items-center gap-3">
                                <span className="w-1 h-1 bg-[#1E4D3A]/60 rounded-full"></span>
                                What drives price movement
                            </li>
                        </ul>
                        <Link
                            href="/stocks/fundamentals"
                            className="w-full py-3.5 border border-[#E5E7EB] text-[#2B2F36] hover:bg-[#1E4D3A] hover:text-white hover:border-[#1E4D3A] text-[12px] font-bold tracking-wide uppercase transition-all duration-300 rounded-[4px] text-center"
                        >
                            Start Market Basics
                        </Link>
                    </div>

                    {/* Card 2 - Company Analysis */}
                    <div className="bg-white p-10 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col h-full hover:shadow-[0_4px_16px_rgba(0,0,0,0.04)] transition-shadow duration-300">
                        <div className="mb-6">
                            <h3 className="text-xl font-bold text-[#2B2F36] mb-3">Company Analysis</h3>
                            <div className="w-8 h-[2px] bg-[#1E4D3A]"></div>
                        </div>
                        <p className="text-[#7A7F87] text-[15px] leading-relaxed mb-8">
                            Learn how to evaluate a business beyond headlines and hype.
                        </p>
                        <ul className="space-y-3 mb-10 flex-grow">
                            <li className="text-[13px] text-[#7A7F87] flex items-center gap-3">
                                <span className="w-1 h-1 bg-[#1E4D3A]/60 rounded-full"></span>
                                Business models
                            </li>
                            <li className="text-[13px] text-[#7A7F87] flex items-center gap-3">
                                <span className="w-1 h-1 bg-[#1E4D3A]/60 rounded-full"></span>
                                Financial statements
                            </li>
                            <li className="text-[13px] text-[#7A7F87] flex items-center gap-3">
                                <span className="w-1 h-1 bg-[#1E4D3A]/60 rounded-full"></span>
                                Competitive advantage
                            </li>
                        </ul>
                        <Link
                            href="/stocks/valuation"
                            className="w-full py-3.5 border border-[#E5E7EB] text-[#2B2F36] hover:bg-[#1E4D3A] hover:text-white hover:border-[#1E4D3A] text-[12px] font-bold tracking-wide uppercase transition-all duration-300 rounded-[4px] text-center"
                        >
                            Explore Company Analysis
                        </Link>
                    </div>

                    {/* Card 3 - Valuation & Psychology */}
                    <div className="bg-white p-10 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col h-full hover:shadow-[0_4px_16px_rgba(0,0,0,0.04)] transition-shadow duration-300">
                        <div className="mb-6">
                            <h3 className="text-xl font-bold text-[#2B2F36] mb-3">Valuation & Psychology</h3>
                            <div className="w-8 h-[2px] bg-[#1E4D3A]"></div>
                        </div>
                        <p className="text-[#7A7F87] text-[15px] leading-relaxed mb-8">
                            Understand price vs value — and why emotions decide most outcomes.
                        </p>
                        <ul className="space-y-3 mb-10 flex-grow">
                            <li className="text-[13px] text-[#7A7F87] flex items-center gap-3">
                                <span className="w-1 h-1 bg-[#1E4D3A]/60 rounded-full"></span>
                                Valuation basics
                            </li>
                            <li className="text-[13px] text-[#7A7F87] flex items-center gap-3">
                                <span className="w-1 h-1 bg-[#1E4D3A]/60 rounded-full"></span>
                                Investor behavior
                            </li>
                            <li className="text-[13px] text-[#7A7F87] flex items-center gap-3">
                                <span className="w-1 h-1 bg-[#1E4D3A]/60 rounded-full"></span>
                                Common mistakes
                            </li>
                        </ul>
                        <Link
                            href="/stocks/risk"
                            className="w-full py-3.5 border border-[#E5E7EB] text-[#2B2F36] hover:bg-[#1E4D3A] hover:text-white hover:border-[#1E4D3A] text-[12px] font-bold tracking-wide uppercase transition-all duration-300 rounded-[4px] text-center"
                        >
                            Learn Valuation & Psychology
                        </Link>
                    </div>

                </div>
            </section>

            {/* Bottom Reassurance Block */}
            <section className="w-full mt-32 px-6">
                <div className="max-w-[600px] mx-auto text-center">
                    <p className="text-[14px] text-[#7A7F87] leading-relaxed">
                        LockIn does not provide stock tips.<br />
                        It teaches structured thinking for long-term decision-making.
                    </p>
                </div>
            </section>

        </div>
    );
}
