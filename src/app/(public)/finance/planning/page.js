"use client";

import Link from "next/link";

export default function DebtAndPlanning() {
    return (
        <div className="min-h-screen bg-[#F9F9F8] text-[#2B2F36] font-sans selection:bg-[#1E4D3A] selection:text-white pb-32">

            <main className="w-full max-w-[750px] mx-auto px-6 pt-24 md:pt-32">

                <div className="mb-16">
                    <nav className="text-[13px] text-[#7A7F87] font-medium tracking-wide flex items-center gap-2 mb-6">
                        <Link href="/finance/overview" className="hover:text-[#1E4D3A] transition-colors">Personal Finance</Link>
                        <span>→</span>
                        <span className="text-[#2B2F36]">Debt & Long-Term Planning</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2B2F36] leading-[1.1]">
                        Debt & Long-Term Planning
                    </h1>
                </div>

                <article className="space-y-16 text-[17px] leading-[1.7] text-[#4A4F56]">

                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Good Debt vs Bad Debt</h2>
                        <p className="mb-6">
                            Debt is merely a tool. It is an accelerator. It amplifies whatever direction you are already heading in financially.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li>
                                <strong className="font-semibold text-[#2B2F36]">Good Debt:</strong> Borrowing money to acquire an appreciating asset or increase earning power. Examples include a reasonable mortgage on a home, or strategic business loans. If the asset reliably earns a 10% return and the debt costs you 5%, the debt is making you rich.
                            </li>
                            <li>
                                <strong className="font-semibold text-[#2B2F36]">Bad Debt:</strong> Borrowing money to acquire a depreciating asset—something that goes down in value the moment you buy it. The worst offender is high-interest credit card debt used to fund discretionary spending (dining out, vacations, clothes). If you carry a 24% interest balance, you are mathematically guaranteeing your own poverty.
                            </li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Interest & Compounding Reality</h2>
                        <p className="mb-6">
                            Compound interest is a double-edged sword. If you are an investor, it is the eighth wonder of the world, growing your wealth exponentially in the background line while you sleep. If you carry a balance on a credit card, you are on the wrong side of that sword.
                        </p>
                        <p>
                            Every dollar paid towards high-interest debt is a guaranteed, tax-free return on your money. No stock or real estate investment can safely promise a 20%+ return. A disciplined financial structure prioritizes aggressive debt elimination before aggressive investing.
                        </p>
                    </section>

                    <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50 my-10">
                        <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-3">Tip From The Greats</h4>
                        <p className="text-lg text-[#2B2F36] italic leading-relaxed">
                            "Compound interest is the eighth wonder of the world. He who understands it, earns it... he who doesn't... pays it."
                        </p>
                        <p className="text-[13px] text-[#7A7F87] mt-3 tracking-wide">— Albert Einstein (Attributed)</p>
                    </div>

                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Debt Reduction Approaches</h2>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56] mb-6">
                            <li><strong className="font-semibold text-[#2B2F36]">Avalanche Method:</strong> Ruthlessly mathematical. Rank your debts strictly by interest rate, highest to lowest. Pour every available dollar into the highest rate first. This saves the maximum amount of money over time.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Snowball Method:</strong> Psychological. Rank your debts from smallest total balance to largest. Pay off the tiny ones first. The psychological victory of eliminating an entire debt builds momentum and discipline to tackle the huge ones.</li>
                        </ul>
                        <p>
                            Both work. Pick the one that aligns with your personality, write down a plan, and execute it relentlessly.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Financial Horizon Thinking</h2>
                        <p className="mb-6">
                            Most people plan their finances on a weekly or strictly monthly basis (“Can I afford the payment this month?”). A highly structured individual plans in decades.
                        </p>
                        <p>
                            Designing a 5–10 Year Direction means asking fundamental questions: Will this purchase limit my mobility in five years? Will this debt force me to work a job I despise? By extending your time horizon, immediate, impulsive purchases suddenly look overwhelmingly expensive in the grand scheme of your life.
                        </p>
                    </section>

                </article>

                <div className="mt-24 pt-10 border-t border-[#E5E7EB]/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <Link
                        href="/finance/budgeting"
                        className="text-[14px] font-medium text-[#7A7F87] hover:text-[#2B2F36] transition-colors order-2 md:order-1"
                    >
                        ← Previous: Budgeting Systems
                    </Link>
                    <Link
                        href="/finance/understanding-debt"
                        className="px-8 py-3.5 bg-[#1E4D3A] text-white text-[13px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px] order-1 md:order-2 w-full md:w-auto text-center"
                    >
                        Continue to Understanding Debt
                    </Link>
                </div>

            </main>
        </div>
    );
}
