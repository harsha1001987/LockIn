"use client";

import Link from "next/link";

export default function Psychology() {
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
                        <span className="text-[#2B2F36]">Psychology</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2B2F36] leading-[1.1]">
                        Investor Psychology & Behavioral Risk
                    </h1>
                </div>

                {/* Lesson Sections */}
                <article className="space-y-16 text-[17px] leading-[1.7] text-[#4A4F56]">

                    {/* Section 1 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Why Psychology Matters</h2>
                        <p className="mb-6">
                            Markets are not made of perfectly rational machines; they are made of people. People feel fear when wealth drops and greed when others get rich quickly. Therefore, emotions move prices far more than logic in the short term.
                        </p>
                        <p>
                            Short-term price swings often reflect human emotion, not the underlying true value of the business. Beating the market is mostly about beating your own impulses.
                        </p>
                    </section>

                    {/* Section 2 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Fear & Panic Selling</h2>
                        <p className="mb-6">
                            Fear appears the moment stock prices fall rapidly. When the screen turns red day after day, your brain registers thousands of dollars of "losses," triggering a deep biological urge to run away.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56] mb-8">
                            <li><strong className="font-semibold text-[#2B2F36]">Selling at the bottom:</strong> Converting a temporary paper loss into a permanent, actual loss because the pain was too much.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Overreacting to news:</strong> Selling a great business because the media predicts a temporary recession.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Confusing volatility with loss:</strong> Assuming a 10% price drop means the company is 10% broken. Usually, the company is completely fine.</li>
                        </ul>

                        {/* Visual: Sharp Drop and Recovery */}
                        <div className="bg-white p-10 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] my-8 h-48 relative overflow-hidden flex flex-col items-center justify-center">
                            <span className="absolute top-4 left-6 text-[11px] font-bold tracking-[0.1em] uppercase text-[#7A7F87]">The Anatomy of a Panic</span>
                            <svg className="absolute bottom-6 left-0 w-full h-24 overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                                <path d="M0,20 L30,20 L40,90 L60,40 L100,20" fill="none" stroke="#1E4D3A" strokeWidth="2" strokeLinejoin="round" />
                                <circle cx="40" cy="90" r="3" fill="#64748B" />
                            </svg>
                            <span className="absolute bottom-[20%] left-[36%] text-[10px] uppercase font-bold text-[#64748B] tracking-wider translate-y-6">Panic Sale Point</span>
                            <span className="absolute right-6 top-[28%] text-[10px] uppercase font-bold text-[#1E4D3A] tracking-wider">Eventual Recovery</span>
                        </div>
                        <p className="border-l-2 border-[#1E4D3A] pl-4 text-[#2B2F36] italic">
                            Volatility is temporary. Fundamentals matter more long-term.
                        </p>
                    </section>

                    {/* Section 3 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Greed & Overconfidence</h2>
                        <p className="mb-6">
                            Greed appears when prices rise quickly. It is often fueled by <strong className="font-semibold text-[#2B2F36]">FOMO (Fear of Missing Out)</strong>—watching your neighbors or people on the internet make easy money while you sit on the sidelines.
                        </p>
                        <p className="mb-4">Common behaviors driven by greed:</p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">Chasing rising stocks:</strong> Buying at the absolute peak simply because the chart is vertically upward.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Ignoring valuation:</strong> Saying "price doesn't matter for a great company" right before a 60% crash.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Taking excessive risk:</strong> Borrowing money (margin) or putting 80% of your net worth into one hype-stock.</li>
                        </ul>
                    </section>

                    {/* Section 4 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Cognitive Biases</h2>
                        <div className="grid md:grid-cols-3 gap-6 mb-8">
                            <div className="border border-[#E5E7EB] bg-white rounded-[6px] p-5 shadow-sm">
                                <h4 className="text-[14px] font-bold text-[#1E4D3A] mb-2">Overconfidence</h4>
                                <p className="text-[13px] text-[#4A4F56]">Believing your stock research makes you smarter than millions of other market participants.</p>
                            </div>
                            <div className="border border-[#E5E7EB] bg-white rounded-[6px] p-5 shadow-sm">
                                <h4 className="text-[14px] font-bold text-[#1E4D3A] mb-2">Recency Bias</h4>
                                <p className="text-[13px] text-[#4A4F56]">Assuming whatever just happened will continue forever. For example, assuming a stock up 50% this year will be up 50% next year.</p>
                            </div>
                            <div className="border border-[#E5E7EB] bg-white rounded-[6px] p-5 shadow-sm">
                                <h4 className="text-[14px] font-bold text-[#1E4D3A] mb-2">Confirmation Bias</h4>
                                <p className="text-[13px] text-[#4A4F56]">Only seeking out news and Reddit threads that agree with your existing view on a stock.</p>
                            </div>
                        </div>
                    </section>

                    {/* Section 5 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">The Discipline Framework</h2>
                        <p className="mb-6">
                            How do you beat human biology? By building a mechanical, rigid process. Emulate the great investors by creating a checklist before you click "buy."
                        </p>

                        <div className="bg-[#F2F3F4] rounded-[8px] p-8 border border-[#E5E7EB]/50 mb-8">
                            <h4 className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-6 text-center">Pre-Purchase Checklist</h4>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-4">
                                    <div className="w-5 h-5 rounded-[4px] border-2 border-[#1E4D3A] flex items-center justify-center flex-shrink-0 mt-0.5"><span className="w-2.5 h-2.5 bg-[#1E4D3A] rounded-[2px] opacity-0"></span></div>
                                    <span className="text-[#2B2F36] font-medium">Do I understand how the business makes money?</span>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="w-5 h-5 rounded-[4px] border-2 border-[#1E4D3A] flex items-center justify-center flex-shrink-0 mt-0.5"><span className="w-2.5 h-2.5 bg-[#1E4D3A] rounded-[2px] opacity-0"></span></div>
                                    <span className="text-[#2B2F36] font-medium">Is the valuation reasonable compared to growth?</span>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="w-5 h-5 rounded-[4px] border-2 border-[#1E4D3A] flex items-center justify-center flex-shrink-0 mt-0.5"><span className="w-2.5 h-2.5 bg-[#1E4D3A] rounded-[2px] opacity-0"></span></div>
                                    <span className="text-[#2B2F36] font-medium">What is my time horizon? (It must be YEARS, not weeks).</span>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="w-5 h-5 rounded-[4px] border-2 border-[#1E4D3A] flex items-center justify-center flex-shrink-0 mt-0.5"><span className="w-2.5 h-2.5 bg-[#1E4D3A] rounded-[2px] opacity-0"></span></div>
                                    <span className="text-[#2B2F36] font-medium">Can I calmly handle a 30% drop in this stock tomorrow?</span>
                                </li>
                            </ul>
                        </div>

                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">The 24-Hour Rule:</strong> When you feel the intense emotional urge to buy or sell, force yourself to wait 24 hours. The emotion will usually fade, leaving logic behind.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Thesis Writing:</strong> Physically write down exactly why you bought the stock on an index card. If the stock falls, read the card. If the reasons are still true, do not sell.</li>
                        </ul>
                    </section>

                    <div className="bg-[#F2F3F4] border-l-4 border-l-[#1E4D3A] p-8 rounded-[8px] my-10">
                        <p className="text-lg text-[#2B2F36] font-medium leading-relaxed italic">
                            "Emotional control protects long-term returns. IQ is largely irrelevant if you panic scale at the bottom."
                        </p>
                    </div>

                    {/* Section 6 */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Risk vs Reward</h2>
                        <p className="mb-6">
                            Higher potential reward usually comes with higher volatility. You cannot get 25% annual returns without stomaching massive price swings.
                        </p>

                        {/* Visual: Risk Reward graph */}
                        <div className="w-full h-40 border-b-2 border-l-2 border-[#E5E7EB] relative mb-12 max-w-[500px] mx-auto">
                            <svg className="absolute bottom-0 left-0 w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                                <path d="M0,100 L100,0" fill="none" stroke="#E5E7EB" strokeWidth="1" strokeDasharray="4 4" />

                                <circle cx="20" cy="80" r="4" fill="#64748B" />
                                <text x="25" y="85" fontSize="6" fill="#7A7F87" fontWeight="bold">Low Risk / Low Return (Bonds)</text>

                                <circle cx="80" cy="20" r="4" fill="#1E4D3A" />
                                <text x="45" y="15" fontSize="6" fill="#1E4D3A" fontWeight="bold">High Risk / High Return (Individual Stocks)</text>
                            </svg>
                            <span className="absolute -left-12 top-10 -rotate-90 text-[11px] font-bold uppercase tracking-wide text-[#7A7F87]">Potential Reward</span>
                            <span className="absolute -bottom-6 right-10 text-[11px] font-bold uppercase tracking-wide text-[#7A7F87]">Risk (Volatility)</span>
                        </div>

                        <p className="mb-6">
                            Long-term investing significantly reduces your true risk (permanent loss of capital) when you are:
                        </p>
                        <ul className="list-disc pl-5 space-y-2 text-[#4A4F56]">
                            <li>Properly Diversified across assets</li>
                            <li>Extremely Patient through emotional cycles</li>
                            <li>Valuation-aware when purchasing</li>
                        </ul>
                    </section>

                    {/* Final LockIn Principle Box */}
                    <div className="bg-white border-l-4 border-l-[#1E4D3A] shadow-[0_4px_20px_rgba(0,0,0,0.04)] p-8 rounded-r-[8px] mt-12 text-center">
                        <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-3">Core Philosophy</h4>
                        <p className="text-xl text-[#2B2F36] font-medium leading-relaxed">
                            "Successful investing is not about prediction. It is about discipline, structure, and patience."
                        </p>
                    </div>

                </article>

                {/* Bottom Navigation */}
                <div className="mt-24 pt-10 border-t border-[#E5E7EB]/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <Link
                        href="/stocks/valuation-in-depth"
                        className="text-[14px] font-medium text-[#7A7F87] hover:text-[#2B2F36] transition-colors order-2 md:order-1"
                    >
                        ← Back to Valuation In Depth
                    </Link>
                    <Link
                        href="/finance/overview"
                        className="px-8 py-3.5 bg-[#1E4D3A] text-white text-[13px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px] order-1 md:order-2 w-full md:w-auto text-center"
                    >
                        Next Hub: Personal Finance
                    </Link>
                </div>

            </main>
        </div>
    );
}
