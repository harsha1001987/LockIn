"use client";

import Link from "next/link";

export default function RiskAndVolatility() {
    return (
        <div className="min-h-screen bg-[#F9F9F8] text-[#2B2F36] font-sans selection:bg-[#1E4D3A] selection:text-white pb-32">

            {/* Main Content Container */}
            <main className="w-full max-w-[750px] mx-auto px-6 pt-24 md:pt-32">

                {/* Header Sequence */}
                <div className="mb-16">
                    <nav className="text-[13px] text-[#7A7F87] font-medium tracking-wide flex items-center gap-2 mb-6">
                        <Link href="/stocks/overview" className="hover:text-[#1E4D3A] transition-colors">Stocks</Link>
                        <span>→</span>
                        <Link href="/stocks/fundamentals" className="hover:text-[#1E4D3A] transition-colors">Market Basics</Link>
                        <span>→</span>
                        <span className="text-[#2B2F36]">Risk & Long-Term Investing</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2B2F36] leading-[1.1]">
                        Risk, Volatility & Long-Term Investing
                    </h1>
                </div>

                {/* Lesson Sections */}
                <article className="space-y-16 text-[17px] leading-[1.7] text-[#4A4F56]">

                    {/* Section 1 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">What Is Risk?</h2>
                        <p className="mb-6">
                            Risk simply means the possibility of losing money. Higher return potential usually comes with higher risk.
                        </p>
                        <p className="mb-4">Common types of risk include:</p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">Company risk:</strong> The specific business you bought fails or performs poorly.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Market risk:</strong> The entire stock market drops due to global events.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Economic risk:</strong> Inflation, interest rates, or recessions impact business growth.</li>
                        </ul>
                    </section>

                    {/* Section 2 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">What Is Volatility?</h2>
                        <p className="mb-6">
                            Volatility means how much prices move up and down over a period of time. It is a completely normal part of the stock market.
                        </p>

                        {/* Visual: Clean Candlestick Concept */}
                        <div className="bg-white p-10 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] my-8 flex flex-col items-center justify-center">
                            <div className="flex items-end gap-6 h-32">
                                <div className="relative flex flex-col justify-end items-center h-full w-4">
                                    <div className="absolute top-8 bottom-4 w-[2px] bg-[#1E4D3A]"></div>
                                    <div className="h-12 w-full bg-[#1E4D3A] rounded-[2px] z-10"></div>
                                </div>
                                <div className="relative flex flex-col justify-end items-center h-full w-4">
                                    <div className="absolute top-4 bottom-12 w-[2px] bg-[#64748B]"></div>
                                    <div className="h-8 w-full bg-[#64748B] rounded-[2px] z-10 bottom-12 absolute"></div>
                                </div>
                                <div className="relative flex flex-col justify-end items-center h-full w-4">
                                    <div className="absolute top-2 bottom-6 w-[2px] bg-[#1E4D3A]"></div>
                                    <div className="h-16 w-full bg-[#1E4D3A] rounded-[2px] z-10 bottom-6 absolute"></div>
                                </div>
                                <div className="relative flex flex-col justify-end items-center h-full w-4">
                                    <div className="absolute top-10 bottom-2 w-[2px] bg-[#64748B]"></div>
                                    <div className="h-10 w-full bg-[#64748B] rounded-[2px] z-10 bottom-8 absolute"></div>
                                </div>
                            </div>
                            <span className="text-[12px] text-[#7A7F87] mt-6 tracking-wide uppercase">Short-Term Price Movement</span>
                        </div>

                        <p>
                            Volatility is normal. Short-term movements do not always reflect long-term value. A stock can drop 5% in a day simply because of news, entirely unrelated to how much money the business actually made.
                        </p>
                    </section>

                    {/* Section 3 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Stocks vs Index Funds <span className="text-[#7A7F87] font-normal text-lg">(Risk Comparison)</span></h2>
                        <p className="mb-6">
                            Individual stocks can rise faster and fall faster because you are completely dependent on the performance of a single company.
                        </p>
                        <p className="mb-8">
                            Index funds spread your risk across hundreds of companies. They are more stable over the long term and have lower dramatic swings, because when one company falls, another often rises to balance it.
                        </p>

                        {/* Visual: Line Graph Concept */}
                        <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50 relative overflow-hidden h-48 flex items-end">
                            {/* Abstract smooth curve for Index */}
                            <svg className="absolute bottom-0 left-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                                <path d="M0,80 Q25,75 50,60 T100,20 L100,100 L0,100 Z" fill="rgba(30, 77, 58, 0.05)" />
                                <path d="M0,80 Q25,75 50,60 T100,20" fill="none" stroke="#1E4D3A" strokeWidth="2" />
                            </svg>
                            {/* Abstract jagged curve for Single Stock */}
                            <svg className="absolute bottom-0 left-0 w-full h-full opacity-60" preserveAspectRatio="none" viewBox="0 0 100 100">
                                <path d="M0,80 L10,60 L20,90 L30,50 L40,70 L50,30 L60,80 L70,40 L80,60 L90,10 L100,30" fill="none" stroke="#64748B" strokeWidth="1.5" strokeDasharray="4 4" />
                            </svg>
                            <div className="absolute top-6 left-6 flex flex-col gap-2">
                                <div className="flex items-center gap-2">
                                    <span className="w-3 h-[2px] bg-[#1E4D3A]"></span>
                                    <span className="text-[11px] font-bold text-[#2B2F36] uppercase tracking-wide">Index Fund (Smoother)</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-3 h-[2px] bg-[#64748B] border-dashed border-t border-[#64748B]"></span>
                                    <span className="text-[11px] font-bold text-[#7A7F87] uppercase tracking-wide">Single Stock (Volatile)</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Section 4 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Long-Term Thinking</h2>
                        <p className="mb-6">
                            Markets move in cycles. Short-term news creates noise. Long-term growth relies on core fundamental truths:
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56] mb-8">
                            <li>Economic growth</li>
                            <li>Business innovation</li>
                            <li>Compounding</li>
                        </ul>
                        <p className="mb-8">
                            Compounding happens when your money earns profit, and then those profits earn more profits. Over long time horizons, compounding acts like a snowball rolling down a very long hill—imperceptible at first, but massive over decades.
                        </p>

                        {/* Visual: Upward Sloping Line */}
                        <div className="w-full h-24 border-b-2 border-l-2 border-[#E5E7EB] relative mt-12 mb-8 mx-auto max-w-[400px]">
                            <svg className="absolute bottom-0 left-0 w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                                <path d="M0,100 Q60,90 100,0" fill="none" stroke="#1E4D3A" strokeWidth="3" />
                                {/* Arrowhead */}
                                <polygon points="96,4 100,0 102,6" fill="#1E4D3A" transform="rotate(20 100 0)" />
                            </svg>
                            <span className="absolute -bottom-6 right-0 text-[11px] font-bold uppercase tracking-wide text-[#7A7F87]">Time Horizon</span>
                        </div>
                    </section>

                    {/* Section 5 */}
                    <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50">
                        <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-3">LockIn Principle</h4>
                        <p className="text-[#2B2F36] font-medium leading-relaxed">
                            "Short-term movement tests emotion. Long-term growth rewards discipline."
                        </p>
                    </div>

                    {/* Section 6 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Before You Invest</h2>
                        <div className="bg-white border border-[#E5E7EB] rounded-[8px] p-8 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                            <ul className="space-y-4">
                                <li className="flex items-start gap-4">
                                    <span className="w-5 h-5 rounded-full border-2 border-[#1E4D3A] flex-shrink-0 mt-0.5"></span>
                                    <span className="text-[#2B2F36] font-medium">Do I understand what I’m buying?</span>
                                </li>
                                <li className="flex items-start gap-4">
                                    <span className="w-5 h-5 rounded-full border-2 border-[#1E4D3A] flex-shrink-0 mt-0.5"></span>
                                    <span className="text-[#2B2F36] font-medium">Am I diversified?</span>
                                </li>
                                <li className="flex items-start gap-4">
                                    <span className="w-5 h-5 rounded-full border-2 border-[#1E4D3A] flex-shrink-0 mt-0.5"></span>
                                    <span className="text-[#2B2F36] font-medium">What is my time horizon?</span>
                                </li>
                                <li className="flex items-start gap-4">
                                    <span className="w-5 h-5 rounded-full border-2 border-[#1E4D3A] flex-shrink-0 mt-0.5"></span>
                                    <span className="text-[#2B2F36] font-medium">Can I handle volatility without panic selling?</span>
                                </li>
                            </ul>
                        </div>
                    </section>

                </article>

                {/* Bottom Navigation */}
                <div className="mt-24 pt-10 border-t border-[#E5E7EB]/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <Link
                        href="/stocks/markets-and-indexes"
                        className="text-[14px] font-medium text-[#7A7F87] hover:text-[#2B2F36] transition-colors order-2 md:order-1"
                    >
                        ← Back to Market Basics
                    </Link>
                    <Link
                        href="/stocks/valuation"
                        className="px-8 py-3.5 bg-[#1E4D3A] text-white text-[13px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px] order-1 md:order-2 w-full md:w-auto text-center"
                    >
                        Continue to Company Analysis
                    </Link>
                </div>

            </main>
        </div>
    );
}
