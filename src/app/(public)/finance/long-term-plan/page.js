"use client";

import Link from "next/link";

export default function LongTermPlanLesson() {
    return (
        <div className="min-h-screen bg-[#F9F9F8] text-[#2B2F36] font-sans selection:bg-[#1E4D3A] selection:text-white pb-32">

            <main className="w-full max-w-[750px] mx-auto px-6 pt-24 md:pt-32">

                {/* Header */}
                <div className="mb-16">
                    <nav className="text-[13px] text-[#7A7F87] font-medium tracking-wide flex items-center gap-2 mb-6">
                        <Link href="/finance/overview" className="hover:text-[#1E4D3A] transition-colors">Personal Finance</Link>
                        <span>→</span>
                        <Link href="/finance/planning" className="hover:text-[#1E4D3A] transition-colors">Debt & Long-Term Planning</Link>
                        <span>→</span>
                        <span className="text-[#2B2F36]">Long-Term Financial Plan</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2B2F36] leading-[1.1]">
                        Designing a Long-Term Financial Plan
                    </h1>
                </div>

                <article className="space-y-16 text-[17px] leading-[1.7] text-[#4A4F56]">

                    {/* Section 1 — Time Horizon Thinking */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Time Horizon Thinking</h2>
                        <p className="mb-6">
                            Most people plan their money month to month. They think about whether they can afford something right now. Long-term financial planning means thinking in terms of years and decades — not just this month's salary.
                        </p>
                        <p>
                            Every financial decision has a time dimension. Buying something on EMI is a short-term choice with long-term cost. Investing ₹5,000/month is a small short-term sacrifice with a massive long-term payoff. The ability to think in time horizons separates people who build wealth from those who do not.
                        </p>
                    </section>

                    {/* Section 2 — Short, Medium, Long-Term Goals */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Setting Goals by Time Frame</h2>

                        <div className="overflow-x-auto border border-[#E5E7EB] rounded-[8px] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.02)] mb-6">
                            <table className="w-full text-left text-[14px]">
                                <thead className="bg-[#F9F9F8] border-b border-[#E5E7EB] text-[#7A7F87] uppercase tracking-wide text-[11px] font-bold">
                                    <tr>
                                        <th className="px-6 py-4">Time Frame</th>
                                        <th className="px-6 py-4">Examples</th>
                                        <th className="px-6 py-4">How to Save</th>
                                    </tr>
                                </thead>
                                <tbody className="text-[#2B2F36]">
                                    <tr className="border-b border-[#E5E7EB]/50">
                                        <td className="px-6 py-4 font-semibold">Short-Term<br /><span className="text-[#7A7F87] font-normal text-[12px]">1–3 years</span></td>
                                        <td className="px-6 py-4 text-[#4A4F56]">Emergency fund, vacation, gadget, small debt payoff</td>
                                        <td className="px-6 py-4 text-[#4A4F56]">Savings account, FDs, liquid funds</td>
                                    </tr>
                                    <tr className="border-b border-[#E5E7EB]/50">
                                        <td className="px-6 py-4 font-semibold">Medium-Term<br /><span className="text-[#7A7F87] font-normal text-[12px]">3–7 years</span></td>
                                        <td className="px-6 py-4 text-[#4A4F56]">Car, wedding, home down payment, career change fund</td>
                                        <td className="px-6 py-4 text-[#4A4F56]">Balanced funds, debt funds, recurring deposits</td>
                                    </tr>
                                    <tr>
                                        <td className="px-6 py-4 font-semibold">Long-Term<br /><span className="text-[#7A7F87] font-normal text-[12px]">10+ years</span></td>
                                        <td className="px-6 py-4 text-[#4A4F56]">Home purchase, retirement, children's education, financial independence</td>
                                        <td className="px-6 py-4 text-[#4A4F56]">Equity mutual funds, index funds, PPF, NPS</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p>
                            Short-term money needs safety and access. Long-term money can take on more risk because time smooths out market ups and downs. Matching your goal timeline to the right savings vehicle is one of the most important decisions in personal finance.
                        </p>
                    </section>

                    {/* Section 3 — Inflation Awareness */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Inflation — Why Cash Loses Value</h2>
                        <p className="mb-6">
                            Inflation means the price of things goes up over time. What ₹100 buys today, it will not buy 10 years from now. In many economies, prices rise by roughly 3–6% per year on average. This varies by country and time period, but the trend is consistent.
                        </p>
                        <p className="mb-6">
                            This means money sitting in a regular savings account at 3–4% interest is barely keeping up with inflation. In real terms, your purchasing power is flat or even shrinking.
                        </p>

                        {/* Visual: Purchasing Power */}
                        <div className="bg-white p-8 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] mb-6">
                            <h4 className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-6 text-center">₹1,00,000 Purchasing Power Over Time (at ~5% inflation)</h4>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <span className="w-16 text-[13px] font-bold text-[#2B2F36]">Today</span>
                                    <div className="flex-1 h-7 bg-[#F2F3F4] rounded-full overflow-hidden">
                                        <div className="h-full bg-[#1E4D3A] rounded-full" style={{ width: "100%" }}></div>
                                    </div>
                                    <span className="text-[13px] font-semibold text-[#2B2F36] w-24 text-right">₹1,00,000</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="w-16 text-[13px] font-bold text-[#2B2F36]">5 Years</span>
                                    <div className="flex-1 h-7 bg-[#F2F3F4] rounded-full overflow-hidden">
                                        <div className="h-full bg-[#40916C] rounded-full" style={{ width: "78%" }}></div>
                                    </div>
                                    <span className="text-[13px] font-semibold text-[#2B2F36] w-24 text-right">~₹78,000</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="w-16 text-[13px] font-bold text-[#2B2F36]">10 Years</span>
                                    <div className="flex-1 h-7 bg-[#F2F3F4] rounded-full overflow-hidden">
                                        <div className="h-full bg-[#52B788] rounded-full" style={{ width: "61%" }}></div>
                                    </div>
                                    <span className="text-[13px] font-semibold text-[#2B2F36] w-24 text-right">~₹61,000</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="w-16 text-[13px] font-bold text-[#2B2F36]">20 Years</span>
                                    <div className="flex-1 h-7 bg-[#F2F3F4] rounded-full overflow-hidden">
                                        <div className="h-full bg-[#95D5B2] rounded-full" style={{ width: "38%" }}></div>
                                    </div>
                                    <span className="text-[13px] font-semibold text-[#2B2F36] w-24 text-right">~₹38,000</span>
                                </div>
                            </div>
                            <p className="text-[12px] text-[#7A7F87] mt-4 text-center">Same ₹1,00,000 — but it buys less and less over time. This is why cash alone is not enough.</p>
                        </div>

                        <div className="bg-white p-6 border-l-2 border-[#1E4D3A] rounded-r-[6px] shadow-[0_2px_10px_rgba(0,0,0,0.02)] my-6">
                            <p className="text-[14px]">
                                <strong className="text-[#2B2F36]">Key Takeaway:</strong> Cash is essential for emergencies and short-term needs. But for long-term goals, your money needs to grow faster than inflation — which usually means investing.
                            </p>
                        </div>
                    </section>

                    {/* Visual: 10-Year Financial Roadmap */}
                    <div className="bg-white p-8 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                        <h4 className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-6 text-center">10-Year Financial Roadmap (General Guide)</h4>
                        <div className="space-y-0">
                            {/* Year 1 */}
                            <div className="flex gap-4 items-start">
                                <div className="flex flex-col items-center">
                                    <div className="w-4 h-4 rounded-full bg-[#1E4D3A] border-2 border-[#1E4D3A] shrink-0"></div>
                                    <div className="w-[2px] h-16 bg-[#E5E7EB]"></div>
                                </div>
                                <div className="pb-6">
                                    <p className="text-[13px] font-bold text-[#2B2F36]">Year 1–2</p>
                                    <p className="text-[14px] text-[#4A4F56]">Build emergency fund. Pay off high-interest debt. Start tracking expenses.</p>
                                </div>
                            </div>
                            {/* Year 3 */}
                            <div className="flex gap-4 items-start">
                                <div className="flex flex-col items-center">
                                    <div className="w-4 h-4 rounded-full bg-[#2D6A4F] border-2 border-[#2D6A4F] shrink-0"></div>
                                    <div className="w-[2px] h-16 bg-[#E5E7EB]"></div>
                                </div>
                                <div className="pb-6">
                                    <p className="text-[13px] font-bold text-[#2B2F36]">Year 3–4</p>
                                    <p className="text-[14px] text-[#4A4F56]">Start investing consistently (SIPs). Build savings rate to 20%+. Eliminate remaining bad debt.</p>
                                </div>
                            </div>
                            {/* Year 5 */}
                            <div className="flex gap-4 items-start">
                                <div className="flex flex-col items-center">
                                    <div className="w-4 h-4 rounded-full bg-[#40916C] border-2 border-[#40916C] shrink-0"></div>
                                    <div className="w-[2px] h-16 bg-[#E5E7EB]"></div>
                                </div>
                                <div className="pb-6">
                                    <p className="text-[13px] font-bold text-[#2B2F36]">Year 5–7</p>
                                    <p className="text-[14px] text-[#4A4F56]">Investments growing via compounding. Work toward medium-term goals. Diversify income sources.</p>
                                </div>
                            </div>
                            {/* Year 8 */}
                            <div className="flex gap-4 items-start">
                                <div className="flex flex-col items-center">
                                    <div className="w-4 h-4 rounded-full bg-[#52B788] border-2 border-[#52B788] shrink-0"></div>
                                    <div className="w-[2px] h-0 bg-transparent"></div>
                                </div>
                                <div>
                                    <p className="text-[13px] font-bold text-[#2B2F36]">Year 8–10</p>
                                    <p className="text-[14px] text-[#4A4F56]">Compound growth becomes visible. Net worth growing significantly each year. Financial choices are driven by goals, not survival.</p>
                                </div>
                            </div>
                        </div>
                        <p className="text-[12px] text-[#7A7F87] mt-6 text-center">This is a general guide, not a rigid timeline. Everyone's path will look different based on their starting point and income.</p>
                    </div>

                    {/* Challenge */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Long-Term Planning Challenge</h2>

                        <div className="bg-white p-6 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] mb-8">
                            <h4 className="text-[13px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-4">Person G</h4>
                            <ul className="space-y-2 text-[14px] text-[#4A4F56]">
                                <li className="flex justify-between"><span>Age</span><span className="font-semibold text-[#2B2F36]">25</span></li>
                                <li className="flex justify-between"><span>Monthly Income</span><span className="font-semibold text-[#2B2F36]">₹60,000</span></li>
                                <li className="flex justify-between"><span>Investments</span><span className="font-semibold text-[#7A7F87]">₹0</span></li>
                                <li className="flex justify-between"><span>Current Savings Rate</span><span className="font-semibold text-[#DC2626]">~0%</span></li>
                                <li className="flex justify-between"><span>Spending Habit</span><span className="font-semibold text-[#2B2F36]">Spends almost all income</span></li>
                            </ul>
                        </div>

                        <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50">
                            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-4">Questions To Think About</h4>
                            <ol className="list-decimal pl-5 space-y-3 text-[15px] text-[#2B2F36]">
                                <li>If Person G continues this pattern for 10 years, what happens to their financial position?</li>
                                <li>What should be their very first financial step?</li>
                                <li>How much should they aim to invest monthly for meaningful long-term growth?</li>
                                <li>What risks exist if planning is delayed by even 5 more years?</li>
                            </ol>
                            <p className="mt-5 text-[13px] text-[#7A7F87] italic">
                                Time is the most powerful asset in finance. Think about what Person G is losing with each year of inaction.
                            </p>
                        </div>
                    </section>

                    {/* Closing */}
                    <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50 mt-12 text-center">
                        <p className="text-lg text-[#2B2F36] italic leading-relaxed">
                            "A long-term plan is not about predicting the future. It is about making decisions today that give your future self more options."
                        </p>
                    </div>

                </article>

                {/* Bottom Navigation */}
                <div className="mt-24 pt-10 border-t border-[#E5E7EB]/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <Link
                        href="/finance/understanding-debt"
                        className="text-[14px] font-medium text-[#7A7F87] hover:text-[#2B2F36] transition-colors order-2 md:order-1"
                    >
                        ← Previous: Understanding Debt
                    </Link>
                    <Link
                        href="/discipline/overview"
                        className="px-8 py-3.5 bg-[#1E4D3A] text-white text-[13px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px] order-1 md:order-2 w-full md:w-auto text-center"
                    >
                        Next Hub: Discipline
                    </Link>
                </div>

            </main>
        </div>
    );
}
