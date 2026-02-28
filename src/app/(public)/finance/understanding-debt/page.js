"use client";

import Link from "next/link";

export default function UnderstandingDebtLesson() {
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
                        <span className="text-[#2B2F36]">Understanding Debt</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2B2F36] leading-[1.1]">
                        Understanding Debt Properly
                    </h1>
                </div>

                <article className="space-y-16 text-[17px] leading-[1.7] text-[#4A4F56]">

                    {/* Section 1 — Good Debt vs Bad Debt */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Good Debt vs Bad Debt</h2>
                        <p className="mb-6">
                            Not all debt is the same. The key difference is what the borrowed money goes towards. Debt that helps you build something valuable is fundamentally different from debt that funds things that lose value the moment you buy them.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div className="bg-white p-6 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                                <h4 className="text-[13px] font-bold tracking-[0.1em] uppercase text-[#1E4D3A] mb-4">Productive Debt</h4>
                                <ul className="space-y-3 text-[14px] text-[#4A4F56]">
                                    <li className="flex items-start gap-2"><span className="text-[#1E4D3A] mt-1">•</span> Education loan that increases your earning power</li>
                                    <li className="flex items-start gap-2"><span className="text-[#1E4D3A] mt-1">•</span> Home loan for a property that appreciates</li>
                                    <li className="flex items-start gap-2"><span className="text-[#1E4D3A] mt-1">•</span> Business loan that generates revenue</li>
                                </ul>
                            </div>
                            <div className="bg-white p-6 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                                <h4 className="text-[13px] font-bold tracking-[0.1em] uppercase text-[#DC2626] mb-4">Consumptive Debt</h4>
                                <ul className="space-y-3 text-[14px] text-[#4A4F56]">
                                    <li className="flex items-start gap-2"><span className="text-[#DC2626] mt-1">•</span> Credit card debt for shopping, dining, vacations</li>
                                    <li className="flex items-start gap-2"><span className="text-[#DC2626] mt-1">•</span> Personal loans for lifestyle spending</li>
                                    <li className="flex items-start gap-2"><span className="text-[#DC2626] mt-1">•</span> Financing gadgets or clothes on EMI</li>
                                </ul>
                            </div>
                        </div>

                        <p>
                            Productive debt has the potential to pay for itself over time. Consumptive debt costs you money and gives you nothing that grows in value. The item depreciates, the interest keeps compounding, and you end up paying far more than the original price.
                        </p>
                    </section>

                    {/* Section 2 — Interest Rates Explained */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Interest Rates — Explained Simply</h2>
                        <p className="mb-6">
                            An interest rate is the cost of borrowing money. When you take a loan, the lender charges you a percentage on top of what you borrowed. That percentage is the interest rate.
                        </p>
                        <p className="mb-6">
                            A ₹1,00,000 loan at 12% annual interest means you owe ₹12,000 per year just for the privilege of borrowing. If you only make minimum payments, most of your payment goes to interest — not reducing the actual amount you owe.
                        </p>

                        {/* Visual: Debt Interest Compounding */}
                        <div className="bg-white p-8 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] mb-6">
                            <h4 className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-6 text-center">How Interest Compounds Against You</h4>
                            <p className="text-[13px] text-[#7A7F87] text-center mb-4">₹1,00,000 credit card debt at 30% interest (minimum payments only)</p>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <span className="w-20 text-[13px] font-bold text-[#2B2F36]">Year 1</span>
                                    <div className="flex-1 h-7 bg-[#F2F3F4] rounded-full overflow-hidden">
                                        <div className="h-full bg-[#FCA5A5] rounded-full" style={{ width: "40%" }}></div>
                                    </div>
                                    <span className="text-[13px] font-semibold text-[#DC2626] w-28 text-right">Still owe ~₹95K</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="w-20 text-[13px] font-bold text-[#2B2F36]">Year 3</span>
                                    <div className="flex-1 h-7 bg-[#F2F3F4] rounded-full overflow-hidden">
                                        <div className="h-full bg-[#F87171] rounded-full" style={{ width: "60%" }}></div>
                                    </div>
                                    <span className="text-[13px] font-semibold text-[#DC2626] w-28 text-right">Still owe ~₹82K</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="w-20 text-[13px] font-bold text-[#2B2F36]">Year 5</span>
                                    <div className="flex-1 h-7 bg-[#F2F3F4] rounded-full overflow-hidden">
                                        <div className="h-full bg-[#EF4444] rounded-full" style={{ width: "75%" }}></div>
                                    </div>
                                    <span className="text-[13px] font-semibold text-[#DC2626] w-28 text-right">Still owe ~₹65K</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="w-20 text-[13px] font-bold text-[#2B2F36]">Total Paid</span>
                                    <div className="flex-1 h-7 bg-[#F2F3F4] rounded-full overflow-hidden">
                                        <div className="h-full bg-[#DC2626] rounded-full" style={{ width: "100%" }}></div>
                                    </div>
                                    <span className="text-[13px] font-semibold text-[#DC2626] w-28 text-right">₹1,80,000+</span>
                                </div>
                            </div>
                            <p className="text-[12px] text-[#7A7F87] mt-4 text-center">You borrowed ₹1,00,000 but end up paying nearly ₹1,80,000. That is the cost of minimum payments on high-interest debt.</p>
                        </div>

                        <div className="bg-white p-6 border-l-2 border-[#1E4D3A] rounded-r-[6px] shadow-[0_2px_10px_rgba(0,0,0,0.02)] my-6">
                            <p className="text-[14px]">
                                <strong className="text-[#2B2F36]">Key Insight:</strong> High-interest debt works against you in the same way compound growth works for you. The longer you carry it, the more it costs.
                            </p>
                        </div>
                    </section>

                    {/* Section 3 — Debt-to-Income Ratio */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Debt-to-Income Ratio</h2>
                        <p className="mb-6">
                            This ratio tells you what percentage of your monthly income goes towards paying debt. It is a simple way to check if your debt is manageable or becoming a problem.
                        </p>
                        <div className="bg-white p-6 border-l-2 border-[#1E4D3A] rounded-r-[6px] shadow-[0_2px_10px_rgba(0,0,0,0.02)] my-6">
                            <p className="text-[14px]">
                                <strong className="text-[#2B2F36]">Formula:</strong> DTI Ratio = (Total Monthly Debt Payments ÷ Monthly Income) × 100
                            </p>
                        </div>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">Below 20%:</strong> Comfortable. Debt is not a strain on your finances.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">20–35%:</strong> Manageable but watch it. You have limited room for more borrowing.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">35–40%:</strong> Getting tight. Prioritize paying down existing debt before taking on more.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Above 40%:</strong> Warning zone. A large portion of your income is going to debt repayment, leaving little room for savings or emergencies.</li>
                        </ul>
                        <p className="mt-6 border-l-2 border-[#E5E7EB] pl-4 italic text-[#7A7F87] text-[15px]">
                            These are general guidelines. A DTI below 35–40% is considered manageable by most standards. The lower, the better.
                        </p>
                    </section>

                    {/* Section 4 — Snowball vs Avalanche */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Snowball vs Avalanche Method</h2>
                        <p className="mb-6">
                            When you have multiple debts, you need a strategy. These are the two most common approaches, and both work. The right one depends on how you think.
                        </p>

                        {/* Visual: Comparison */}
                        <div className="bg-white p-8 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] mb-6">
                            <h4 className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-6 text-center">Snowball vs Avalanche</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="p-5 bg-[#F9F9F8] rounded-[6px] border border-[#E5E7EB]/60">
                                    <h5 className="text-[14px] font-bold text-[#2B2F36] mb-3">❄️ Snowball Method</h5>
                                    <p className="text-[13px] text-[#4A4F56] mb-3">Pay off the <strong className="text-[#2B2F36]">smallest balance first</strong>, regardless of interest rate.</p>
                                    <ul className="space-y-2 text-[13px] text-[#4A4F56]">
                                        <li className="flex items-start gap-2"><span className="text-[#1E4D3A]">✓</span> Quick psychological wins</li>
                                        <li className="flex items-start gap-2"><span className="text-[#1E4D3A]">✓</span> Builds momentum</li>
                                        <li className="flex items-start gap-2"><span className="text-[#DC2626]">✗</span> May cost more in total interest</li>
                                    </ul>
                                </div>
                                <div className="p-5 bg-[#F9F9F8] rounded-[6px] border border-[#E5E7EB]/60">
                                    <h5 className="text-[14px] font-bold text-[#2B2F36] mb-3">🏔️ Avalanche Method</h5>
                                    <p className="text-[13px] text-[#4A4F56] mb-3">Pay off the <strong className="text-[#2B2F36]">highest interest rate first</strong>, regardless of balance size.</p>
                                    <ul className="space-y-2 text-[13px] text-[#4A4F56]">
                                        <li className="flex items-start gap-2"><span className="text-[#1E4D3A]">✓</span> Saves the most money over time</li>
                                        <li className="flex items-start gap-2"><span className="text-[#1E4D3A]">✓</span> Mathematically optimal</li>
                                        <li className="flex items-start gap-2"><span className="text-[#DC2626]">✗</span> Can feel slow if the biggest rate is also the biggest balance</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <p>
                            Both methods work. The snowball method is better for people who need momentum and motivation. The avalanche method saves you the most money. Pick the one that you will actually stick with.
                        </p>
                    </section>

                    {/* Case Study */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Case Study</h2>

                        <div className="bg-white p-6 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] mb-8">
                            <h4 className="text-[13px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-4">Person F</h4>
                            <ul className="space-y-2 text-[14px] text-[#4A4F56]">
                                <li className="flex justify-between"><span>Credit Card Debt</span><span className="font-semibold text-[#DC2626]">₹2,00,000 at 30% interest</span></li>
                                <li className="flex justify-between"><span>Car Loan</span><span className="font-semibold text-[#2B2F36]">₹3,00,000 at 9% interest</span></li>
                            </ul>
                            <div className="mt-4 pt-3 border-t border-[#E5E7EB]/60">
                                <p className="text-[13px] text-[#7A7F87]">Total Debt: <span className="font-bold text-[#DC2626]">₹5,00,000</span></p>
                            </div>
                        </div>

                        <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50">
                            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-4">Questions To Think About</h4>
                            <ol className="list-decimal pl-5 space-y-3 text-[15px] text-[#2B2F36]">
                                <li>Which debt should Person F prioritize paying off first? Why?</li>
                                <li>Using the avalanche method, which debt gets attacked first?</li>
                                <li>What risk exists if Person F only makes minimum payments on both?</li>
                                <li>How much more will the credit card debt cost over time compared to the car loan?</li>
                            </ol>
                            <p className="mt-5 text-[13px] text-[#7A7F87] italic">
                                The numbers tell a clear story. Work through the logic yourself.
                            </p>
                        </div>
                    </section>

                </article>

                {/* Bottom Navigation */}
                <div className="mt-24 pt-10 border-t border-[#E5E7EB]/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <Link
                        href="/finance/planning"
                        className="text-[14px] font-medium text-[#7A7F87] hover:text-[#2B2F36] transition-colors order-2 md:order-1"
                    >
                        ← Previous: Debt & Long-Term Planning
                    </Link>
                    <Link
                        href="/finance/long-term-plan"
                        className="px-8 py-3.5 bg-[#1E4D3A] text-white text-[13px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px] order-1 md:order-2 w-full md:w-auto text-center"
                    >
                        Continue to Long-Term Financial Plan
                    </Link>
                </div>

            </main>
        </div>
    );
}
