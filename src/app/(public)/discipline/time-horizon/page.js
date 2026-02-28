"use client";

import Link from "next/link";

export default function TimeHorizonLesson() {
    return (
        <div className="min-h-screen bg-[#F9F9F8] text-[#2B2F36] font-sans selection:bg-[#1E4D3A] selection:text-white pb-32">

            <main className="w-full max-w-[750px] mx-auto px-6 pt-24 md:pt-32">

                {/* Header */}
                <div className="mb-16">
                    <nav className="text-[13px] text-[#7A7F87] font-medium tracking-wide flex items-center gap-2 mb-6">
                        <Link href="/discipline/overview" className="hover:text-[#1E4D3A] transition-colors">Discipline</Link>
                        <span>→</span>
                        <Link href="/discipline/long-term" className="hover:text-[#1E4D3A] transition-colors">Long-Term Thinking</Link>
                        <span>→</span>
                        <span className="text-[#2B2F36]">Time Horizon & Compounding</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2B2F36] leading-[1.1]">
                        Time Horizon & Compounding Behavior
                    </h1>
                </div>

                <article className="space-y-16 text-[17px] leading-[1.7] text-[#4A4F56]">

                    {/* Section 1 — Why Time Reduces Risk */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Why Time Reduces Risk</h2>
                        <p className="mb-6">
                            In any single year, the stock market can go up 25% or drop 30%. That range feels terrifying. But over 10 or 20 years, the average return tends to settle around a much more predictable number — historically around 8–12% annually for broad market indexes.
                        </p>
                        <p className="mb-6">
                            The longer you stay invested, the more the short-term ups and downs average out. One bad year becomes one small part of a much larger story. This is why time is the most effective tool for reducing investment risk — not picking the "right" stock, not timing the market.
                        </p>
                        <div className="bg-white p-6 border-l-2 border-[#1E4D3A] rounded-r-[6px] shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                            <p className="text-[14px]">
                                <strong className="text-[#2B2F36]">Simple Idea:</strong> The shorter your time frame, the more it looks like gambling. The longer your time frame, the more it looks like investing.
                            </p>
                        </div>
                    </section>

                    {/* Section 2 — Compounding */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Compounding — Explained Simply</h2>
                        <p className="mb-6">
                            Compounding means your money earns returns, and then those returns also earn returns. In the first few years, the growth feels slow and unexciting. But after 10, 15, 20 years, the growth starts to accelerate dramatically.
                        </p>
                        <p className="mb-6">
                            This is not magic. It is math. But the reason most people do not benefit from compounding is that they interrupt it — they pull money out, they panic sell, they switch strategies every year. Compounding only works if you leave it alone.
                        </p>

                        {/* Visual: Compounding Growth Curve */}
                        <div className="bg-white p-8 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                            <h4 className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-6 text-center">₹10,000/month invested at 10% annual return</h4>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <span className="w-20 text-[13px] font-bold text-[#2B2F36]">Year 5</span>
                                    <div className="flex-1 h-8 bg-[#F2F3F4] rounded-full overflow-hidden">
                                        <div className="h-full bg-[#95D5B2] rounded-full" style={{ width: "7%" }}></div>
                                    </div>
                                    <span className="text-[13px] font-semibold text-[#2B2F36] w-20 text-right">₹7.7L</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="w-20 text-[13px] font-bold text-[#2B2F36]">Year 10</span>
                                    <div className="flex-1 h-8 bg-[#F2F3F4] rounded-full overflow-hidden">
                                        <div className="h-full bg-[#52B788] rounded-full" style={{ width: "18%" }}></div>
                                    </div>
                                    <span className="text-[13px] font-semibold text-[#2B2F36] w-20 text-right">₹20.5L</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="w-20 text-[13px] font-bold text-[#2B2F36]">Year 15</span>
                                    <div className="flex-1 h-8 bg-[#F2F3F4] rounded-full overflow-hidden">
                                        <div className="h-full bg-[#2D6A4F] rounded-full" style={{ width: "38%" }}></div>
                                    </div>
                                    <span className="text-[13px] font-semibold text-[#2B2F36] w-20 text-right">₹41.4L</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="w-20 text-[13px] font-bold text-[#2B2F36]">Year 20</span>
                                    <div className="flex-1 h-8 bg-[#F2F3F4] rounded-full overflow-hidden">
                                        <div className="h-full bg-[#1E4D3A] rounded-full" style={{ width: "68%" }}></div>
                                    </div>
                                    <span className="text-[13px] font-semibold text-[#2B2F36] w-20 text-right">₹76.5L</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="w-20 text-[13px] font-bold text-[#2B2F36]">Year 30</span>
                                    <div className="flex-1 h-8 bg-[#F2F3F4] rounded-full overflow-hidden">
                                        <div className="h-full bg-[#1E4D3A] rounded-full" style={{ width: "100%" }}></div>
                                    </div>
                                    <span className="text-[13px] font-semibold text-[#2B2F36] w-20 text-right">₹2.3Cr</span>
                                </div>
                            </div>
                            <p className="text-[12px] text-[#7A7F87] mt-4 text-center">Returns are illustrative. Notice how most of the growth happens in the last 10 years. That is compounding in action.</p>
                        </div>
                    </section>

                    {/* Section 3 — Short-Term Noise vs Long-Term Trend */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Short-Term Noise vs Long-Term Trend</h2>
                        <p className="mb-6">
                            On any given day, stock prices move up and down based on news, rumors, emotions, and algorithmic trading. None of this tells you anything useful about where the market will be in 10 years.
                        </p>
                        <p className="mb-6">
                            Think of it like weather vs climate. Tomorrow's weather is unpredictable. But the overall climate follows clear patterns. Daily stock prices are weather. Long-term market trends are climate.
                        </p>

                        {/* Visual: Noise vs Trend */}
                        <div className="bg-white p-8 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                            <h4 className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-6 text-center">Short-Term Noise vs Long-Term Trend</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="p-5 bg-[#FEF2F2] rounded-[6px] border border-[#FECACA]">
                                    <h5 className="text-[13px] font-bold text-[#DC2626] uppercase tracking-wide mb-3">Daily / Weekly View</h5>
                                    <div className="flex items-end gap-1 h-16 mb-3">
                                        <div className="w-3 bg-[#FCA5A5] rounded-t" style={{ height: "40%" }}></div>
                                        <div className="w-3 bg-[#DC2626] rounded-t" style={{ height: "70%" }}></div>
                                        <div className="w-3 bg-[#FCA5A5] rounded-t" style={{ height: "25%" }}></div>
                                        <div className="w-3 bg-[#DC2626] rounded-t" style={{ height: "90%" }}></div>
                                        <div className="w-3 bg-[#FCA5A5] rounded-t" style={{ height: "30%" }}></div>
                                        <div className="w-3 bg-[#DC2626] rounded-t" style={{ height: "55%" }}></div>
                                        <div className="w-3 bg-[#FCA5A5] rounded-t" style={{ height: "80%" }}></div>
                                        <div className="w-3 bg-[#DC2626] rounded-t" style={{ height: "20%" }}></div>
                                    </div>
                                    <p className="text-[12px] text-[#7A7F87]">Looks chaotic. Feels scary. Triggers emotional reactions.</p>
                                </div>
                                <div className="p-5 bg-[#F0FDF4] rounded-[6px] border border-[#BBF7D0]">
                                    <h5 className="text-[13px] font-bold text-[#1E4D3A] uppercase tracking-wide mb-3">10+ Year View</h5>
                                    <div className="flex items-end gap-1 h-16 mb-3">
                                        <div className="w-3 bg-[#95D5B2] rounded-t" style={{ height: "20%" }}></div>
                                        <div className="w-3 bg-[#52B788] rounded-t" style={{ height: "30%" }}></div>
                                        <div className="w-3 bg-[#40916C] rounded-t" style={{ height: "40%" }}></div>
                                        <div className="w-3 bg-[#2D6A4F] rounded-t" style={{ height: "50%" }}></div>
                                        <div className="w-3 bg-[#2D6A4F] rounded-t" style={{ height: "55%" }}></div>
                                        <div className="w-3 bg-[#1E4D3A] rounded-t" style={{ height: "65%" }}></div>
                                        <div className="w-3 bg-[#1E4D3A] rounded-t" style={{ height: "80%" }}></div>
                                        <div className="w-3 bg-[#1E4D3A] rounded-t" style={{ height: "95%" }}></div>
                                    </div>
                                    <p className="text-[12px] text-[#7A7F87]">Clear upward direction. Calm. Predictable over time.</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Section 4 — Patience as Strategy */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Patience as a Strategic Advantage</h2>
                        <p className="mb-6">
                            Patience is not just a personality trait. In investing, it is a competitive advantage. Most people cannot sit still. They check their portfolio daily. They react to every piece of news. They constantly buy and sell trying to get ahead.
                        </p>
                        <p>
                            The person who sets up a system (automatic monthly investment), ignores the daily noise, and checks their portfolio once a quarter will almost always outperform the person who actively trades every week. Not because they are smarter — but because they make fewer mistakes.
                        </p>
                    </section>

                    {/* Section 5 — Cost of Frequent Changes */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">The Cost of Frequent Decision Changes</h2>
                        <p className="mb-6">
                            Every time you change your strategy, you pay a cost. Sometimes it is financial (taxes, transaction fees). Sometimes it is behavioral (resetting the compounding clock, missing rebounds).
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">Selling during a dip:</strong> You lock in the loss and miss the recovery.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Switching funds constantly:</strong> You pay exit loads, taxes, and restart compounding from scratch.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Following hot trends:</strong> By the time you hear about the trend, the early profit is already gone. You buy high and sell low.</li>
                        </ul>
                        <p className="mt-6">
                            Stability in strategy is not laziness. It is discipline. The boring, consistent approach usually wins over the exciting, constantly-changing one.
                        </p>
                    </section>

                    {/* Practice Scenario */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Practice Scenario</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                            <div className="bg-white p-6 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                                <h4 className="text-[13px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-4">Person H</h4>
                                <ul className="space-y-2 text-[14px] text-[#4A4F56]">
                                    <li className="flex justify-between"><span>Approach</span><span className="font-semibold text-[#1E4D3A]">Consistent SIP</span></li>
                                    <li className="flex justify-between"><span>Monthly Investment</span><span className="font-semibold text-[#2B2F36]">₹10,000</span></li>
                                    <li className="flex justify-between"><span>Behavior</span><span className="font-semibold text-[#2B2F36]">Never stops</span></li>
                                    <li className="flex justify-between"><span>Duration</span><span className="font-semibold text-[#2B2F36]">10 years</span></li>
                                </ul>
                            </div>
                            <div className="bg-white p-6 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                                <h4 className="text-[13px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-4">Person I</h4>
                                <ul className="space-y-2 text-[14px] text-[#4A4F56]">
                                    <li className="flex justify-between"><span>Approach</span><span className="font-semibold text-[#DC2626]">Sporadic + reactive</span></li>
                                    <li className="flex justify-between"><span>Monthly Investment</span><span className="font-semibold text-[#2B2F36]">₹10,000 (when calm)</span></li>
                                    <li className="flex justify-between"><span>Behavior</span><span className="font-semibold text-[#2B2F36]">Stops during dips</span></li>
                                    <li className="flex justify-between"><span>Duration</span><span className="font-semibold text-[#2B2F36]">10 years</span></li>
                                </ul>
                            </div>
                        </div>

                        <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50">
                            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-4">Questions To Think About</h4>
                            <ol className="list-decimal pl-5 space-y-3 text-[15px] text-[#2B2F36]">
                                <li>Who benefits more from compounding over 10 years? Why?</li>
                                <li>Why does consistency matter more than picking the perfect entry point?</li>
                                <li>What behavioral mistake is Person I making that harms long-term growth?</li>
                                <li>If both invested the same total amount, whose returns would be higher?</li>
                            </ol>
                            <p className="mt-5 text-[13px] text-[#7A7F87] italic">
                                The math favors the consistent investor. Think about why.
                            </p>
                        </div>
                    </section>

                </article>

                {/* Bottom Navigation */}
                <div className="mt-24 pt-10 border-t border-[#E5E7EB]/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <Link
                        href="/discipline/long-term"
                        className="text-[14px] font-medium text-[#7A7F87] hover:text-[#2B2F36] transition-colors order-2 md:order-1"
                    >
                        ← Previous: Long-Term Thinking
                    </Link>
                    <Link
                        href="/discipline/ten-year-framework"
                        className="px-8 py-3.5 bg-[#1E4D3A] text-white text-[13px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px] order-1 md:order-2 w-full md:w-auto text-center"
                    >
                        Continue to 10-Year Framework
                    </Link>
                </div>

            </main>
        </div>
    );
}
