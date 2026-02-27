"use client";

import Link from "next/link";

export default function ValuationMetrics() {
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
                        <span className="text-[#2B2F36]">Valuation & Metrics</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2B2F36] leading-[1.1]">
                        Valuation & Investment Metrics
                    </h1>
                </div>

                {/* Lesson Sections */}
                <article className="space-y-16 text-[17px] leading-[1.7] text-[#4A4F56]">

                    {/* Section 1 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">What Is Valuation?</h2>
                        <p className="mb-6">
                            Valuation answers one critical question: Is the stock price reasonable compared to how much money the company actually makes?
                        </p>
                        <p>
                            A stock price of $10 is not inherently "cheaper" than a stock price of $1,000. Price alone means absolutely nothing without the context of how many total shares exist and how much profit the entire business generates.
                        </p>
                    </section>

                    {/* Section 2 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Price-to-Earnings (P/E Ratio)</h2>
                        <p className="mb-6">
                            The P/E Ratio is the most common valuation metric. It stands for <strong className="font-semibold text-[#2B2F36]">Price per share ÷ Earnings per share</strong>.
                        </p>
                        <p className="mb-6 mt-4">
                            What it actually means: <strong className="font-semibold text-[#2B2F36]">How much are investors willing to pay today for $1 of the company’s earnings?</strong>
                        </p>

                        <div className="bg-white border border-[#E5E7EB] rounded-[8px] p-8 shadow-[0_2px_10px_rgba(0,0,0,0.02)] mb-8">
                            <h4 className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-6 text-center">General P/E Guidance</h4>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-16 text-right font-bold text-[#2B2F36]">10–15</div>
                                    <div className="flex-1 h-3 bg-[#F2F3F4] rounded-r-md overflow-hidden">
                                        <div className="h-full bg-[#1E4D3A] w-[25%] rounded-r-md"></div>
                                    </div>
                                    <div className="w-32 text-[13px] text-[#7A7F87]">Lower valuation</div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-16 text-right font-bold text-[#2B2F36]">15–25</div>
                                    <div className="flex-1 h-3 bg-[#F2F3F4] rounded-r-md overflow-hidden">
                                        <div className="h-full bg-[#1E4D3A] w-[45%] rounded-r-md opacity-80"></div>
                                    </div>
                                    <div className="w-32 text-[13px] text-[#7A7F87]">Moderate</div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-16 text-right font-bold text-[#2B2F36]">25+</div>
                                    <div className="flex-1 h-3 bg-[#F2F3F4] rounded-r-md overflow-hidden">
                                        <div className="h-full bg-[#1E4D3A] w-[80%] rounded-r-md opacity-60"></div>
                                    </div>
                                    <div className="w-32 text-[13px] text-[#7A7F87]">High growth expected</div>
                                </div>
                            </div>
                        </div>

                        <p className="mb-6 font-medium text-[#2B2F36] border-l-2 border-[#1E4D3A] pl-4">
                            Important: A high P/E does not automatically mean a stock is bad or too expensive. It may just be growing very fast. Conversely, a low P/E does not mean it is a bargain; it could be a dying business. You must compare P/E ratios within the same industry.
                        </p>
                    </section>

                    {/* Section 3 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Price-to-Sales (P/S)</h2>
                        <p className="mb-6">
                            This metric compares the stock price to the company's total revenue (sales) rather than profit. This is extremely useful when analyzing high-growth companies that are aggressively reinvesting and have no current profits.
                        </p>
                        <ul className="list-disc pl-5 space-y-2 text-[#4A4F56] mb-4">
                            <li><strong className="font-semibold text-[#2B2F36]">Below 2:</strong> Can be seen as conservative.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">2–5:</strong> Moderate valuation.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Above 10:</strong> Aggressive valuation. The company must grow massively to justify this.</li>
                        </ul>
                        <p className="text-[14px] text-[#7A7F87] italic">Note: As always, context and industry margins matter heavily here.</p>
                    </section>

                    {/* Section 4 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Return on Equity (ROE)</h2>
                        <p className="mb-6">
                            ROE measures how efficiently a company uses the money shareholders have given it to generate profit. It is Net Income divided by Shareholder's Equity.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 mb-6">
                            <div className="bg-white border border-[#E5E7EB] rounded-[6px] p-4 flex-1 text-center shadow-sm">
                                <span className="block text-[18px] font-bold text-[#1E4D3A] mb-1">15%+</span>
                                <span className="text-[13px] text-[#7A7F87] uppercase tracking-wide">Strong</span>
                            </div>
                            <div className="bg-white border border-[#E5E7EB] rounded-[6px] p-4 flex-1 text-center shadow-sm">
                                <span className="block text-[18px] font-bold text-[#2B2F36] mb-1">10–15%</span>
                                <span className="text-[13px] text-[#7A7F87] uppercase tracking-wide">Decent</span>
                            </div>
                            <div className="bg-[#F2F3F4] border border-[#E5E7EB] rounded-[6px] p-4 flex-1 text-center">
                                <span className="block text-[18px] font-bold text-[#64748B] mb-1">&lt; 8%</span>
                                <span className="text-[13px] text-[#7A7F87] uppercase tracking-wide">Weak</span>
                            </div>
                        </div>
                    </section>

                    {/* Section 5 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Growth Rate</h2>
                        <p className="mb-6">
                            A company's valuation is largely driven by its future revenue and profit growth.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">5–10%:</strong> Typical steady growth for mature, large companies.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">15–20%:</strong> Excellent growth rates expected from strong tech or expanding firms.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">30%+:</strong> Very high growth. It is rare to see this sustained for more than a few years without aggressive spending.</li>
                        </ul>
                    </section>

                    {/* Section 6 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">What Experienced Investors Actually Look For</h2>
                        <div className="bg-[#F2F3F4] rounded-[8px] p-8 border border-[#E5E7EB]/50">
                            <ul className="space-y-4">
                                <li className="flex items-start gap-4">
                                    <div className="w-5 h-5 rounded-[4px] border-2 border-[#1E4D3A] flex items-center justify-center flex-shrink-0 mt-0.5"><span className="w-2.5 h-2.5 bg-[#1E4D3A] rounded-[2px]"></span></div>
                                    <span className="text-[#2B2F36] font-medium">Is the revenue growing consistently?</span>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="w-5 h-5 rounded-[4px] border-2 border-[#1E4D3A] flex items-center justify-center flex-shrink-0 mt-0.5"><span className="w-2.5 h-2.5 bg-[#1E4D3A] rounded-[2px]"></span></div>
                                    <span className="text-[#2B2F36] font-medium">Are the profits sustainable over a long period?</span>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="w-5 h-5 rounded-[4px] border-2 border-[#1E4D3A] flex items-center justify-center flex-shrink-0 mt-0.5"><span className="w-2.5 h-2.5 bg-[#1E4D3A] rounded-[2px]"></span></div>
                                    <span className="text-[#2B2F36] font-medium">Is the debt load manageable and safe?</span>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="w-5 h-5 rounded-[4px] border-2 border-[#1E4D3A] flex items-center justify-center flex-shrink-0 mt-0.5"><span className="w-2.5 h-2.5 bg-[#1E4D3A] rounded-[2px]"></span></div>
                                    <span className="text-[#2B2F36] font-medium">Is free cash flow positive and growing?</span>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="w-5 h-5 rounded-[4px] border-2 border-[#1E4D3A] flex items-center justify-center flex-shrink-0 mt-0.5"><span className="w-2.5 h-2.5 bg-[#1E4D3A] rounded-[2px]"></span></div>
                                    <span className="text-[#2B2F36] font-medium">Does the business have a real competitive advantage?</span>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="w-5 h-5 rounded-[4px] border-2 border-[#1E4D3A] flex items-center justify-center flex-shrink-0 mt-0.5"><span className="w-2.5 h-2.5 bg-[#1E4D3A] rounded-[2px]"></span></div>
                                    <span className="text-[#2B2F36] font-medium">Is the valuation reasonable compared to its growth rate?</span>
                                </li>
                            </ul>
                        </div>
                    </section>

                    {/* Section 7 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Risk Awareness</h2>
                        <p className="mb-6">
                            A higher growth rate means the stock price will likely experience higher volatility. If a company with a massive P/E ratio misses its growth targets by even a small amount, the stock price can fall drastically because the high expectations are suddenly broken.
                        </p>
                        <p className="mb-6">
                            Investing is an ongoing act of balancing three things: <strong className="font-semibold text-[#2B2F36]">Growth, Risk, and your Time Horizon.</strong>
                        </p>
                    </section>

                    {/* Final LockIn Principle */}
                    <div className="bg-white border-l-4 border-l-[#1E4D3A] shadow-[0_4px_20px_rgba(0,0,0,0.04)] p-8 rounded-r-[8px] mt-12 text-center">
                        <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-3">LockIn Principle</h4>
                        <p className="text-xl text-[#2B2F36] font-medium leading-relaxed">
                            "Good investing is not about finding the cheapest stock. It is about understanding the business and paying a reasonable price."
                        </p>
                    </div>

                </article>

                {/* Bottom Navigation */}
                <div className="mt-24 pt-10 border-t border-[#E5E7EB]/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <Link
                        href="/stocks/financial-statements"
                        className="text-[14px] font-medium text-[#7A7F87] hover:text-[#2B2F36] transition-colors order-2 md:order-1"
                    >
                        ← Back to Financial Statements
                    </Link>
                    <Link
                        href="/stocks/risk"
                        className="px-8 py-3.5 bg-[#1E4D3A] text-white text-[13px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px] order-1 md:order-2 w-full md:w-auto text-center"
                    >
                        Continue to Valuation & Psychology
                    </Link>
                </div>

            </main>
        </div>
    );
}
