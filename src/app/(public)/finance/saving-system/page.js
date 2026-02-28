"use client";

import Link from "next/link";

export default function SavingSystemLesson() {
    return (
        <div className="min-h-screen bg-[#F9F9F8] text-[#2B2F36] font-sans selection:bg-[#1E4D3A] selection:text-white pb-32">

            <main className="w-full max-w-[750px] mx-auto px-6 pt-24 md:pt-32">

                {/* Header */}
                <div className="mb-16">
                    <nav className="text-[13px] text-[#7A7F87] font-medium tracking-wide flex items-center gap-2 mb-6">
                        <Link href="/finance/overview" className="hover:text-[#1E4D3A] transition-colors">Personal Finance</Link>
                        <span>→</span>
                        <Link href="/finance/budgeting" className="hover:text-[#1E4D3A] transition-colors">Budgeting & Saving</Link>
                        <span>→</span>
                        <span className="text-[#2B2F36]">Building a Saving System</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2B2F36] leading-[1.1]">
                        Building a Saving System
                    </h1>
                </div>

                <article className="space-y-16 text-[17px] leading-[1.7] text-[#4A4F56]">

                    {/* Section 1 — Pay Yourself First */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Pay Yourself First</h2>
                        <p className="mb-6">
                            Most people spend their income and then try to save whatever is left. The problem is — there is usually nothing left. Bills come up, small purchases pile up, and by the end of the month, your savings are zero.
                        </p>
                        <p className="mb-6">
                            The "Pay Yourself First" principle flips this. The moment your salary comes in, a fixed amount goes straight into savings or investments — before you spend anything. Whatever is left after that is what you live on.
                        </p>
                        <div className="bg-white p-6 border-l-2 border-[#1E4D3A] rounded-r-[6px] shadow-[0_2px_10px_rgba(0,0,0,0.02)] my-6">
                            <p className="text-[14px]">
                                <strong className="text-[#2B2F36]">Simple Rule:</strong> Do not save what is left after spending. Spend what is left after saving. The order matters more than the amount.
                            </p>
                        </div>
                        <p>
                            Even if you start with just 10% of your income, doing it consistently every single month is far more effective than saving large amounts occasionally.
                        </p>
                    </section>

                    {/* Section 2 — Automating Savings */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Automating Savings</h2>
                        <p className="mb-6">
                            If saving depends on you remembering to do it every month, it will eventually fail. The best saving system is one that works without your involvement — automatic transfers that move money into savings the day your salary arrives.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56] mb-6">
                            <li><strong className="font-semibold text-[#2B2F36]">Set up a standing instruction:</strong> Most banks let you create automatic transfers. Set one for the day after your salary credit date.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Use a separate savings account:</strong> Keep your spending money and your savings in different accounts. Out of sight, out of mind.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">SIP (Systematic Investment Plan):</strong> For investments, set up a monthly SIP into mutual funds or index funds. It automatically invests a fixed amount each month.</li>
                        </ul>

                        {/* Visual: Savings Automation Flow */}
                        <div className="bg-white p-8 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                            <h4 className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-6 text-center">Savings Automation Flow</h4>
                            <div className="flex flex-col items-center gap-3 text-center text-[#2B2F36] font-medium text-[14px]">
                                <div className="px-6 py-4 bg-[#F2F3F4] border border-[#E5E7EB] rounded-[6px] w-full max-w-[300px]">💰 Salary Credited</div>
                                <span className="text-[#7A7F87]">↓ Day 1</span>
                                <div className="flex flex-col md:flex-row gap-3 w-full max-w-[500px]">
                                    <div className="flex-1 px-4 py-4 bg-[#1E4D3A] text-white rounded-[6px] text-[13px]">20% → Savings Account (Auto)</div>
                                    <div className="flex-1 px-4 py-4 bg-[#2D6A4F] text-white rounded-[6px] text-[13px]">SIP → Investment Fund (Auto)</div>
                                </div>
                                <span className="text-[#7A7F87]">↓</span>
                                <div className="px-6 py-4 bg-white border border-[#E5E7EB] rounded-[6px] w-full max-w-[300px]">Remaining → Spending Account</div>
                                <span className="text-[#7A7F87]">↓</span>
                                <div className="px-6 py-4 bg-[#F2F3F4] border border-[#E5E7EB] rounded-[6px] w-full max-w-[300px] text-[13px]">Live on what is left. No decisions needed.</div>
                            </div>
                        </div>
                    </section>

                    {/* Section 3 — Short-Term vs Long-Term Saving */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Short-Term vs Long-Term Saving</h2>
                        <p className="mb-6">
                            Not all savings are the same. You need different buckets for different purposes, and each bucket should be kept in a different place.
                        </p>

                        <div className="overflow-x-auto border border-[#E5E7EB] rounded-[8px] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.02)] mb-6">
                            <table className="w-full text-left text-[14px]">
                                <thead className="bg-[#F9F9F8] border-b border-[#E5E7EB] text-[#7A7F87] uppercase tracking-wide text-[11px] font-bold">
                                    <tr>
                                        <th className="px-6 py-4">Type</th>
                                        <th className="px-6 py-4">Time Frame</th>
                                        <th className="px-6 py-4">Where to Keep</th>
                                        <th className="px-6 py-4">Examples</th>
                                    </tr>
                                </thead>
                                <tbody className="text-[#2B2F36]">
                                    <tr className="border-b border-[#E5E7EB]/50">
                                        <td className="px-6 py-4 font-semibold">Short-Term</td>
                                        <td className="px-6 py-4 text-[#7A7F87]">0–2 years</td>
                                        <td className="px-6 py-4 text-[#7A7F87]">Savings account, FDs</td>
                                        <td className="px-6 py-4">Vacation, gadget, emergency fund</td>
                                    </tr>
                                    <tr className="border-b border-[#E5E7EB]/50">
                                        <td className="px-6 py-4 font-semibold">Medium-Term</td>
                                        <td className="px-6 py-4 text-[#7A7F87]">2–5 years</td>
                                        <td className="px-6 py-4 text-[#7A7F87]">Debt funds, balanced funds</td>
                                        <td className="px-6 py-4">Car, wedding, down payment</td>
                                    </tr>
                                    <tr>
                                        <td className="px-6 py-4 font-semibold">Long-Term</td>
                                        <td className="px-6 py-4 text-[#7A7F87]">5+ years</td>
                                        <td className="px-6 py-4 text-[#7A7F87]">Equity funds, PPF, NPS</td>
                                        <td className="px-6 py-4">Home, retirement, children's education</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p>
                            Short-term money should be safe and accessible. Long-term money can afford more risk because time smooths out short-term fluctuations.
                        </p>
                    </section>

                    {/* Section 4 — Compound Growth */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Compound Growth — Explained Simply</h2>
                        <p className="mb-6">
                            Compound growth means your money earns returns, and then those returns also earn returns. Over time, this snowball effect becomes very powerful.
                        </p>
                        <p className="mb-6">
                            Here is a simple example: If you invest ₹10,000 and it grows by 10% in a year, you have ₹11,000. The next year, 10% is not on ₹10,000 — it is on ₹11,000. So you get ₹1,100, not ₹1,000. That extra ₹100 does not seem like much, but stretch this over 20 or 30 years and the difference becomes enormous.
                        </p>

                        {/* Visual: Compound Growth Example */}
                        <div className="bg-white p-8 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] mb-6">
                            <h4 className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-6 text-center">₹5,000/month invested at 10% annual return</h4>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <span className="w-20 text-[13px] font-bold text-[#2B2F36]">5 Years</span>
                                    <div className="flex-1 h-7 bg-[#F2F3F4] rounded-full overflow-hidden">
                                        <div className="h-full bg-[#95D5B2] rounded-full" style={{ width: "12%" }}></div>
                                    </div>
                                    <span className="text-[13px] font-semibold text-[#2B2F36] w-24 text-right">~₹3.9L</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="w-20 text-[13px] font-bold text-[#2B2F36]">10 Years</span>
                                    <div className="flex-1 h-7 bg-[#F2F3F4] rounded-full overflow-hidden">
                                        <div className="h-full bg-[#52B788] rounded-full" style={{ width: "30%" }}></div>
                                    </div>
                                    <span className="text-[13px] font-semibold text-[#2B2F36] w-24 text-right">~₹10.3L</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="w-20 text-[13px] font-bold text-[#2B2F36]">20 Years</span>
                                    <div className="flex-1 h-7 bg-[#F2F3F4] rounded-full overflow-hidden">
                                        <div className="h-full bg-[#2D6A4F] rounded-full" style={{ width: "60%" }}></div>
                                    </div>
                                    <span className="text-[13px] font-semibold text-[#2B2F36] w-24 text-right">~₹38.3L</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="w-20 text-[13px] font-bold text-[#2B2F36]">30 Years</span>
                                    <div className="flex-1 h-7 bg-[#F2F3F4] rounded-full overflow-hidden">
                                        <div className="h-full bg-[#1E4D3A] rounded-full" style={{ width: "100%" }}></div>
                                    </div>
                                    <span className="text-[13px] font-semibold text-[#2B2F36] w-24 text-right">~₹1.13Cr</span>
                                </div>
                            </div>
                            <p className="text-[12px] text-[#7A7F87] mt-4 text-center">Returns are illustrative. Actual returns vary. The key insight is exponential growth over time.</p>
                        </div>

                        <p className="border-l-2 border-[#E5E7EB] pl-4 italic text-[#7A7F87] text-[15px]">
                            The most important factor in compounding is time. The earlier you start, the more time your money has to grow. Even small amounts become significant over decades.
                        </p>
                    </section>

                    {/* Section 5 — Savings Rate Guidance */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">How Much Should You Save?</h2>
                        <p className="mb-6">
                            There is no perfect number — it depends on your income, expenses, and goals. But here are general ranges that most financial planners would agree on:
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56] mb-6">
                            <li><strong className="font-semibold text-[#2B2F36]">10–20% of income:</strong> The minimum range for financial stability. This covers building an emergency fund and slow long-term growth.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">20–30% of income:</strong> Strong long-term planning. At this rate, you are building wealth that compounds meaningfully over time.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">30%+ of income:</strong> Aggressive saving. This accelerates financial independence but requires a tight control on lifestyle expenses.</li>
                        </ul>
                        <p>
                            If 20% feels impossible right now, start with 5–10% and increase by 1–2% every few months. The habit matters more than the number at the beginning. What matters is that the number is greater than zero and growing over time.
                        </p>
                    </section>

                    {/* Challenge */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Challenge</h2>
                        <p className="mb-6">
                            Compare these two people. Both invest at the same annual return rate. The only difference is their savings rate.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                            {/* Person D */}
                            <div className="bg-white p-6 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                                <h4 className="text-[13px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-4">Person D</h4>
                                <ul className="space-y-2 text-[14px] text-[#4A4F56]">
                                    <li className="flex justify-between"><span>Monthly Income</span><span className="font-semibold text-[#2B2F36]">₹60,000</span></li>
                                    <li className="flex justify-between"><span>Savings Rate</span><span className="font-semibold text-[#DC2626]">5% (₹3,000/mo)</span></li>
                                    <li className="flex justify-between"><span>Annual Return</span><span className="font-semibold text-[#7A7F87]">10%</span></li>
                                </ul>
                            </div>
                            {/* Person E */}
                            <div className="bg-white p-6 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                                <h4 className="text-[13px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-4">Person E</h4>
                                <ul className="space-y-2 text-[14px] text-[#4A4F56]">
                                    <li className="flex justify-between"><span>Monthly Income</span><span className="font-semibold text-[#2B2F36]">₹60,000</span></li>
                                    <li className="flex justify-between"><span>Savings Rate</span><span className="font-semibold text-[#1E4D3A]">25% (₹15,000/mo)</span></li>
                                    <li className="flex justify-between"><span>Annual Return</span><span className="font-semibold text-[#7A7F87]">10%</span></li>
                                </ul>
                            </div>
                        </div>

                        <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50">
                            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-4">Questions To Think About</h4>
                            <ol className="list-decimal pl-5 space-y-3 text-[15px] text-[#2B2F36]">
                                <li>Who builds wealth faster over 10, 20, 30 years? By how much?</li>
                                <li>Why does savings rate matter more than investment returns in the early years?</li>
                                <li>What realistic savings target should a beginner set?</li>
                                <li>If Person D doubled their savings rate, how would it change their outcome?</li>
                            </ol>
                            <p className="mt-5 text-[13px] text-[#7A7F87] italic">
                                The math is clear — but thinking through it yourself is where the real understanding comes from.
                            </p>
                        </div>
                    </section>

                </article>

                {/* Bottom Navigation */}
                <div className="mt-24 pt-10 border-t border-[#E5E7EB]/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <Link
                        href="/finance/budget-frameworks"
                        className="text-[14px] font-medium text-[#7A7F87] hover:text-[#2B2F36] transition-colors order-2 md:order-1"
                    >
                        ← Previous: Budget Frameworks
                    </Link>
                    <Link
                        href="/finance/planning"
                        className="px-8 py-3.5 bg-[#1E4D3A] text-white text-[13px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px] order-1 md:order-2 w-full md:w-auto text-center"
                    >
                        Continue to Debt & Planning
                    </Link>
                </div>

            </main>
        </div>
    );
}
