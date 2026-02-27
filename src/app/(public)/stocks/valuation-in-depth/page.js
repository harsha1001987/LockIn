"use client";

import Link from "next/link";

export default function ValuationInDepth() {
    return (
        <div className="min-h-screen bg-[#F9F9F8] text-[#2B2F36] font-sans selection:bg-[#1E4D3A] selection:text-white pb-32">

            {/* Main Content Container */}
            <main className="w-full max-w-[750px] mx-auto px-6 pt-24 md:pt-32">

                {/* Header Sequence */}
                <div className="mb-16">
                    <nav className="text-[13px] text-[#7A7F87] font-medium tracking-wide flex items-center gap-2 mb-6">
                        <Link href="/stocks/overview" className="hover:text-[#1E4D3A] transition-colors">Stocks</Link>
                        <span>→</span>
                        <Link href="/stocks/risk" className="hover:text-[#1E4D3A] transition-colors">Valuation & Psychology</Link>
                        <span>→</span>
                        <span className="text-[#2B2F36]">Valuation</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2B2F36] leading-[1.1]">
                        Understanding Valuation in Depth
                    </h1>
                </div>

                {/* Lesson Sections */}
                <article className="space-y-16 text-[17px] leading-[1.7] text-[#4A4F56]">

                    {/* Section 1 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Price vs Value</h2>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56] mb-8">
                            <li><strong className="font-semibold text-[#2B2F36]">Price</strong> is what you pay in the open market today.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Value</strong> is what the actual business is worth based on its cash flow and growth.</li>
                        </ul>
                        <p className="mb-6">
                            They are rarely the exact same number. You make money by paying a price that is significantly lower than the value. Remember, a company can be:
                        </p>
                        <ul className="list-disc pl-5 space-y-2 text-[#4A4F56] mb-8">
                            <li>A good business but vastly overpriced (bad investment)</li>
                            <li>A weak business but extremely cheap (risky but potentially profitable)</li>
                            <li>A strong business bought at fair value (excellent long-term holding)</li>
                        </ul>

                        {/* Visual: Two-Column Comparison */}
                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="border border-[#E5E7EB] bg-white rounded-[8px] p-6 text-center">
                                <h4 className="text-[13px] font-bold text-[#2B2F36] mb-2">High Quality + High Price</h4>
                                <p className="text-[14px] text-[#7A7F87] leading-relaxed">Great business, but no margin for error. If growth slows, stock drops heavily.</p>
                            </div>
                            <div className="border border-[#E5E7EB] bg-white rounded-[8px] p-6 text-center">
                                <h4 className="text-[13px] font-bold text-[#2B2F36] mb-2">Low Quality + Low Price</h4>
                                <p className="text-[14px] text-[#7A7F87] leading-relaxed">Cheap for a reason. Often called a "value trap." Profits usually declining.</p>
                            </div>
                        </div>
                    </section>

                    {/* Section 2 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">P/E Ratio in Context</h2>
                        <p className="mb-6">
                            Let's look deeper at the P/E ratio. Why does one company trade at a P/E of 10 while another trades at 30?
                        </p>
                        <p className="mb-6">
                            The simple answer is <strong className="font-semibold text-[#2B2F36]">revenue and profit growth.</strong> Growth justifies a higher valuation because the market is anticipating much higher profits in the future.
                        </p>

                        <div className="bg-[#F2F3F4] border border-[#E5E7EB]/50 p-8 rounded-[8px] my-6">
                            <h4 className="text-[14px] font-bold text-[#2B2F36] mb-4 text-center">Which is more attractive long-term?</h4>
                            <div className="flex flex-col md:flex-row gap-6">
                                <div className="flex-1 bg-white border border-[#E5E7EB] rounded-[6px] p-6 text-center shadow-sm">
                                    <span className="block text-[15px] font-bold text-[#2B2F36] mb-2">Company A</span>
                                    <div className="flex justify-center items-end gap-4 h-16">
                                        <div className="flex flex-col justify-end items-center"><span className="text-[11px] text-[#7A7F87] mb-1">P/E</span><div className="w-8 h-6 bg-[#64748B] rounded-sm"></div><span className="text-[12px] font-bold mt-1">10</span></div>
                                        <div className="flex flex-col justify-end items-center"><span className="text-[11px] text-[#7A7F87] mb-1">Growth</span><div className="w-8 h-2 bg-[#1E4D3A] rounded-sm"></div><span className="text-[12px] font-bold mt-1">2%</span></div>
                                    </div>
                                    <p className="text-[12px] text-[#7A7F87] mt-4">Cheap but stagnant.</p>
                                </div>
                                <div className="flex-1 bg-white border border-[#E5E7EB] rounded-[6px] p-6 text-center shadow-sm">
                                    <span className="block text-[15px] font-bold text-[#2B2F36] mb-2">Company B</span>
                                    <div className="flex justify-center items-end gap-4 h-16">
                                        <div className="flex flex-col justify-end items-center"><span className="text-[11px] text-[#7A7F87] mb-1">P/E</span><div className="w-8 h-16 bg-[#64748B] rounded-sm"></div><span className="text-[12px] font-bold mt-1">30</span></div>
                                        <div className="flex flex-col justify-end items-center"><span className="text-[11px] text-[#7A7F87] mb-1">Growth</span><div className="w-8 h-12 bg-[#1E4D3A] rounded-sm"></div><span className="text-[12px] font-bold mt-1">25%</span></div>
                                    </div>
                                    <p className="text-[12px] text-[#7A7F87] mt-4">Expensive but expanding wildly.</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Section 3 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Growth vs Valuation Balance</h2>
                        <p className="mb-6">
                            To balance P/E against growth, investors use the <strong className="font-semibold text-[#2B2F36]">PEG Ratio</strong> (P/E divided by Growth Rate).
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56] mb-6">
                            <li><strong className="font-semibold text-[#2B2F36]">PEG around 1:</strong> Generally considered reasonably priced.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">PEG above 2:</strong> Can be considered expensive relative to its current growth phase.</li>
                        </ul>
                        <p className="text-[14px] italic text-[#7A7F87]">
                            Clarification: PEG is only a rough guide. It does not account for interest rates, dividends, or the quality of the actual product.
                        </p>
                    </section>

                    {/* Section 4 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Margin of Safety</h2>
                        <p className="mb-6">
                            Margin of safety is the entire buffer zone between your estimated value of a business and what you actually pay for it.
                        </p>
                        <p className="mb-6">
                            Why it matters: It heavily reduces downside risk. Human predictions of the future are often terribly wrong. If a business fair value is $100, and you buy at $70, you have a 30% cushion if the economy slows down or your assumptions missed the mark.
                        </p>

                        {/* Visual: Value Line */}
                        <div className="relative w-full h-32 border border-[#E5E7EB] bg-white rounded-[8px] my-10 overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                            <div className="absolute top-1/3 left-0 w-full border-b-2 border-dashed border-[#1E4D3A]"></div>
                            <span className="absolute top-[8%] left-6 text-[12px] font-bold text-[#1E4D3A] uppercase tracking-wide">Estimated Value ($100)</span>

                            <div className="absolute bottom-1/4 left-1/4 right-1/4 bg-[#1E4D3A]/10 h-[42%] flex items-center justify-center">
                                <span className="text-[13px] font-bold text-[#1E4D3A] uppercase tracking-wide">Margin of Safety (30%)</span>
                            </div>

                            <div className="absolute bottom-[8%] left-0 w-full border-b-2 border-[#2B2F36]"></div>
                            <span className="absolute bottom-[18%] left-6 text-[12px] font-bold text-[#2B2F36] uppercase tracking-wide">Market Purchase Price ($70)</span>
                        </div>
                    </section>

                    {/* Section 5 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Valuation Red Flags</h2>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56] mb-8">
                            <li><strong className="font-semibold text-[#2B2F36]">Infinite Expectation:</strong> Extremely high P/E ratio without actual profits to justify it.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Story Pricing:</strong> Valuation based purely on hype and narratives rather than unit economics.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Profitless Revenue:</strong> Revenue is growing rapidly, but the path to becoming profitable remains totally unclear.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Outpaced Fundamentals:</strong> A stock price rising 100% in a year while actual earnings only grew 10%.</li>
                        </ul>
                    </section>

                    {/* Callout Box */}
                    <div className="bg-[#F2F3F4] border-l-4 border-l-[#1E4D3A] p-8 rounded-[8px] mt-10">
                        <p className="text-lg text-[#2B2F36] font-medium leading-relaxed italic">
                            "Valuation protects investors from overpaying. Price acts as the final gatekeeper to returns."
                        </p>
                    </div>

                </article>

                {/* Bottom Navigation */}
                <div className="mt-24 pt-10 border-t border-[#E5E7EB]/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <Link
                        href="/stocks/risk"
                        className="text-[14px] font-medium text-[#7A7F87] hover:text-[#2B2F36] transition-colors order-2 md:order-1"
                    >
                        ← Back to Valuation & Psychology Intro
                    </Link>
                    <Link
                        href="/stocks/psychology"
                        className="px-8 py-3.5 bg-[#1E4D3A] text-white text-[13px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px] order-1 md:order-2 w-full md:w-auto text-center"
                    >
                        Continue to Investor Psychology
                    </Link>
                </div>

            </main>
        </div>
    );
}
