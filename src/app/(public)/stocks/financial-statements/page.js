"use client";

import Link from "next/link";

export default function FinancialStatements() {
    return (
        <div className="min-h-screen bg-[#F9F9F8] text-[#2B2F36] font-sans selection:bg-[#1E4D3A] selection:text-white pb-32">

            {/* Main Content Container */}
            <main className="w-full max-w-[750px] mx-auto px-6 pt-24 md:pt-32">

                {/* Header Sequence */}
                <div className="mb-16">
                    <nav className="text-[13px] text-[#7A7F87] font-medium tracking-wide flex items-center gap-2 mb-6">
                        <Link href="/stocks/overview" className="hover:text-[#1E4D3A] transition-colors">Stocks</Link>
                        <span>→</span>
                        <Link href="/stocks/valuation" className="hover:text-[#1E4D3A] transition-colors">Company Analysis</Link>
                        <span>→</span>
                        <span className="text-[#2B2F36]">Financial Statements</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2B2F36] leading-[1.1]">
                        Understanding Financial Statements
                    </h1>
                </div>

                {/* Lesson Sections */}
                <article className="space-y-16 text-[17px] leading-[1.7] text-[#4A4F56]">

                    {/* Section 1 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Why Financial Statements Matter</h2>
                        <p className="mb-6">
                            When you buy a stock, you are buying part of a business. To truly understand a business, you must look at its financial statements. These documents tell the exact truth about how much money the business makes and spends.
                        </p>
                        <p className="mb-8">
                            There are three main statements every investor needs to understand:
                        </p>

                        {/* Visual: 3-column diagram */}
                        <div className="flex flex-col md:flex-row gap-4 mb-8">
                            <div className="flex-1 bg-white border border-[#E5E7EB] rounded-[8px] p-6 text-center shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                                <h4 className="text-[13px] font-bold tracking-[0.1em] uppercase text-[#1E4D3A] mb-2">Income Statement</h4>
                                <p className="text-[12px] text-[#7A7F87]">Profit over time</p>
                            </div>
                            <div className="flex-1 bg-white border border-[#E5E7EB] rounded-[8px] p-6 text-center shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                                <h4 className="text-[13px] font-bold tracking-[0.1em] uppercase text-[#1E4D3A] mb-2">Balance Sheet</h4>
                                <p className="text-[12px] text-[#7A7F87]">Snapshot of health</p>
                            </div>
                            <div className="flex-1 bg-white border border-[#E5E7EB] rounded-[8px] p-6 text-center shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                                <h4 className="text-[13px] font-bold tracking-[0.1em] uppercase text-[#1E4D3A] mb-2">Cash Flow</h4>
                                <p className="text-[12px] text-[#7A7F87]">Real money movement</p>
                            </div>
                        </div>
                    </section>

                    {/* Section 2 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Income Statement (Profit & Loss)</h2>
                        <p className="mb-6">
                            The income statement shows how much money came in and what expenses had to be paid over a specific period (usually a year or a quarter).
                        </p>

                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56] mb-8">
                            <li><strong className="font-semibold text-[#2B2F36]">Revenue:</strong> All the money the company earned from sales.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Gross Profit:</strong> Revenue minus the direct cost of making the product.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Operating Income:</strong> Profit after deducting rent, salaries, and marketing.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Net Income:</strong> The final "bottom line" profit after all taxes and interest are paid.</li>
                        </ul>

                        {/* Visual: Vertical Diagram */}
                        <div className="bg-[#F2F3F4] rounded-[8px] border border-[#E5E7EB]/50 p-6 mb-10 w-full max-w-[300px] mx-auto flex flex-col items-center">
                            <div className="px-6 py-3 bg-white border border-[#E5E7EB] rounded-[4px] w-full text-center font-bold text-[#2B2F36]">Revenue</div>
                            <div className="h-6 w-[2px] bg-[#64748B] flex items-center justify-center -my-2 z-10">
                                <span className="bg-[#F2F3F4] px-1 text-[18px] text-[#64748B]">–</span>
                            </div>
                            <div className="px-6 py-3 bg-white border border-[#E5E7EB] rounded-[4px] w-full text-center text-[#7A7F87] text-[15px]">Costs & Expenses</div>
                            <div className="h-6 w-[2px] bg-[#1E4D3A] flex items-center justify-center -my-2 z-10">
                                <span className="bg-[#F2F3F4] px-1 text-[18px] text-[#1E4D3A]">=</span>
                            </div>
                            <div className="px-6 py-3 bg-[#1E4D3A] text-white rounded-[4px] w-full text-center font-bold tracking-wide">Net Profit</div>
                        </div>

                        <h3 className="text-lg font-bold text-[#2B2F36] mb-4">What to Look For:</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="bg-white border text-[14px] border-[#E5E7EB] rounded-[8px] p-6">
                                <h4 className="font-bold text-[#1E4D3A] mb-3 flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-[#1E4D3A]"></span>
                                    Healthy Signs
                                </h4>
                                <ul className="space-y-2 text-[#4A4F56]">
                                    <li>• Revenue growing consistently (5–10%+ annually)</li>
                                    <li>• Positive net profit</li>
                                    <li>• Margins stable or improving</li>
                                </ul>
                            </div>
                            <div className="bg-white border text-[14px] border-[#E5E7EB] rounded-[8px] p-6">
                                <h4 className="font-bold text-[#2B2F36] mb-3 flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-[#64748B]"></span>
                                    Warning Signs
                                </h4>
                                <ul className="space-y-2 text-[#4A4F56]">
                                    <li>• Revenue declining multiple years</li>
                                    <li>• Profit shrinking faster than revenue</li>
                                    <li>• Negative earnings with no clear turnaround</li>
                                </ul>
                            </div>
                        </div>

                        <div className="bg-white p-6 border-l-2 border-[#1E4D3A] rounded-r-[6px] shadow-[0_2px_10px_rgba(0,0,0,0.02)] mt-8">
                            <p className="text-[14px]">
                                <strong className="text-[#2B2F36]">Understanding Margins:</strong> Gross margin is (Revenue – Cost of Goods) as a percentage of Revenue. 40%+ is strong in many industries. Below 15% can indicate weak pricing power. <em className="text-[#7A7F87]">Remember: Margins vary heavily by industry.</em>
                            </p>
                        </div>
                    </section>

                    {/* Section 3 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Balance Sheet (Financial Position)</h2>
                        <p className="mb-6">
                            The balance sheet tells you whether the company has the financial strength to survive hard times. It shows everything the company has, and everything it owes to others.
                        </p>

                        {/* Visual: Balance Sheet Equation */}
                        <div className="flex items-center justify-center gap-4 text-center my-10 text-[15px] md:text-[18px] font-bold text-[#2B2F36]">
                            <div className="px-6 py-4 bg-[#F2F3F4] border border-[#E5E7EB] rounded-[6px]">Assets</div>
                            <span className="text-[#1E4D3A]">=</span>
                            <div className="px-6 py-4 bg-white border border-[#E5E7EB] rounded-[6px]">Liabilities</div>
                            <span className="text-[#7A7F87]">+</span>
                            <div className="px-6 py-4 bg-[#1E4D3A] text-white rounded-[6px]">Equity</div>
                        </div>

                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56] mb-6">
                            <li><strong className="font-semibold text-[#2B2F36]">Debt-to-Equity Ratio:</strong> Below 1.0 is generally conservative. 1–2 is moderate. Above 2 can be risky, but note that banks and utilities naturally carry more debt safely.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Current Ratio:</strong> This is Current Assets divided by Current Liabilities. A ratio above 1.5 is generally comfortable, showing they can pay off short-term debts.</li>
                        </ul>
                    </section>

                    {/* Section 4 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Cash Flow Statement</h2>
                        <p className="mb-6">
                            Profit on an income statement is accounting. Cash flow is reality. A company must generate actual cash to survive and pay dividends.
                        </p>
                        <p className="mb-8">
                            There is Operating Cash Flow (cash from daily business) and Free Cash Flow. <strong className="font-semibold text-[#2B2F36]">Free Cash Flow (FCF)</strong> is the actual cash left in the bank account after all operational expenses and investments in the business (like new factories or servers) are paid.
                        </p>

                        {/* Visual: Cash Flow Flowchart */}
                        <div className="bg-[#F2F3F4] rounded-[8px] p-8 border border-[#E5E7EB]/50">
                            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                                <div className="text-center font-bold text-[#2B2F36] text-[13px] uppercase tracking-wide">Revenue</div>
                                <span className="text-[#64748B]">→</span>
                                <div className="text-center font-bold text-[#7A7F87] text-[13px] uppercase tracking-wide px-3 py-1 border border-[#E5E7EB] bg-white rounded-[4px]">- Expenses</div>
                                <span className="text-[#64748B]">→</span>
                                <div className="text-center font-bold text-[#2B2F36] text-[13px] uppercase tracking-wide">Cash Flow</div>
                                <span className="text-[#64748B]">→</span>
                                <div className="text-center font-bold text-[#1E4D3A] text-[13px] uppercase tracking-wide px-4 py-2 bg-white rounded-[4px] shadow-sm border border-[#E5E7EB]">- Reinvestments = FCF</div>
                            </div>
                        </div>

                        <div className="mt-8 grid md:grid-cols-2 gap-6">
                            <div className="border border-[#E5E7EB] bg-white rounded-[6px] p-5">
                                <span className="text-[12px] font-bold tracking-wide uppercase text-[#1E4D3A] mb-2 block">Healthy Sign</span>
                                <p className="text-[14px] text-[#4A4F56]">Consistent, positive, and growing free cash flow year over year.</p>
                            </div>
                            <div className="border border-[#E5E7EB] bg-white rounded-[6px] p-5">
                                <span className="text-[12px] font-bold tracking-wide uppercase text-[#2B2F36] mb-2 block">Warning Sign</span>
                                <p className="text-[14px] text-[#4A4F56]">Profits are positive on paper, but cash flow is consistently negative.</p>
                            </div>
                        </div>
                    </section>

                    {/* Section 5 */}
                    <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50 text-center">
                        <p className="text-lg text-[#2B2F36] italic leading-relaxed">
                            "A profitable company on paper is not always a strong business. Cash flow and balance sheet strength matter."
                        </p>
                    </div>

                </article>

                {/* Bottom Navigation */}
                <div className="mt-24 pt-10 border-t border-[#E5E7EB]/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <Link
                        href="/stocks/valuation"
                        className="text-[14px] font-medium text-[#7A7F87] hover:text-[#2B2F36] transition-colors order-2 md:order-1"
                    >
                        ← Back to Company Analysis Intro
                    </Link>
                    <Link
                        href="/stocks/valuation-metrics"
                        className="px-8 py-3.5 bg-[#1E4D3A] text-white text-[13px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px] order-1 md:order-2 w-full md:w-auto text-center"
                    >
                        Continue to Valuation & Investment Metrics
                    </Link>
                </div>

            </main>
        </div>
    );
}
