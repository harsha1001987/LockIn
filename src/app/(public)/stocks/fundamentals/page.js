"use client";

import Link from "next/link";

export default function MarketBasics() {
    return (
        <div className="min-h-screen bg-[#F9F9F8] text-[#2B2F36] font-sans selection:bg-[#1E4D3A] selection:text-white pb-32">

            {/* Main Content Container */}
            <main className="w-full max-w-[750px] mx-auto px-6 pt-24 md:pt-32">

                {/* Header Sequence */}
                <div className="mb-16">
                    <nav className="text-[13px] text-[#7A7F87] font-medium tracking-wide flex items-center gap-2 mb-6">
                        <Link href="/stocks/overview" className="hover:text-[#1E4D3A] transition-colors">Stocks</Link>
                        <span>→</span>
                        <span className="text-[#2B2F36]">Market Basics</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2B2F36] leading-[1.1]">
                        Market Basics
                    </h1>
                </div>

                {/* Lesson Sections */}
                <article className="space-y-16 text-[17px] leading-[1.7] text-[#4A4F56]">

                    {/* Section 1 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">What Is a Stock?</h2>
                        <p className="mb-6">
                            A stock is not a lottery ticket or a blip on a screen. When you buy a stock, you are buying a fractional ownership stake in a real, living business. If the business makes money and grows over time, the value of your ownership piece grows with it.
                        </p>
                        <p>
                            Historically, owning pieces of wonderful businesses has been the most reliable way to compound wealth over decades. The logic is simple: as human productivity and innovation increase, businesses capture that value, and owners reap the rewards.
                        </p>
                    </section>

                    {/* Section 2 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Why Companies Issue Shares</h2>
                        <p className="mb-6">
                            Companies need capital (money) to build factories, hire workers, and expand operations. Instead of borrowing all this money and taking on heavy <strong className="font-semibold text-[#2B2F36]">debt</strong> (money owed to lenders that must be paid back with interest), they choose to sell pieces of themselves to the public.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">For the company:</strong> It provides cash to grow without the immediate burden of interest payments.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">For the investor:</strong> It provides an opportunity to participate in the wealth created by the company's future success.</li>
                        </ul>
                    </section>

                    {/* Tip from the greats */}
                    <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50 my-10">
                        <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-3">Tip From The Greats</h4>
                        <p className="text-lg text-[#2B2F36] italic leading-relaxed">
                            "If you aren't willing to own a stock for 10 years, don't even think about owning it for 10 minutes."
                        </p>
                        <p className="text-[13px] text-[#7A7F87] mt-3 tracking-wide">— Warren Buffett</p>
                    </div>

                    {/* Section 3 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">How Markets Work</h2>
                        <p className="mb-6">
                            A stock market is simply an auction house. It is a place where buyers and sellers meet to exchange shares of companies. Every transaction requires two willing participants: someone who believes the stock is worth buying at the current price, and someone who believes it is worth selling.
                        </p>
                        <p>
                            This continuous buying and selling provides <strong className="font-semibold text-[#2B2F36]">liquidity</strong>.
                        </p>
                        <div className="bg-white p-6 border-l-2 border-[#1E4D3A] rounded-r-[6px] shadow-[0_2px_10px_rgba(0,0,0,0.02)] my-6">
                            <p className="text-[14px]">
                                <strong className="text-[#2B2F36]">Definition — Liquidity:</strong> How easily and quickly an asset (like a stock) can be bought or sold for cash without drastically affecting its price. High liquidity means you can access your money almost instantly during market hours.
                            </p>
                        </div>
                    </section>

                    {/* Section 4 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">What Moves Prices</h2>
                        <p className="mb-6">
                            In the short term, stock prices are driven by human emotion—fear, greed, and reactions to news. If investors panic about the economy, prices drop. If they are overly optimistic, prices soar.
                        </p>
                        <p>
                            In the long term, however, a stock's price is driven by one thing: the company's <strong className="font-semibold text-[#2B2F36]">earnings</strong>. If a business consistently makes more money over a ten-year period, its stock price will invariably follow. If the business fails to produce profits, the stock price will eventually collapse, regardless of the short-term hype.
                        </p>
                    </section>

                    {/* Section 5 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Risk & Volatility</h2>
                        <p className="mb-6">
                            The media equates <strong className="font-semibold text-[#2B2F36]">volatility</strong> (fluctuations in price) with risk. For the disciplined investor, this is false.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56] mb-8">
                            <li>Volatility is just the emotional noise of the daily auction. It is the entry fee you pay for higher long-term returns.</li>
                            <li>True risk is the permanent loss of capital—buying a bad business that goes bankrupt, or paying an irrationally high price for a good business.</li>
                        </ul>
                        <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50">
                            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-3">LockIn Principle</h4>
                            <p className="text-[#2B2F36] font-medium leading-relaxed">
                                Discipline means ignoring the short-term emotional noise and focusing entirely on the long-term reality of the business.
                            </p>
                        </div>
                    </section>

                </article>

                {/* Bottom Navigation */}
                <div className="mt-24 pt-10 border-t border-[#E5E7EB]/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <Link
                        href="/stocks/overview"
                        className="text-[14px] font-medium text-[#7A7F87] hover:text-[#2B2F36] transition-colors order-2 md:order-1"
                    >
                        ← Back to Stocks
                    </Link>
                    <Link
                        href="/stocks/markets-and-indexes"
                        className="px-8 py-3.5 bg-[#1E4D3A] text-white text-[13px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px] order-1 md:order-2 w-full md:w-auto text-center"
                    >
                        Next Lesson
                    </Link>
                </div>

            </main>
        </div>
    );
}
