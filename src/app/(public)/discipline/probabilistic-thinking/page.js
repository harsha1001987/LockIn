"use client";

import Link from "next/link";

export default function ProbabilisticThinkingLesson() {
    return (
        <div className="min-h-screen bg-[#F9F9F8] text-[#2B2F36] font-sans selection:bg-[#1E4D3A] selection:text-white pb-32">

            <main className="w-full max-w-[750px] mx-auto px-6 pt-24 md:pt-32">

                {/* Header */}
                <div className="mb-16">
                    <nav className="text-[13px] text-[#7A7F87] font-medium tracking-wide flex items-center gap-2 mb-6">
                        <Link href="/discipline/overview" className="hover:text-[#1E4D3A] transition-colors">Discipline</Link>
                        <span>→</span>
                        <Link href="/discipline/decision-making" className="hover:text-[#1E4D3A] transition-colors">Decision-Making</Link>
                        <span>→</span>
                        <span className="text-[#2B2F36]">Probabilistic Thinking</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2B2F36] leading-[1.1]">
                        Probabilistic Thinking & Risk Management
                    </h1>
                </div>

                <article className="space-y-16 text-[17px] leading-[1.7] text-[#4A4F56]">

                    {/* Section 1 — Certainty vs Probability */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Certainty vs Probability</h2>
                        <p className="mb-6">
                            Most people think in terms of certainty — "this stock will go up" or "the market will crash." But in reality, almost nothing in finance is certain. Everything operates in probabilities.
                        </p>
                        <p className="mb-6">
                            Probabilistic thinking means saying: "There is maybe a 60% chance this stock goes up over 5 years, and a 40% chance it does not." This does not feel as satisfying as a bold prediction, but it is far more useful because it forces you to prepare for multiple outcomes.
                        </p>
                        <div className="bg-white p-6 border-l-2 border-[#1E4D3A] rounded-r-[6px] shadow-[0_2px_10px_rgba(0,0,0,0.02)] my-6">
                            <p className="text-[14px]">
                                <strong className="text-[#2B2F36]">Key Idea:</strong> Nobody can predict the future. The best you can do is estimate probabilities and size your bets accordingly. People who accept this make better decisions than those who believe they know what will happen.
                            </p>
                        </div>
                    </section>

                    {/* Section 2 — Thinking in Ranges */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Thinking in Ranges, Not Guarantees</h2>
                        <p className="mb-6">
                            Instead of expecting a specific outcome — "this investment will give me 15% returns" — think in ranges: "this could return anywhere from -5% to +20% over the next year."
                        </p>
                        <p className="mb-6">
                            Ranges are more honest. They prepare you for the fact that things might not go perfectly. They also prevent the disappointment that comes from expecting one specific number and not getting it.
                        </p>

                        {/* Visual: Risk Spectrum */}
                        <div className="bg-white p-8 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                            <h4 className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-6 text-center">Risk Spectrum Scale</h4>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <span className="w-28 text-[13px] font-bold text-[#2B2F36]">Savings Acct</span>
                                    <div className="flex-1 h-7 rounded-full overflow-hidden relative bg-gradient-to-r from-[#1E4D3A] to-[#52B788]" style={{ width: "100%" }}>
                                        <div className="absolute left-[5%] top-0 h-full w-1 bg-white/60"></div>
                                    </div>
                                    <span className="text-[12px] text-[#7A7F87] w-28 text-right">Low risk, low return</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="w-28 text-[13px] font-bold text-[#2B2F36]">Fixed Deposit</span>
                                    <div className="flex-1 h-7 rounded-full overflow-hidden relative bg-gradient-to-r from-[#1E4D3A] to-[#52B788]" style={{ width: "100%" }}>
                                        <div className="absolute left-[15%] top-0 h-full w-1 bg-white/60"></div>
                                    </div>
                                    <span className="text-[12px] text-[#7A7F87] w-28 text-right">Low-med risk</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="w-28 text-[13px] font-bold text-[#2B2F36]">Index Fund</span>
                                    <div className="flex-1 h-7 rounded-full overflow-hidden relative bg-gradient-to-r from-[#52B788] to-[#F59E0B]" style={{ width: "100%" }}>
                                        <div className="absolute left-[40%] top-0 h-full w-1 bg-white/60"></div>
                                    </div>
                                    <span className="text-[12px] text-[#7A7F87] w-28 text-right">Medium risk</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="w-28 text-[13px] font-bold text-[#2B2F36]">Single Stock</span>
                                    <div className="flex-1 h-7 rounded-full overflow-hidden relative bg-gradient-to-r from-[#F59E0B] to-[#EF4444]" style={{ width: "100%" }}>
                                        <div className="absolute left-[65%] top-0 h-full w-1 bg-white/60"></div>
                                    </div>
                                    <span className="text-[12px] text-[#7A7F87] w-28 text-right">High risk</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="w-28 text-[13px] font-bold text-[#2B2F36]">Crypto / Spec</span>
                                    <div className="flex-1 h-7 rounded-full overflow-hidden relative bg-gradient-to-r from-[#EF4444] to-[#DC2626]" style={{ width: "100%" }}>
                                        <div className="absolute left-[90%] top-0 h-full w-1 bg-white/60"></div>
                                    </div>
                                    <span className="text-[12px] text-[#7A7F87] w-28 text-right">Very high risk</span>
                                </div>
                            </div>
                            <p className="text-[12px] text-[#7A7F87] mt-5 text-center">Higher potential returns usually come with higher risk of loss. There is no free lunch.</p>
                        </div>
                    </section>

                    {/* Section 3 — Position Sizing */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Position Sizing — The Basics</h2>
                        <p className="mb-6">
                            Position sizing is simply deciding how much of your money to put into any single investment. This is one of the most important risk management tools, and most beginners ignore it completely.
                        </p>
                        <p className="mb-6">
                            The idea is simple: the less certain you are about an investment, the smaller the amount you should put in. The more certain (and more researched), the more you can allocate — but never everything.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">High confidence, well-researched:</strong> Maybe 10–15% of your portfolio in one stock. Still not everything.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Moderate confidence:</strong> 3–5% of your portfolio. Enough to benefit if right, not enough to hurt badly if wrong.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Speculative / uncertain:</strong> 1–2% of your portfolio. This is "learning money." You can afford to lose it.</li>
                        </ul>
                    </section>

                    {/* Section 4 — Diversification */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Diversification as Risk Control</h2>
                        <p className="mb-6">
                            Diversification means spreading your money across different investments so that if one fails, the others can absorb the loss. It is the simplest form of protection against being wrong.
                        </p>
                        <p className="mb-6">
                            If your entire portfolio is in one stock and that company has a bad year, your entire financial situation suffers. If that stock is only 5% of your portfolio, the damage is manageable.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">Across assets:</strong> Stocks, bonds, savings, real estate — different types behave differently in different conditions.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Across sectors:</strong> Technology, healthcare, banking — if one sector drops, others may hold steady.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Across time:</strong> Invest regularly (monthly SIPs) instead of all at once. This spreads your entry points.</li>
                        </ul>
                        <p className="mt-6 border-l-2 border-[#E5E7EB] pl-4 italic text-[#7A7F87] text-[15px]">
                            Diversification does not eliminate risk. It reduces the impact of any single bad decision. That is its job.
                        </p>
                    </section>

                    {/* Section 5 — Reviewing Decisions Without Ego */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Reviewing Decisions Without Ego</h2>
                        <p className="mb-6">
                            After every major decision, review it honestly. Not whether it made money — but whether the process was sound. A good process can lose money due to bad luck. A bad process can make money due to good luck. Judge the process, not just the outcome.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">Did I follow my checklist?</strong></li>
                            <li><strong className="font-semibold text-[#2B2F36]">Did I size the position correctly?</strong></li>
                            <li><strong className="font-semibold text-[#2B2F36]">Did I make the decision calmly, or under emotional pressure?</strong></li>
                            <li><strong className="font-semibold text-[#2B2F36]">What would I do differently next time?</strong></li>
                        </ul>
                        <p className="mt-6">
                            This is not about guilt or self-criticism. It is about learning. Every decision — good or bad — is data for making the next one better.
                        </p>
                    </section>

                    {/* Scenario */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Scenario</h2>

                        <div className="bg-white p-6 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] mb-8">
                            <h4 className="text-[13px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-4">Situation</h4>
                            <p className="text-[15px] text-[#4A4F56]">
                                You invest 80% of your total capital in one single stock because you are very confident about it.
                            </p>
                        </div>

                        <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50">
                            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-4">Questions To Think About</h4>
                            <ol className="list-decimal pl-5 space-y-3 text-[15px] text-[#2B2F36]">
                                <li>What level of risk has been created by this decision?</li>
                                <li>What could diversification have reduced?</li>
                                <li>If this stock drops 50%, how would it affect your entire financial stability?</li>
                                <li>What position size would have been more appropriate?</li>
                            </ol>
                            <p className="mt-5 text-[13px] text-[#7A7F87] italic">
                                Confidence in an investment does not reduce its risk. Only position sizing does.
                            </p>
                        </div>
                    </section>

                </article>

                {/* Bottom Navigation */}
                <div className="mt-24 pt-10 border-t border-[#E5E7EB]/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <Link
                        href="/discipline/decision-frameworks"
                        className="text-[14px] font-medium text-[#7A7F87] hover:text-[#2B2F36] transition-colors order-2 md:order-1"
                    >
                        ← Previous: Decision Frameworks
                    </Link>
                    <Link
                        href="/discipline/long-term"
                        className="px-8 py-3.5 bg-[#1E4D3A] text-white text-[13px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px] order-1 md:order-2 w-full md:w-auto text-center"
                    >
                        Continue to Long-Term Thinking
                    </Link>
                </div>

            </main>
        </div>
    );
}
