"use client";

import Link from "next/link";

export default function DisciplineOverview() {
    return (
        <div className="min-h-screen bg-[#F9F9F8] text-[#2B2F36] font-sans selection:bg-[#1E4D3A] selection:text-white pb-32">

            <section className="w-full max-w-[1200px] mx-auto px-6 pt-32 pb-24 flex flex-col items-center text-center">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#2B2F36] mb-6">
                    Discipline
                </h1>
                <p className="text-[17px] md:text-lg text-[#7A7F87] max-w-[650px] leading-relaxed">
                    Build mental structure for better decisions under uncertainty.
                </p>
            </section>

            <section className="w-full max-w-[1200px] mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Card 1 - Emotional Control */}
                    <div className="bg-white p-10 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col h-full hover:shadow-[0_4px_16px_rgba(0,0,0,0.04)] transition-shadow duration-300">
                        <div className="mb-6">
                            <h3 className="text-xl font-bold text-[#2B2F36] mb-3">Emotional Control</h3>
                            <div className="w-8 h-[2px] bg-[#1E4D3A]"></div>
                        </div>
                        <p className="text-[#7A7F87] text-[15px] leading-relaxed mb-8">
                            Recognize fear, greed, and impulse before they control decisions.
                        </p>
                        <ul className="space-y-3 mb-10 flex-grow">
                            <li className="text-[13px] text-[#7A7F87] flex items-center gap-3">
                                <span className="w-1 h-1 bg-[#1E4D3A]/60 rounded-full"></span>
                                Understanding emotional triggers
                            </li>
                            <li className="text-[13px] text-[#7A7F87] flex items-center gap-3">
                                <span className="w-1 h-1 bg-[#1E4D3A]/60 rounded-full"></span>
                                Emotional regulation framework
                            </li>
                            <li className="text-[13px] text-[#7A7F87] flex items-center gap-3">
                                <span className="w-1 h-1 bg-[#1E4D3A]/60 rounded-full"></span>
                                Fear vs rational response
                            </li>
                        </ul>
                        <Link
                            href="/discipline/emotional-control"
                            className="w-full py-3.5 border border-[#E5E7EB] text-[#2B2F36] hover:bg-[#1E4D3A] hover:text-white hover:border-[#1E4D3A] text-[12px] font-bold tracking-wide uppercase transition-all duration-300 rounded-[4px] text-center"
                        >
                            Start Emotional Control
                        </Link>
                    </div>

                    {/* Card 2 - Structured Decision-Making */}
                    <div className="bg-white p-10 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col h-full hover:shadow-[0_4px_16px_rgba(0,0,0,0.04)] transition-shadow duration-300">
                        <div className="mb-6">
                            <h3 className="text-xl font-bold text-[#2B2F36] mb-3">Structured Decision-Making</h3>
                            <div className="w-8 h-[2px] bg-[#1E4D3A]"></div>
                        </div>
                        <p className="text-[#7A7F87] text-[15px] leading-relaxed mb-8">
                            Replace impulse with systems and predefined rules.
                        </p>
                        <ul className="space-y-3 mb-10 flex-grow">
                            <li className="text-[13px] text-[#7A7F87] flex items-center gap-3">
                                <span className="w-1 h-1 bg-[#1E4D3A]/60 rounded-full"></span>
                                Checklists & decision trees
                            </li>
                            <li className="text-[13px] text-[#7A7F87] flex items-center gap-3">
                                <span className="w-1 h-1 bg-[#1E4D3A]/60 rounded-full"></span>
                                Probabilistic thinking
                            </li>
                            <li className="text-[13px] text-[#7A7F87] flex items-center gap-3">
                                <span className="w-1 h-1 bg-[#1E4D3A]/60 rounded-full"></span>
                                Position sizing & risk management
                            </li>
                        </ul>
                        <Link
                            href="/discipline/decision-making"
                            className="w-full py-3.5 border border-[#E5E7EB] text-[#2B2F36] hover:bg-[#1E4D3A] hover:text-white hover:border-[#1E4D3A] text-[12px] font-bold tracking-wide uppercase transition-all duration-300 rounded-[4px] text-center"
                        >
                            Explore Decision Systems
                        </Link>
                    </div>

                    {/* Card 3 - Long-Term Thinking */}
                    <div className="bg-white p-10 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col h-full hover:shadow-[0_4px_16px_rgba(0,0,0,0.04)] transition-shadow duration-300">
                        <div className="mb-6">
                            <h3 className="text-xl font-bold text-[#2B2F36] mb-3">Long-Term Thinking</h3>
                            <div className="w-8 h-[2px] bg-[#1E4D3A]"></div>
                        </div>
                        <p className="text-[#7A7F87] text-[15px] leading-relaxed mb-8">
                            Design actions around time, not immediate emotion.
                        </p>
                        <ul className="space-y-3 mb-10 flex-grow">
                            <li className="text-[13px] text-[#7A7F87] flex items-center gap-3">
                                <span className="w-1 h-1 bg-[#1E4D3A]/60 rounded-full"></span>
                                Time horizon & compounding
                            </li>
                            <li className="text-[13px] text-[#7A7F87] flex items-center gap-3">
                                <span className="w-1 h-1 bg-[#1E4D3A]/60 rounded-full"></span>
                                10-year mental framework
                            </li>
                            <li className="text-[13px] text-[#7A7F87] flex items-center gap-3">
                                <span className="w-1 h-1 bg-[#1E4D3A]/60 rounded-full"></span>
                                Stability over excitement
                            </li>
                        </ul>
                        <Link
                            href="/discipline/long-term"
                            className="w-full py-3.5 border border-[#E5E7EB] text-[#2B2F36] hover:bg-[#1E4D3A] hover:text-white hover:border-[#1E4D3A] text-[12px] font-bold tracking-wide uppercase transition-all duration-300 rounded-[4px] text-center"
                        >
                            Learn Long-Term Thinking
                        </Link>
                    </div>

                </div>
            </section>

            {/* Bottom Reassurance Block */}
            <section className="w-full mt-32 px-6">
                <div className="max-w-[600px] mx-auto text-center">
                    <p className="text-[14px] text-[#7A7F87] leading-relaxed">
                        Discipline is not intensity.<br />
                        It is consistency applied over time.
                    </p>
                </div>
            </section>

        </div>
    );
}
