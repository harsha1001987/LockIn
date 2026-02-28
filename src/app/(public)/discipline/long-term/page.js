"use client";

import Link from "next/link";

export default function LongTermThinking() {
    return (
        <div className="min-h-screen bg-[#F9F9F8] text-[#2B2F36] font-sans selection:bg-[#1E4D3A] selection:text-white pb-32">

            <main className="w-full max-w-[750px] mx-auto px-6 pt-24 md:pt-32">

                <div className="mb-16">
                    <nav className="text-[13px] text-[#7A7F87] font-medium tracking-wide flex items-center gap-2 mb-6">
                        <Link href="/discipline/overview" className="hover:text-[#1E4D3A] transition-colors">Discipline</Link>
                        <span>→</span>
                        <span className="text-[#2B2F36]">Long-Term Thinking</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2B2F36] leading-[1.1]">
                        Long-Term Thinking
                    </h1>
                </div>

                <article className="space-y-16 text-[17px] leading-[1.7] text-[#4A4F56]">

                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Short-Term vs Long-Term Bias</h2>
                        <p className="mb-6">
                            Human biology is optimized for the present. Our ancestors needed immediate calories and immediate shelter; they did not need to plan for a retirement portfolio thirty years in the future. As a result, our brains heavily discount the value of future rewards.
                        </p>
                        <p>
                            This biological flaw is the single greatest destroyer of modern wealth. It causes us to spend money we do not have on items we do not need, simply to trigger an immediate, short-lived dopamine response.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Compounding Behavior</h2>
                        <p className="mb-6">
                            Capital compounds mathematically. Behavior compounds psychologically.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li>Every time you choose to invest $100 instead of spending it impulsively, you are not just gaining the future value of that $100. </li>
                            <li>You are reinforcing the neural pathway of discipline. You are making the <strong className="font-semibold text-[#2B2F36]">next</strong> disciplined decision easier.</li>
                        </ul>
                    </section>

                    <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50 my-10">
                        <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-3">Core Principle</h4>
                        <p className="text-[#2B2F36] font-medium leading-relaxed md:text-lg">
                            "The long-term rewards consistency, not intensity."
                        </p>
                        <p className="text-[#4A4F56] text-[15px] mt-4">
                            You do not need to read financial reports for ten hours a day. You simply need to save consistently, avoid catastrophic mistakes, and let time do the heavy lifting.
                        </p>
                    </div>

                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Delayed Gratification & Time as an Advantage</h2>
                        <p className="mb-6">
                            The stock market is incredibly difficult to predict over a timeframe of twelve months. It is highly predictable over a timeframe of twenty years. Time is the ultimate risk-mitigation tool.
                        </p>
                        <p>
                            Delayed gratification is simply recognizing that the present version of you and the future version of you are equally important. Discipline is the act of treating your future self with respect.
                        </p>
                    </section>

                    <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50 my-10">
                        <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-3">Tip From The Greats</h4>
                        <p className="text-lg text-[#2B2F36] italic leading-relaxed">
                            "Someone's sitting in the shade today because someone planted a tree a long time ago."
                        </p>
                        <p className="text-[13px] text-[#7A7F87] mt-3 tracking-wide">— Warren Buffett</p>
                    </div>

                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Designing Life with a 5–10 Year View</h2>
                        <p className="mb-6">
                            Stop measuring progress on a daily or weekly basis. True structural changes—whether building a multimillion-dollar portfolio, scaling a business, or erasing massive debt—take years of boring, unglamorous execution.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li>Design your systems (savings rates, automated investments, budgeting limits) today.</li>
                            <li>Commit to checking the outcomes of those systems no more than once a month.</li>
                            <li>In five years, you will hardly recognize your financial position.</li>
                        </ul>
                    </section>

                </article>

                <div className="mt-24 pt-10 border-t border-[#E5E7EB]/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <Link
                        href="/discipline/decision-making"
                        className="text-[14px] font-medium text-[#7A7F87] hover:text-[#2B2F36] transition-colors order-2 md:order-1"
                    >
                        ← Previous: Structured Decision-Making
                    </Link>
                    <Link
                        href="/discipline/time-horizon"
                        className="px-8 py-3.5 bg-[#1E4D3A] text-white text-[13px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px] order-1 md:order-2 w-full md:w-auto text-center"
                    >
                        Continue to Time Horizon
                    </Link>
                </div>

            </main>
        </div>
    );
}
