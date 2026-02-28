"use client";

import Link from "next/link";

export default function DecisionFrameworksLesson() {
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
                        <span className="text-[#2B2F36]">Decision Frameworks</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2B2F36] leading-[1.1]">
                        Decision Frameworks That Reduce Error
                    </h1>
                </div>

                <article className="space-y-16 text-[17px] leading-[1.7] text-[#4A4F56]">

                    {/* Section 1 — Why Humans Make Impulsive Decisions */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Why Humans Make Impulsive Decisions</h2>
                        <p className="mb-6">
                            The human brain is designed for quick decisions — fighting a predator, grabbing food before it runs away. That same wiring is still active when you look at stock prices or consider a purchase. Your brain treats many financial decisions as urgent even when they are not.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">Urgency illusion:</strong> The brain makes everything feel "now or never." In reality, most financial decisions can wait a day, a week, or even a month without any real consequence.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Complexity avoidance:</strong> When a decision feels too complicated, the brain defaults to the simplest option — which is often "just do it" or "follow the crowd."</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Anchoring:</strong> The first number or piece of information you see influences all your later thinking, even if that first number was irrelevant.</li>
                        </ul>
                        <p className="mt-6">
                            Frameworks exist to override these tendencies. They slow you down, break the decision into smaller steps, and remove the pressure to act immediately.
                        </p>
                    </section>

                    {/* Section 2 — Pre-Commitment Systems */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Pre-Commitment Systems</h2>
                        <p className="mb-6">
                            A pre-commitment system is a set of rules you decide on before the emotional situation happens. You make the decision when you are calm, so your future (emotional) self follows the plan instead of guessing.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">"I will invest ₹10,000 every month, regardless of market conditions."</strong> — This removes the temptation to time the market.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">"I will not sell any investment within the first 3 years unless the company's fundamentals break."</strong> — This prevents panic selling.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">"I will not invest more than 10% of my portfolio in any single stock."</strong> — This limits the damage from any one bad decision.</li>
                        </ul>
                        <p className="mt-6">
                            Write your rules down. Put them where you can see them. When the emotional moment comes, follow the rules instead of your feelings.
                        </p>
                    </section>

                    {/* Section 3 — The Checklist Method */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">The Checklist Method</h2>
                        <p className="mb-6">
                            Checklists are used by airline pilots before every flight and by surgeons before every operation. These are highly skilled professionals — but they still use checklists because human memory is unreliable under pressure.
                        </p>
                        <p className="mb-6">
                            The same idea applies to financial decisions. Before investing in anything, run through a simple checklist:
                        </p>

                        {/* Visual: Investment Checklist */}
                        <div className="bg-white p-8 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                            <h4 className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-6 text-center">Simple Investment Checklist</h4>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 p-4 bg-[#F9F9F8] rounded-[6px] border border-[#E5E7EB]/60">
                                    <div className="w-7 h-7 rounded-[4px] border-2 border-[#1E4D3A] flex items-center justify-center shrink-0">
                                        <span className="text-[#1E4D3A] text-[12px] font-bold">1</span>
                                    </div>
                                    <p className="text-[14px] text-[#2B2F36] font-medium">Do I understand what this business actually does?</p>
                                </div>
                                <div className="flex items-center gap-4 p-4 bg-[#F9F9F8] rounded-[6px] border border-[#E5E7EB]/60">
                                    <div className="w-7 h-7 rounded-[4px] border-2 border-[#1E4D3A] flex items-center justify-center shrink-0">
                                        <span className="text-[#1E4D3A] text-[12px] font-bold">2</span>
                                    </div>
                                    <p className="text-[14px] text-[#2B2F36] font-medium">Is the valuation reasonable, or is the price driven by hype?</p>
                                </div>
                                <div className="flex items-center gap-4 p-4 bg-[#F9F9F8] rounded-[6px] border border-[#E5E7EB]/60">
                                    <div className="w-7 h-7 rounded-[4px] border-2 border-[#1E4D3A] flex items-center justify-center shrink-0">
                                        <span className="text-[#1E4D3A] text-[12px] font-bold">3</span>
                                    </div>
                                    <p className="text-[14px] text-[#2B2F36] font-medium">What is the worst-case scenario? How much can I realistically lose?</p>
                                </div>
                                <div className="flex items-center gap-4 p-4 bg-[#F9F9F8] rounded-[6px] border border-[#E5E7EB]/60">
                                    <div className="w-7 h-7 rounded-[4px] border-2 border-[#1E4D3A] flex items-center justify-center shrink-0">
                                        <span className="text-[#1E4D3A] text-[12px] font-bold">4</span>
                                    </div>
                                    <p className="text-[14px] text-[#2B2F36] font-medium">What is my time horizon? Can I hold this for 3–5+ years?</p>
                                </div>
                                <div className="flex items-center gap-4 p-4 bg-[#F9F9F8] rounded-[6px] border border-[#E5E7EB]/60">
                                    <div className="w-7 h-7 rounded-[4px] border-2 border-[#1E4D3A] flex items-center justify-center shrink-0">
                                        <span className="text-[#1E4D3A] text-[12px] font-bold">5</span>
                                    </div>
                                    <p className="text-[14px] text-[#2B2F36] font-medium">Am I acting on analysis or on excitement?</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Section 4 — Define Objective and Risk */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Define Objective Before Acting</h2>
                        <p className="mb-6">
                            Before putting money into anything, be able to answer one clear question: "What am I trying to achieve?" If the answer is vague — "I want to make money" — that is not an objective. That is a wish.
                        </p>
                        <p className="mb-6">
                            A real objective looks like: "I want to grow this money by 8–12% per year over 7 years to fund a home down payment." Now you have a number, a timeline, and a purpose. That clarity shapes every decision after it.
                        </p>

                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight mt-12">Define Risk Before Reward</h2>
                        <p className="mb-6">
                            Most people think about how much they can gain first. Structured thinking requires you to think about how much you can lose first.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">How much can I afford to lose if this goes to zero?</strong> If the answer scares you, you are investing too much.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">What triggers would make me sell?</strong> Decide this now, while calm. Not during a panic.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Is the potential reward worth this specific risk?</strong> Sometimes the answer is no, and that is the right answer.</li>
                        </ul>
                    </section>

                    <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50">
                        <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-3">Core Principle</h4>
                        <p className="text-xl text-[#2B2F36] font-medium leading-relaxed">
                            "A system reduces variability in behavior."
                        </p>
                        <p className="text-[14px] text-[#7A7F87] mt-3 leading-relaxed">
                            Without a system, each decision depends on your mood. With a system, each decision follows the same process regardless of how you feel.
                        </p>
                    </div>

                    {/* Visual: Decision Tree */}
                    <div className="bg-white p-8 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                        <h4 className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-6 text-center">Simple Decision Tree</h4>
                        <div className="flex flex-col items-center gap-3 text-center text-[14px]">
                            <div className="px-6 py-4 bg-[#F2F3F4] border border-[#E5E7EB] rounded-[6px] w-full max-w-[320px] font-medium text-[#2B2F36]">
                                Do I understand this investment?
                            </div>
                            <div className="flex gap-8 items-start">
                                <div className="flex flex-col items-center gap-2">
                                    <span className="text-[#DC2626] font-bold text-[13px]">No →</span>
                                    <div className="px-4 py-3 bg-[#FEF2F2] border border-[#FECACA] rounded-[6px] text-[12px] text-[#DC2626] font-medium">Stop. Research more.</div>
                                </div>
                                <div className="flex flex-col items-center gap-2">
                                    <span className="text-[#1E4D3A] font-bold text-[13px]">Yes ↓</span>
                                </div>
                            </div>
                            <div className="px-6 py-4 bg-[#F2F3F4] border border-[#E5E7EB] rounded-[6px] w-full max-w-[320px] font-medium text-[#2B2F36]">
                                Is the valuation reasonable?
                            </div>
                            <div className="flex gap-8 items-start">
                                <div className="flex flex-col items-center gap-2">
                                    <span className="text-[#DC2626] font-bold text-[13px]">No →</span>
                                    <div className="px-4 py-3 bg-[#FEF2F2] border border-[#FECACA] rounded-[6px] text-[12px] text-[#DC2626] font-medium">Wait for better price.</div>
                                </div>
                                <div className="flex flex-col items-center gap-2">
                                    <span className="text-[#1E4D3A] font-bold text-[13px]">Yes ↓</span>
                                </div>
                            </div>
                            <div className="px-6 py-4 bg-[#F2F3F4] border border-[#E5E7EB] rounded-[6px] w-full max-w-[320px] font-medium text-[#2B2F36]">
                                Can I afford to lose this amount?
                            </div>
                            <div className="flex gap-8 items-start">
                                <div className="flex flex-col items-center gap-2">
                                    <span className="text-[#DC2626] font-bold text-[13px]">No →</span>
                                    <div className="px-4 py-3 bg-[#FEF2F2] border border-[#FECACA] rounded-[6px] text-[12px] text-[#DC2626] font-medium">Reduce position size.</div>
                                </div>
                                <div className="flex flex-col items-center gap-2">
                                    <span className="text-[#1E4D3A] font-bold text-[13px]">Yes ↓</span>
                                </div>
                            </div>
                            <div className="px-6 py-4 bg-[#1E4D3A] text-white rounded-[6px] w-full max-w-[320px] font-bold">
                                Proceed with the investment.
                            </div>
                        </div>
                    </div>

                    {/* Practice Case */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Practice Case</h2>
                        <p className="mb-6">You are evaluating a stock with the following numbers:</p>

                        <div className="bg-white p-6 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] mb-8">
                            <h4 className="text-[13px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-4">Stock Evaluation</h4>
                            <ul className="space-y-2 text-[14px] text-[#4A4F56]">
                                <li className="flex justify-between"><span>Revenue Growth</span><span className="font-semibold text-[#2B2F36]">12% per year</span></li>
                                <li className="flex justify-between"><span>P/E Ratio</span><span className="font-semibold text-[#2B2F36]">28</span></li>
                                <li className="flex justify-between"><span>Debt-to-Equity</span><span className="font-semibold text-[#DC2626]">2.5</span></li>
                            </ul>
                        </div>

                        <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50">
                            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-4">Questions To Think About</h4>
                            <ol className="list-decimal pl-5 space-y-3 text-[15px] text-[#2B2F36]">
                                <li>What risks stand out from these numbers?</li>
                                <li>What would need to be investigated further before deciding?</li>
                                <li>Is 12% growth enough to justify a P/E of 28?</li>
                                <li>Would you act immediately or wait for more information?</li>
                            </ol>
                            <p className="mt-5 text-[13px] text-[#7A7F87] italic">
                                Run the numbers through the checklist above. Practice the process, not just the answer.
                            </p>
                        </div>
                    </section>

                </article>

                {/* Bottom Navigation */}
                <div className="mt-24 pt-10 border-t border-[#E5E7EB]/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <Link
                        href="/discipline/decision-making"
                        className="text-[14px] font-medium text-[#7A7F87] hover:text-[#2B2F36] transition-colors order-2 md:order-1"
                    >
                        ← Previous: Structured Decision-Making
                    </Link>
                    <Link
                        href="/discipline/probabilistic-thinking"
                        className="px-8 py-3.5 bg-[#1E4D3A] text-white text-[13px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px] order-1 md:order-2 w-full md:w-auto text-center"
                    >
                        Continue to Probabilistic Thinking
                    </Link>
                </div>

            </main>
        </div>
    );
}
