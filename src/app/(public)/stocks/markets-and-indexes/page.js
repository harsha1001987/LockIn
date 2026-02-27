"use client";

import Link from "next/link";

export default function MarketsAndIndexes() {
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
                        <span className="text-[#2B2F36]">Understanding Markets</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2B2F36] leading-[1.1]">
                        Understanding Markets & Indexes
                    </h1>
                </div>

                {/* Lesson Sections */}
                <article className="space-y-16 text-[17px] leading-[1.7] text-[#4A4F56]">

                    {/* Section 1 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">What Is a Stock Market?</h2>
                        <p className="mb-6">
                            A stock market is a place where shares of companies are bought and sold. Companies raise money by selling shares to the public, and investors buy those shares to own a part of the company.
                        </p>
                        <p className="mb-6">
                            Stock exchanges are organized marketplaces. Without them, buying and selling shares would be a slow and chaotic process. An exchange acts as a regulated marketplace that efficiently matches buyers and sellers.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">NYSE (New York Stock Exchange)</strong> — The largest exchange in the world.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Nasdaq</strong> — Known heavily for technology companies.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">NSE (National Stock Exchange)</strong> — The primary exchange in India.</li>
                        </ul>
                    </section>

                    {/* Section 2 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">What Are Indexes? <span className="text-[#7A7F87] font-normal text-lg">(Very Important)</span></h2>
                        <p className="mb-6">
                            An index is a group of selected companies used to measure how a broad market is performing. It provides a quick summary so you don't have to check thousands of individual stocks.
                        </p>
                        <p className="mb-6 border-l-2 border-[#E5E7EB] pl-4 italic text-[#7A7F87]">
                            Clarification: An index is not a company. You cannot directly "buy" an index. It is simply a measurement tool, like a thermometer for the market.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56] mb-10">
                            <li><strong className="font-semibold text-[#2B2F36]">S&P 500:</strong> Tracks 500 of the largest U.S. companies.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Nifty 50:</strong> Tracks 50 major set of Indian companies.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Sensex:</strong> Tracks 30 well-established Indian companies.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Dow Jones:</strong> Tracks 30 prominent U.S. companies.</li>
                        </ul>

                        {/* Visual: Bar Comparison */}
                        <div className="bg-white p-8 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                            <h4 className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-6 text-center">Illustrative Index Scale Size</h4>
                            <div className="flex flex-col gap-5">
                                <div className="flex items-center gap-4">
                                    <span className="w-20 text-[13px] font-bold text-[#2B2F36]">S&P 500</span>
                                    <div className="flex-1 h-6 bg-[#F2F3F4] rounded-full overflow-hidden">
                                        <div className="h-full bg-[#1E4D3A] w-full rounded-full"></div>
                                    </div>
                                    <span className="text-[12px] text-[#7A7F87]">500 Companies</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="w-20 text-[13px] font-bold text-[#2B2F36]">Nifty 50</span>
                                    <div className="flex-1 h-6 bg-[#F2F3F4] rounded-full overflow-hidden">
                                        <div className="h-full bg-[#64748B] w-[10%] rounded-full"></div>
                                    </div>
                                    <span className="text-[12px] text-[#7A7F87]">50 Companies</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Section 3 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">What Is Vanguard?</h2>
                        <p className="mb-6">
                            Vanguard is not an index. It is an investment company. They solved the problem of "you cannot buy an index directly" by creating funds that perfectly track these indexes.
                        </p>
                        <div className="bg-white p-6 border-l-2 border-[#1E4D3A] rounded-r-[6px] shadow-[0_2px_10px_rgba(0,0,0,0.02)] my-6">
                            <p className="text-[14px]">
                                <strong className="text-[#2B2F36]">Definition — ETF (Exchange Traded Fund):</strong> An ETF is a product that holds many different stocks inside it, but you can buy a piece of it just like a single stock.
                            </p>
                        </div>
                        <p className="mb-8">
                            For example, the Vanguard S&P 500 ETF holds shares in all 500 companies in the index. When you buy one share of the ETF, you instantly own a tiny piece of all 500 companies.
                        </p>

                        {/* Visual: ETF Diagram */}
                        <div className="flex items-center justify-center py-10 bg-[#F2F3F4] rounded-[8px] border border-[#E5E7EB]/50">
                            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-center text-[#2B2F36] font-medium text-[14px]">
                                <div className="px-6 py-4 bg-white border border-[#E5E7EB] shadow-sm rounded-[6px]">Investor</div>
                                <span className="text-[#7A7F87] rotate-90 md:rotate-0">→</span>
                                <div className="px-6 py-4 bg-[#1E4D3A] text-white shadow-sm rounded-[6px]">ETF Fund</div>
                                <span className="text-[#7A7F87] rotate-90 md:rotate-0">→</span>
                                <div className="px-6 py-4 bg-white border border-[#E5E7EB] shadow-sm rounded-[6px]">Basket of 500 Companies</div>
                            </div>
                        </div>
                    </section>

                    {/* Section 4 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Types of Investments in the Market</h2>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56] mb-10">
                            <li><strong className="font-semibold text-[#2B2F36]">Individual Stocks:</strong> You are buying one company. This carries higher risk because if that one company fails, you lose money. However, if it succeeds greatly, it carries a higher potential return.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Index Funds / ETFs:</strong> You are buying many companies together at once. This carries a lower risk compared to single stocks and is built for a long-term focus.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Mutual Funds:</strong> These are managed by professionals who actively choose which stocks to buy and sell. Because they are actively managed, they typically have higher fees than simple Index Funds.</li>
                        </ul>

                        {/* Table */}
                        <div className="overflow-x-auto border border-[#E5E7EB] rounded-[8px] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                            <table className="w-full text-left text-[14px]">
                                <thead className="bg-[#F9F9F8] border-b border-[#E5E7EB] text-[#7A7F87] uppercase tracking-wide text-[11px] font-bold">
                                    <tr>
                                        <th className="px-6 py-4">Type</th>
                                        <th className="px-6 py-4">Risk Level</th>
                                        <th className="px-6 py-4">Diversification</th>
                                        <th className="px-6 py-4">Suitable For</th>
                                    </tr>
                                </thead>
                                <tbody className="text-[#2B2F36]">
                                    <tr className="border-b border-[#E5E7EB]/50">
                                        <td className="px-6 py-4 font-semibold">Stocks</td>
                                        <td className="px-6 py-4 text-[#7A7F87]">High</td>
                                        <td className="px-6 py-4 text-[#7A7F87]">Low</td>
                                        <td className="px-6 py-4">Active investors</td>
                                    </tr>
                                    <tr className="border-b border-[#E5E7EB]/50">
                                        <td className="px-6 py-4 font-semibold">Index Funds</td>
                                        <td className="px-6 py-4 text-[#7A7F87]">Medium</td>
                                        <td className="px-6 py-4 text-[#7A7F87]">High</td>
                                        <td className="px-6 py-4">Long-term investors</td>
                                    </tr>
                                    <tr>
                                        <td className="px-6 py-4 font-semibold">Mutual Funds</td>
                                        <td className="px-6 py-4 text-[#7A7F87]">Medium</td>
                                        <td className="px-6 py-4 text-[#7A7F87]">High</td>
                                        <td className="px-6 py-4">Passive investors</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>

                    {/* Section 5 */}
                    <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50 mt-12 text-center">
                        <p className="text-lg text-[#2B2F36] italic leading-relaxed">
                            "The stock market is not one thing. It is a system of exchanges, indexes, companies, and investment vehicles."
                        </p>
                    </div>

                </article>

                {/* Bottom Navigation */}
                <div className="mt-24 pt-10 border-t border-[#E5E7EB]/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <Link
                        href="/stocks/fundamentals"
                        className="text-[14px] font-medium text-[#7A7F87] hover:text-[#2B2F36] transition-colors order-2 md:order-1"
                    >
                        ← Back to Market Basics
                    </Link>
                    <Link
                        href="/stocks/risk-and-volatility"
                        className="px-8 py-3.5 bg-[#1E4D3A] text-white text-[13px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px] order-1 md:order-2 w-full md:w-auto text-center"
                    >
                        Continue to Risk & Long-Term Investing
                    </Link>
                </div>

            </main>
        </div>
    );
}
