"use client";

import Link from "next/link";

export default function FinanceOverview() {
    return (
        <div className="min-h-screen bg-[#F9F9F8] text-[#2B2F36] font-sans selection:bg-[#1E4D3A] selection:text-white pb-32">

            <section className="w-full max-w-[1200px] mx-auto px-6 pt-32 pb-24 flex flex-col items-center text-center">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#2B2F36] mb-6">
                    Personal Finance
                </h1>
                <p className="text-[17px] md:text-lg text-[#7A7F87] max-w-[650px] leading-relaxed">
                    Build financial structure through systems, clarity, and disciplined decision-making.
                </p>
            </section>

            <section className="w-full max-w-[1200px] mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Card 1 - Financial Foundations */}
                    <div className="bg-white p-10 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col h-full hover:shadow-[0_4px_16px_rgba(0,0,0,0.04)] transition-shadow duration-300">
                        <div className="mb-6">
                            <h3 className="text-xl font-bold text-[#2B2F36] mb-3">Financial Foundations</h3>
                            <div className="w-8 h-[2px] bg-[#1E4D3A]"></div>
                        </div>
                        <p className="text-[#7A7F87] text-[15px] leading-relaxed mb-8">
                            Understand income, expenses, and the structure behind your financial life.
                        </p>
                        <ul className="space-y-3 mb-10 flex-grow">
                            <li className="text-[13px] text-[#7A7F87] flex items-center gap-3">
                                <span className="w-1 h-1 bg-[#1E4D3A]/60 rounded-full"></span>
                                Income vs assets
                            </li>
                            <li className="text-[13px] text-[#7A7F87] flex items-center gap-3">
                                <span className="w-1 h-1 bg-[#1E4D3A]/60 rounded-full"></span>
                                Net worth & financial position
                            </li>
                            <li className="text-[13px] text-[#7A7F87] flex items-center gap-3">
                                <span className="w-1 h-1 bg-[#1E4D3A]/60 rounded-full"></span>
                                Income stability & emergency funds
                            </li>
                        </ul>
                        <Link
                            href="/finance/foundations"
                            className="w-full py-3.5 border border-[#E5E7EB] text-[#2B2F36] hover:bg-[#1E4D3A] hover:text-white hover:border-[#1E4D3A] text-[12px] font-bold tracking-wide uppercase transition-all duration-300 rounded-[4px] text-center"
                        >
                            Start Foundations
                        </Link>
                    </div>

                    {/* Card 2 - Budgeting & Saving Systems */}
                    <div className="bg-white p-10 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col h-full hover:shadow-[0_4px_16px_rgba(0,0,0,0.04)] transition-shadow duration-300">
                        <div className="mb-6">
                            <h3 className="text-xl font-bold text-[#2B2F36] mb-3">Budgeting & Saving Systems</h3>
                            <div className="w-8 h-[2px] bg-[#1E4D3A]"></div>
                        </div>
                        <p className="text-[#7A7F87] text-[15px] leading-relaxed mb-8">
                            Create systems that make saving automatic and consistent.
                        </p>
                        <ul className="space-y-3 mb-10 flex-grow">
                            <li className="text-[13px] text-[#7A7F87] flex items-center gap-3">
                                <span className="w-1 h-1 bg-[#1E4D3A]/60 rounded-full"></span>
                                Budget frameworks that work
                            </li>
                            <li className="text-[13px] text-[#7A7F87] flex items-center gap-3">
                                <span className="w-1 h-1 bg-[#1E4D3A]/60 rounded-full"></span>
                                Building a saving system
                            </li>
                            <li className="text-[13px] text-[#7A7F87] flex items-center gap-3">
                                <span className="w-1 h-1 bg-[#1E4D3A]/60 rounded-full"></span>
                                Automating & compounding
                            </li>
                        </ul>
                        <Link
                            href="/finance/budgeting"
                            className="w-full py-3.5 border border-[#E5E7EB] text-[#2B2F36] hover:bg-[#1E4D3A] hover:text-white hover:border-[#1E4D3A] text-[12px] font-bold tracking-wide uppercase transition-all duration-300 rounded-[4px] text-center"
                        >
                            Explore Budgeting
                        </Link>
                    </div>

                    {/* Card 3 - Debt & Long-Term Planning */}
                    <div className="bg-white p-10 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col h-full hover:shadow-[0_4px_16px_rgba(0,0,0,0.04)] transition-shadow duration-300">
                        <div className="mb-6">
                            <h3 className="text-xl font-bold text-[#2B2F36] mb-3">Debt & Long-Term Planning</h3>
                            <div className="w-8 h-[2px] bg-[#1E4D3A]"></div>
                        </div>
                        <p className="text-[#7A7F87] text-[15px] leading-relaxed mb-8">
                            Manage liabilities and build long-term financial direction.
                        </p>
                        <ul className="space-y-3 mb-10 flex-grow">
                            <li className="text-[13px] text-[#7A7F87] flex items-center gap-3">
                                <span className="w-1 h-1 bg-[#1E4D3A]/60 rounded-full"></span>
                                Understanding debt properly
                            </li>
                            <li className="text-[13px] text-[#7A7F87] flex items-center gap-3">
                                <span className="w-1 h-1 bg-[#1E4D3A]/60 rounded-full"></span>
                                Snowball vs avalanche methods
                            </li>
                            <li className="text-[13px] text-[#7A7F87] flex items-center gap-3">
                                <span className="w-1 h-1 bg-[#1E4D3A]/60 rounded-full"></span>
                                Long-term financial planning
                            </li>
                        </ul>
                        <Link
                            href="/finance/planning"
                            className="w-full py-3.5 border border-[#E5E7EB] text-[#2B2F36] hover:bg-[#1E4D3A] hover:text-white hover:border-[#1E4D3A] text-[12px] font-bold tracking-wide uppercase transition-all duration-300 rounded-[4px] text-center"
                        >
                            Learn Planning
                        </Link>
                    </div>

                </div>
            </section>

            {/* Bottom Reassurance Block */}
            <section className="w-full mt-32 px-6">
                <div className="max-w-[600px] mx-auto text-center">
                    <p className="text-[14px] text-[#7A7F87] leading-relaxed">
                        Personal finance is not about restriction.<br />
                        It is about control and intentional allocation.
                    </p>
                </div>
            </section>

        </div>
    );
}
