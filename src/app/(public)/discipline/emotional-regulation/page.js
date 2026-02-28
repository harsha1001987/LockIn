"use client";

import Link from "next/link";

export default function EmotionalRegulationLesson() {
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
                        <span className="text-[#2B2F36]">Regulation Framework</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2B2F36] leading-[1.1]">
                        Emotional Regulation Framework
                    </h1>
                </div>

                <article className="space-y-16 text-[17px] leading-[1.7] text-[#4A4F56]">

                    {/* Section 1 — The Pause Rule */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">The Pause Rule (24-Hour Rule)</h2>
                        <p className="mb-6">
                            The simplest and most effective regulation tool is also the most boring one — waiting. The 24-hour rule means: when you feel strongly about making a financial decision, do nothing for at least 24 hours.
                        </p>
                        <p className="mb-6">
                            This is not about ignoring the situation. It is about giving your brain time to shift from the emotional, reactive part (the amygdala) to the logical, planning part (the prefrontal cortex). Most of the time, after sleeping on it, the urgency disappears.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">Feel the urge to sell?</strong> Wait 24 hours. Then ask: has the fundamental reason I invested changed?</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Feel the urge to buy something hot?</strong> Wait 24 hours. Then ask: would I buy this if nobody else was talking about it?</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Feel panic after news headlines?</strong> Wait 24 hours. Then check: was the last similar panic a real disaster, or did the market recover?</li>
                        </ul>
                    </section>

                    {/* Section 2 — Writing Before Acting */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Writing Before Acting</h2>
                        <p className="mb-6">
                            Before making any significant financial decision, write down your reasoning. Not in your head — on paper or in a notes app. Writing forces your thoughts to become concrete instead of staying vague.
                        </p>
                        <p className="mb-6">
                            A simple template:
                        </p>
                        <div className="bg-white p-6 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] mb-6">
                            <ul className="space-y-3 text-[14px] text-[#4A4F56]">
                                <li className="flex gap-3"><span className="font-bold text-[#2B2F36] shrink-0">1.</span> What am I about to do?</li>
                                <li className="flex gap-3"><span className="font-bold text-[#2B2F36] shrink-0">2.</span> Why do I want to do this?</li>
                                <li className="flex gap-3"><span className="font-bold text-[#2B2F36] shrink-0">3.</span> Is this based on data or a feeling?</li>
                                <li className="flex gap-3"><span className="font-bold text-[#2B2F36] shrink-0">4.</span> What is the worst thing that could happen if I wait?</li>
                                <li className="flex gap-3"><span className="font-bold text-[#2B2F36] shrink-0">5.</span> What would a calm, rational version of me do?</li>
                            </ul>
                        </div>
                        <p>
                            If you cannot clearly write down a logical reason for the decision, it is most likely an emotional impulse. This one exercise prevents more bad decisions than any amount of market analysis.
                        </p>
                    </section>

                    {/* Section 3 — Separating Data from Feeling */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Separating Data from Feeling</h2>
                        <p className="mb-6">
                            Feelings are not data. "I think this stock will crash" is a feeling. "This company's revenue dropped 30% and debt doubled" is data. Both might lead you to sell, but only one is a valid reason.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">Data:</strong> Revenue, profit margins, debt levels, industry trends, economic indicators. These are measurable and verifiable.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Feelings:</strong> "The market feels scary," "Everyone is buying this," "I have a bad feeling." These are real emotions, but they are not evidence.</li>
                        </ul>
                        <p className="mt-6">
                            The discipline is to always ask: "Is this decision based on something I can point to in the numbers, or something I feel in my gut?" Both matter, but they should not be given equal decision-making weight.
                        </p>
                    </section>

                    {/* Section 4 — Emotional Tolerance to Volatility */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Building Emotional Tolerance to Volatility</h2>
                        <p className="mb-6">
                            Volatility — prices going up and down — is completely normal in markets. It is not a sign that something is wrong. It is the natural cost of earning returns higher than a savings account.
                        </p>
                        <p className="mb-6">
                            The problem is not volatility itself. The problem is your reaction to it. Building tolerance means training yourself to stay calm through normal market movement. Here are practical ways to do this:
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">Check less often:</strong> Looking at your portfolio daily makes every small drop feel like a crisis. Check monthly or quarterly.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Study historical recoveries:</strong> Every major market crash in history was followed by a recovery. Knowing this does not prevent fear, but it gives you context.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Start small:</strong> If you are new to investing, start with small amounts. This builds tolerance gradually without risking large sums.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Have a written plan:</strong> When you already have a plan for what to do during a drop, you do not need to make decisions under stress. The plan decides for you.</li>
                        </ul>
                    </section>

                    {/* Section 5 — Why Emotional Control Improves Returns */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Why Emotional Control Improves Returns Over Time</h2>
                        <p className="mb-6">
                            Studies consistently show that the average investor earns significantly less than the market itself. Not because they pick bad stocks, but because they buy when prices are high (excitement) and sell when prices are low (panic).
                        </p>
                        <p className="mb-6">
                            An investor who simply stayed invested through ups and downs — doing nothing — often outperforms the investor who constantly tries to time the market based on feelings.
                        </p>

                        {/* Visual: Trigger → Pause → Evaluate → Decide */}
                        <div className="bg-white p-8 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                            <h4 className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-6 text-center">Structured Response Framework</h4>
                            <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-4 text-center">
                                <div className="px-5 py-4 bg-[#FEF2F2] border border-[#FECACA] rounded-[6px] text-[13px] font-medium text-[#DC2626] w-full md:w-auto">
                                    Trigger
                                    <p className="text-[11px] text-[#7A7F87] font-normal mt-1">Something happens</p>
                                </div>
                                <span className="text-[#7A7F87] rotate-90 md:rotate-0 font-bold">→</span>
                                <div className="px-5 py-4 bg-[#F2F3F4] border border-[#E5E7EB] rounded-[6px] text-[13px] font-medium text-[#2B2F36] w-full md:w-auto">
                                    Pause
                                    <p className="text-[11px] text-[#7A7F87] font-normal mt-1">Wait 24 hours</p>
                                </div>
                                <span className="text-[#7A7F87] rotate-90 md:rotate-0 font-bold">→</span>
                                <div className="px-5 py-4 bg-[#F0FDF4] border border-[#BBF7D0] rounded-[6px] text-[13px] font-medium text-[#1E4D3A] w-full md:w-auto">
                                    Evaluate
                                    <p className="text-[11px] text-[#7A7F87] font-normal mt-1">Data, not feelings</p>
                                </div>
                                <span className="text-[#7A7F87] rotate-90 md:rotate-0 font-bold">→</span>
                                <div className="px-5 py-4 bg-[#1E4D3A] text-white rounded-[6px] text-[13px] font-medium w-full md:w-auto">
                                    Decide
                                    <p className="text-[11px] text-white/70 font-normal mt-1">Rational action</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Challenge Scenario */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Challenge Scenario</h2>

                        <div className="bg-white p-6 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] mb-8">
                            <h4 className="text-[13px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-4">Situation</h4>
                            <p className="text-[15px] text-[#4A4F56]">
                                A stock you have been watching rises 40% in one month. Your friends are investing heavily in it and talking about the gains they have made. You feel the pull to invest now before you "miss out."
                            </p>
                        </div>

                        <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50">
                            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-4">Questions To Think About</h4>
                            <ol className="list-decimal pl-5 space-y-3 text-[15px] text-[#2B2F36]">
                                <li>What emotional bias might be active here?</li>
                                <li>Are you reacting to data about the company or the momentum of the price?</li>
                                <li>What valuation questions should you ask before investing?</li>
                                <li>Would waiting a week or a month reduce the risk?</li>
                            </ol>
                            <p className="mt-5 text-[13px] text-[#7A7F87] italic">
                                The urgency you feel is part of the problem. Run through the framework before acting.
                            </p>
                        </div>
                    </section>

                </article>

                {/* Bottom Navigation */}
                <div className="mt-24 pt-10 border-t border-[#E5E7EB]/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <Link
                        href="/discipline/emotional-triggers"
                        className="text-[14px] font-medium text-[#7A7F87] hover:text-[#2B2F36] transition-colors order-2 md:order-1"
                    >
                        ← Previous: Emotional Triggers
                    </Link>
                    <Link
                        href="/discipline/decision-making"
                        className="px-8 py-3.5 bg-[#1E4D3A] text-white text-[13px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px] order-1 md:order-2 w-full md:w-auto text-center"
                    >
                        Continue to Decision-Making
                    </Link>
                </div>

            </main>
        </div>
    );
}
