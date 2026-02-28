"use client";

import Link from "next/link";

export default function EmotionalTriggersLesson() {
    return (
        <div className="min-h-screen bg-[#F9F9F8] text-[#2B2F36] font-sans selection:bg-[#1E4D3A] selection:text-white pb-32">

            <main className="w-full max-w-[750px] mx-auto px-6 pt-24 md:pt-32">

                {/* Header */}
                <div className="mb-16">
                    <nav className="text-[13px] text-[#7A7F87] font-medium tracking-wide flex items-center gap-2 mb-6">
                        <Link href="/discipline/overview" className="hover:text-[#1E4D3A] transition-colors">Discipline</Link>
                        <span>→</span>
                        <Link href="/discipline/emotional-control" className="hover:text-[#1E4D3A] transition-colors">Emotional Control</Link>
                        <span>→</span>
                        <span className="text-[#2B2F36]">Emotional Triggers</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2B2F36] leading-[1.1]">
                        Understanding Emotional Triggers
                    </h1>
                </div>

                <article className="space-y-16 text-[17px] leading-[1.7] text-[#4A4F56]">

                    {/* Section 1 — What Triggers Emotional Decisions */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">What Triggers Emotional Decisions?</h2>
                        <p className="mb-6">
                            Most bad financial decisions are not caused by lack of knowledge. They are caused by strong emotions that override logic. When you feel panic, excitement, or pressure from the people around you, your brain shifts from thoughtful analysis to fast, instinctive reactions.
                        </p>
                        <p className="mb-6">
                            Three of the most common emotional triggers in financial decisions are:
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">Loss aversion:</strong> The pain of losing money feels much stronger than the pleasure of gaining the same amount.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Fear of missing out (FOMO):</strong> Seeing others make money makes you feel left behind, pushing you to act without thinking.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Social comparison:</strong> Measuring your financial progress against friends, family, or social media creates pressure to take shortcuts or overspend.</li>
                        </ul>
                    </section>

                    {/* Section 2 — Loss Aversion */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Loss Aversion — Explained Simply</h2>
                        <p className="mb-6">
                            Research in behavioral psychology has shown that losing ₹10,000 feels roughly twice as painful as gaining ₹10,000 feels good. This is called loss aversion. It is hardwired into the human brain — it is not a flaw in your personality.
                        </p>
                        <p className="mb-6">
                            In practical terms, this means when your investments drop even a small amount, your brain screams "sell — stop the pain." But when your investments go up the same amount, you barely notice. This imbalance causes people to sell too early during dips and miss the recovery.
                        </p>

                        {/* Visual: Fear vs Rational Response */}
                        <div className="bg-white p-8 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                            <h4 className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-6 text-center">Fear vs Rational Response</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="p-5 bg-[#FEF2F2] rounded-[6px] border border-[#FECACA]">
                                    <h5 className="text-[13px] font-bold text-[#DC2626] uppercase tracking-wide mb-3">Fear Response</h5>
                                    <ul className="space-y-2 text-[13px] text-[#4A4F56]">
                                        <li className="flex items-start gap-2"><span className="text-[#DC2626] mt-0.5">→</span> Market drops 10%</li>
                                        <li className="flex items-start gap-2"><span className="text-[#DC2626] mt-0.5">→</span> Panic sets in</li>
                                        <li className="flex items-start gap-2"><span className="text-[#DC2626] mt-0.5">→</span> Sell everything immediately</li>
                                        <li className="flex items-start gap-2"><span className="text-[#DC2626] mt-0.5">→</span> Lock in the loss permanently</li>
                                    </ul>
                                </div>
                                <div className="p-5 bg-[#F0FDF4] rounded-[6px] border border-[#BBF7D0]">
                                    <h5 className="text-[13px] font-bold text-[#1E4D3A] uppercase tracking-wide mb-3">Rational Response</h5>
                                    <ul className="space-y-2 text-[13px] text-[#4A4F56]">
                                        <li className="flex items-start gap-2"><span className="text-[#1E4D3A] mt-0.5">→</span> Market drops 10%</li>
                                        <li className="flex items-start gap-2"><span className="text-[#1E4D3A] mt-0.5">→</span> Acknowledge the discomfort</li>
                                        <li className="flex items-start gap-2"><span className="text-[#1E4D3A] mt-0.5">→</span> Check if the reason you invested still holds</li>
                                        <li className="flex items-start gap-2"><span className="text-[#1E4D3A] mt-0.5">→</span> Decide based on data, not feelings</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Section 3 — Recency Bias */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Recency Bias</h2>
                        <p className="mb-6">
                            Recency bias means you give more weight to things that happened recently and less weight to things that happened in the past, even if the past data is more important.
                        </p>
                        <p className="mb-6">
                            For example, if the market has been going up for the last three months, recency bias makes you believe it will keep going up forever. If it just dropped last week, recency bias makes you feel like it will keep falling.
                        </p>
                        <p>
                            Neither is true. Markets move in cycles. What happened last week tells you very little about what will happen over the next 5 or 10 years. But recency bias makes recent events feel like the most important ones.
                        </p>
                        <div className="bg-white p-6 border-l-2 border-[#1E4D3A] rounded-r-[6px] shadow-[0_2px_10px_rgba(0,0,0,0.02)] my-6">
                            <p className="text-[14px]">
                                <strong className="text-[#2B2F36]">Simple Check:</strong> Before making a financial decision, ask — "Am I reacting to what happened this week, or thinking about what matters over the next 5 years?"
                            </p>
                        </div>
                    </section>

                    {/* Section 4 — Emotional Escalation Pattern */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Emotional Escalation Pattern</h2>
                        <p className="mb-6">
                            Emotional decisions rarely happen in one step. They follow a pattern. Understanding this pattern helps you catch yourself before you reach the final stage.
                        </p>

                        {/* Visual: Volatility Reaction Cycle */}
                        <div className="bg-white p-8 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] mb-6">
                            <h4 className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-6 text-center">Emotional Escalation Cycle</h4>
                            <div className="flex flex-col items-center gap-3 text-center text-[14px]">
                                <div className="px-6 py-4 bg-[#F2F3F4] border border-[#E5E7EB] rounded-[6px] w-full max-w-[320px] font-medium text-[#2B2F36]">
                                    1. Trigger
                                    <p className="text-[12px] text-[#7A7F87] font-normal mt-1">Market drops, bad news, friend's loss</p>
                                </div>
                                <span className="text-[#DC2626] font-bold">↓</span>
                                <div className="px-6 py-4 bg-[#FEF2F2] border border-[#FECACA] rounded-[6px] w-full max-w-[320px] font-medium text-[#DC2626]">
                                    2. Anxiety
                                    <p className="text-[12px] text-[#7A7F87] font-normal mt-1">Worry, checking portfolio repeatedly</p>
                                </div>
                                <span className="text-[#DC2626] font-bold">↓</span>
                                <div className="px-6 py-4 bg-[#FEF2F2] border border-[#F87171] rounded-[6px] w-full max-w-[320px] font-medium text-[#DC2626]">
                                    3. Urgent Action
                                    <p className="text-[12px] text-[#7A7F87] font-normal mt-1">Sell immediately, feels like relief</p>
                                </div>
                                <span className="text-[#DC2626] font-bold">↓</span>
                                <div className="px-6 py-4 bg-[#F2F3F4] border border-[#E5E7EB] rounded-[6px] w-full max-w-[320px] font-medium text-[#7A7F87]">
                                    4. Regret
                                    <p className="text-[12px] text-[#7A7F87] font-normal mt-1">Market recovers, loss is permanent</p>
                                </div>
                            </div>
                        </div>

                        <p>
                            The key is to catch yourself between step 1 and step 3. If you can pause at the anxiety stage and ask structured questions instead of acting, you break the cycle.
                        </p>
                    </section>

                    {/* Section 5 — Building Awareness */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Building Awareness Before Control</h2>
                        <p className="mb-6">
                            You cannot control something you do not notice. Before you can manage your emotional reactions, you need to recognize them when they happen.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">Notice physical signals:</strong> Fast heartbeat, tight chest, urgency to "do something now" — these are signs your emotions are driving, not your logic.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Notice behavioral signals:</strong> Checking your portfolio every hour, reading only negative news, talking about money with anxiety — these are patterns to watch for.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Name the feeling:</strong> Simply saying "I am feeling fear right now" can reduce the intensity of the emotion. This is a well-studied effect in psychology called labeling.</li>
                        </ul>
                    </section>

                    <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50">
                        <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-3">Core Principle</h4>
                        <p className="text-xl text-[#2B2F36] font-medium leading-relaxed">
                            "You cannot control what you do not recognize."
                        </p>
                        <p className="text-[14px] text-[#7A7F87] mt-3 leading-relaxed">
                            Awareness is the first step. Control comes after recognition. The order cannot be reversed.
                        </p>
                    </div>

                    {/* Practice & Reflection */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Practice & Reflection</h2>

                        <div className="bg-white p-6 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] mb-8">
                            <h4 className="text-[13px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-4">Scenario</h4>
                            <p className="text-[15px] text-[#4A4F56]">
                                The market drops 15% in two weeks. Your portfolio is down significantly. You feel a strong urge to sell everything and move to cash.
                            </p>
                        </div>

                        <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50">
                            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-4">Questions To Think About</h4>
                            <ol className="list-decimal pl-5 space-y-3 text-[15px] text-[#2B2F36]">
                                <li>What psychological bias is most likely active right now?</li>
                                <li>Is this short-term volatility or a permanent loss? How can you tell the difference?</li>
                                <li>What structured questions should you ask yourself before making any move?</li>
                                <li>What information would reduce the emotional reaction?</li>
                            </ol>
                            <p className="mt-5 text-[13px] text-[#7A7F87] italic">
                                No answers provided. The goal is to practice recognizing your own thought process under pressure.
                            </p>
                        </div>
                    </section>

                </article>

                {/* Bottom Navigation */}
                <div className="mt-24 pt-10 border-t border-[#E5E7EB]/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <Link
                        href="/discipline/emotional-control"
                        className="text-[14px] font-medium text-[#7A7F87] hover:text-[#2B2F36] transition-colors order-2 md:order-1"
                    >
                        ← Previous: Emotional Control
                    </Link>
                    <Link
                        href="/discipline/emotional-regulation"
                        className="px-8 py-3.5 bg-[#1E4D3A] text-white text-[13px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px] order-1 md:order-2 w-full md:w-auto text-center"
                    >
                        Continue to Emotional Regulation
                    </Link>
                </div>

            </main>
        </div>
    );
}
