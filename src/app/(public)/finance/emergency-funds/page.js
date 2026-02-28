"use client";

import Link from "next/link";

export default function EmergencyFundsLesson() {
    return (
        <div className="min-h-screen bg-[#F9F9F8] text-[#2B2F36] font-sans selection:bg-[#1E4D3A] selection:text-white pb-32">

            <main className="w-full max-w-[750px] mx-auto px-6 pt-24 md:pt-32">

                {/* Header */}
                <div className="mb-16">
                    <nav className="text-[13px] text-[#7A7F87] font-medium tracking-wide flex items-center gap-2 mb-6">
                        <Link href="/finance/overview" className="hover:text-[#1E4D3A] transition-colors">Personal Finance</Link>
                        <span>→</span>
                        <Link href="/finance/foundations" className="hover:text-[#1E4D3A] transition-colors">Financial Foundations</Link>
                        <span>→</span>
                        <span className="text-[#2B2F36]">Income & Emergency Funds</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2B2F36] leading-[1.1]">
                        Income Stability & Emergency Funds
                    </h1>
                </div>

                <article className="space-y-16 text-[17px] leading-[1.7] text-[#4A4F56]">

                    {/* Section 1 — Active vs Passive Income */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Active vs Passive Income</h2>
                        <p className="mb-6">
                            Most people have one source of income — their salary. This is active income. You work, you get paid. You stop working, the income stops. It is reliable as long as your job exists, but it is completely tied to your time and energy.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56] mb-6">
                            <li><strong className="font-semibold text-[#2B2F36]">Active Income:</strong> Salary, freelance work, hourly wages. Requires your direct effort and time. Stops when you stop.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Passive Income:</strong> Rental income, dividends from stocks, interest from deposits, business profits where you are not involved daily. Continues even when you are not working.</li>
                        </ul>
                        <p className="mb-6">
                            Passive income does not mean "easy money." Building passive income streams usually takes years of effort, saving, and investing upfront. The point is that over time, your money starts earning money for you.
                        </p>
                        <p className="border-l-2 border-[#E5E7EB] pl-4 italic text-[#7A7F87] text-[15px]">
                            The goal is not to replace active income immediately. It is to slowly build additional income streams so you are not 100% dependent on one paycheck.
                        </p>
                    </section>

                    {/* Visual: Income vs Asset Structure */}
                    <div className="bg-white p-8 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                        <h4 className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-6 text-center">Income vs Asset Structure</h4>
                        <div className="space-y-6">
                            {/* Early Career */}
                            <div>
                                <p className="text-[13px] font-bold text-[#2B2F36] mb-2">Early Career</p>
                                <div className="flex h-8 rounded-[4px] overflow-hidden border border-[#E5E7EB]/60">
                                    <div className="bg-[#1E4D3A] flex items-center justify-center text-white text-[11px] font-bold" style={{ width: "95%" }}>Active Income 95%</div>
                                    <div className="bg-[#52B788] flex items-center justify-center text-white text-[11px] font-bold" style={{ width: "5%" }}></div>
                                </div>
                            </div>
                            {/* Mid Career */}
                            <div>
                                <p className="text-[13px] font-bold text-[#2B2F36] mb-2">Mid Career (With Investing)</p>
                                <div className="flex h-8 rounded-[4px] overflow-hidden border border-[#E5E7EB]/60">
                                    <div className="bg-[#1E4D3A] flex items-center justify-center text-white text-[11px] font-bold" style={{ width: "75%" }}>Active Income 75%</div>
                                    <div className="bg-[#52B788] flex items-center justify-center text-white text-[11px] font-bold" style={{ width: "25%" }}>Passive 25%</div>
                                </div>
                            </div>
                            {/* Financial Independence */}
                            <div>
                                <p className="text-[13px] font-bold text-[#2B2F36] mb-2">Financial Independence</p>
                                <div className="flex h-8 rounded-[4px] overflow-hidden border border-[#E5E7EB]/60">
                                    <div className="bg-[#1E4D3A] flex items-center justify-center text-white text-[11px] font-bold" style={{ width: "30%" }}>Active 30%</div>
                                    <div className="bg-[#52B788] flex items-center justify-center text-white text-[11px] font-bold" style={{ width: "70%" }}>Passive Income 70%</div>
                                </div>
                            </div>
                        </div>
                        <p className="text-[12px] text-[#7A7F87] mt-4 text-center">This shift happens over years, not months. Percentages are illustrative.</p>
                    </div>

                    {/* Section 2 — Income Stability vs Growth */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Income Stability vs Growth</h2>
                        <p className="mb-6">
                            A stable income means you can predict how much money will come in each month. This makes planning easier — you know what you can afford, save, and invest.
                        </p>
                        <p className="mb-6">
                            An unstable income (freelancers, business owners, commission-based workers) can be higher on average, but harder to plan around. One month you earn ₹1,00,000, the next you earn ₹30,000.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">Stable income:</strong> Plan based on monthly amounts. Saving and budgeting is straightforward.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Unstable income:</strong> Plan based on your lowest expected month. Save aggressively in high-earning months to cover lean months.</li>
                        </ul>
                        <p className="mt-6">
                            Neither is better or worse. Both require a system. If your income varies, your emergency fund becomes even more important.
                        </p>
                    </section>

                    {/* Section 3 — What Is an Emergency Fund */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">What Is an Emergency Fund?</h2>
                        <p className="mb-6">
                            An emergency fund is money set aside specifically for unexpected situations — a job loss, a medical bill, a car repair, or any expense you did not plan for. It is not money for a vacation or a new phone. It sits untouched until you truly need it.
                        </p>
                        <div className="bg-white p-6 border-l-2 border-[#1E4D3A] rounded-r-[6px] shadow-[0_2px_10px_rgba(0,0,0,0.02)] my-6">
                            <p className="text-[14px]">
                                <strong className="text-[#2B2F36]">Purpose:</strong> An emergency fund prevents you from going into debt or selling investments at a loss when something unexpected happens. It is your financial safety net.
                            </p>
                        </div>
                        <p>
                            Without an emergency fund, even a small unexpected expense of ₹20,000–₹50,000 can push someone into credit card debt at 30%+ interest. That is how financial problems snowball.
                        </p>
                    </section>

                    {/* Section 4 — How Much Is Enough */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">How Much Is Enough?</h2>
                        <p className="mb-6">
                            The right amount depends on how stable your income is and what your monthly expenses look like.
                        </p>

                        <div className="overflow-x-auto border border-[#E5E7EB] rounded-[8px] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.02)] mb-6">
                            <table className="w-full text-left text-[14px]">
                                <thead className="bg-[#F9F9F8] border-b border-[#E5E7EB] text-[#7A7F87] uppercase tracking-wide text-[11px] font-bold">
                                    <tr>
                                        <th className="px-6 py-4">Situation</th>
                                        <th className="px-6 py-4">Recommended Fund</th>
                                    </tr>
                                </thead>
                                <tbody className="text-[#2B2F36]">
                                    <tr className="border-b border-[#E5E7EB]/50">
                                        <td className="px-6 py-4">Stable salaried job</td>
                                        <td className="px-6 py-4 font-semibold">3–6 months of expenses</td>
                                    </tr>
                                    <tr className="border-b border-[#E5E7EB]/50">
                                        <td className="px-6 py-4">Freelancer / variable income</td>
                                        <td className="px-6 py-4 font-semibold">6–12 months of expenses</td>
                                    </tr>
                                    <tr>
                                        <td className="px-6 py-4">Single income household</td>
                                        <td className="px-6 py-4 font-semibold">6+ months of expenses</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p className="border-l-2 border-[#E5E7EB] pl-4 italic text-[#7A7F87] text-[15px]">
                            "Expenses" here means your essential monthly costs — rent, food, utilities, insurance, EMIs. Not your total spending including takeout and subscriptions.
                        </p>
                    </section>

                    {/* Section 5 — Where to Keep It */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Where to Keep Emergency Funds</h2>
                        <p className="mb-6">
                            The whole point of an emergency fund is that it is available when you need it. So it should be in a place where you can get it quickly, without penalties or waiting periods.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">Savings Account:</strong> The simplest option. Low interest but instant access. Good for the first ₹50,000–₹1,00,000.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">High-Yield Savings Account:</strong> Offers slightly better interest while keeping your money liquid. Available from many banks.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Liquid Mutual Funds:</strong> Can be withdrawn within 1–2 business days. Slightly better returns than savings accounts. Good for the portion beyond your immediate needs.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Short-Term Fixed Deposits:</strong> Slightly higher returns but may have early withdrawal penalties. Use only for the part you are unlikely to need immediately.</li>
                        </ul>
                        <p className="mt-6">
                            <strong className="font-semibold text-[#2B2F36]">Do not keep your emergency fund in stocks, crypto, or any volatile investment.</strong> When markets crash is exactly when you are most likely to need it — and that is exactly when it would be worth the least.
                        </p>
                    </section>

                    {/* Case Study */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Case Study</h2>

                        <div className="bg-white p-6 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] mb-8">
                            <h4 className="text-[13px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-4">Person C</h4>
                            <ul className="space-y-2 text-[14px] text-[#4A4F56]">
                                <li className="flex justify-between"><span>Monthly Expenses</span><span className="font-semibold text-[#2B2F36]">₹40,000</span></li>
                                <li className="flex justify-between"><span>Total Savings</span><span className="font-semibold text-[#1E4D3A]">₹50,000</span></li>
                                <li className="flex justify-between"><span>Investment Strategy</span><span className="font-semibold text-[#2B2F36]">Aggressive — volatile stocks</span></li>
                            </ul>
                            <div className="mt-4 pt-3 border-t border-[#E5E7EB]/60">
                                <p className="text-[13px] text-[#7A7F87]">Emergency coverage: <span className="font-bold text-[#DC2626]">~1.25 months</span></p>
                            </div>
                        </div>

                        <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50">
                            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-4">Questions To Think About</h4>
                            <ol className="list-decimal pl-5 space-y-3 text-[15px] text-[#2B2F36]">
                                <li>Is Person C in a financially stable position?</li>
                                <li>What is the biggest risk they are taking right now?</li>
                                <li>Should they pause investing to build an emergency fund first?</li>
                                <li>What happens if they lose their income for two months with only ₹50,000 saved?</li>
                            </ol>
                            <p className="mt-5 text-[13px] text-[#7A7F87] italic">
                                Think through each question. There's no single right answer, but there are clearly risky positions to identify.
                            </p>
                        </div>
                    </section>

                </article>

                {/* Bottom Navigation */}
                <div className="mt-24 pt-10 border-t border-[#E5E7EB]/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <Link
                        href="/finance/net-worth"
                        className="text-[14px] font-medium text-[#7A7F87] hover:text-[#2B2F36] transition-colors order-2 md:order-1"
                    >
                        ← Previous: Net Worth & Financial Position
                    </Link>
                    <Link
                        href="/finance/budgeting"
                        className="px-8 py-3.5 bg-[#1E4D3A] text-white text-[13px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px] order-1 md:order-2 w-full md:w-auto text-center"
                    >
                        Continue to Budgeting & Saving
                    </Link>
                </div>

            </main>
        </div>
    );
}
