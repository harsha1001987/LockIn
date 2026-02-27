"use client";

import Link from "next/link";

export default function ValuationAndPsychology() {
    return (
        <div className="min-h-screen bg-[#F9F9F8] text-[#2B2F36] font-sans selection:bg-[#1E4D3A] selection:text-white pb-32">

            <main className="w-full max-w-[750px] mx-auto px-6 pt-24 md:pt-32">

                <div className="mb-16">
                    <nav className="text-[13px] text-[#7A7F87] font-medium tracking-wide flex items-center gap-2 mb-6">
                        <Link href="/stocks/overview" className="hover:text-[#1E4D3A] transition-colors">Stocks</Link>
                        <span>→</span>
                        <span className="text-[#2B2F36]">Valuation & Psychology</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2B2F36] leading-[1.1]">
                        Valuation & Psychology
                    </h1>
                </div>

                <article className="space-y-16 text-[17px] leading-[1.7] text-[#4A4F56]">

                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Price is What You Pay, Value is What You Get</h2>
                        <p className="mb-6">
                            A great company can be a terrible investment if you pay too much for it. Valuation is the discipline of calculating fundamentally what a business is worth today, based on all the cash it will generate in the future. Price is simply whatever the crowd is currently bidding for the stock.
                        </p>
                        <p>
                            Your job is not to track price action on a chart. Your job is to calculate value, wait until the price drops significantly below that value, and then execute.
                        </p>
                    </section>

                    <div className="bg-white p-6 border-l-2 border-[#1E4D3A] rounded-r-[6px] shadow-[0_2px_10px_rgba(0,0,0,0.02)] my-6">
                        <p className="text-[14px]">
                            <strong className="text-[#2B2F36]">Definition — Margin of Safety:</strong> The difference between your calculated intrinsic value of a business and its current market price. If a company is worth $100 a share, and you buy it for $70, you have a 30% margin of safety to protect against errors in your judgment or unforeseen bad events.
                        </p>
                    </div>

                    <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50 my-10">
                        <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-3">Tip From The Greats</h4>
                        <p className="text-lg text-[#2B2F36] italic leading-relaxed">
                            "The investor's chief problem—and even his worst enemy—is likely to be himself."
                        </p>
                        <p className="text-[13px] text-[#7A7F87] mt-3 tracking-wide">— Benjamin Graham</p>
                    </div>

                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Investor Behavior</h2>
                        <p className="mb-6">
                            Human beings are biologically wired to be terrible investors. We seek safety in herds, we panic when we see losses, and we become irrationally euphoric when others are making quick money.
                        </p>
                        <p className="mb-6">
                            The market is effectively a machine transferring wealth from the impatient to the patient. To succeed, you must adopt a temperament that allows you to remain calm when prices are collapsing and skeptical when prices are surging.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Common Psychological Traps</h2>

                        <ul className="list-disc pl-5 space-y-6 text-[#4A4F56]">
                            <li>
                                <strong className="font-semibold text-[#2B2F36]">Loss Aversion:</strong> The pain of losing $1,000 feels twice as intense as the joy of gaining $1,000. This causes investors to sell out at the bottom of a panic perfectly when they should be buying.
                            </li>
                            <li>
                                <strong className="font-semibold text-[#2B2F36]">Confirmation Bias:</strong> Only reading news or research that agrees with your existing thesis on a company. A structured investor actively seeks out arguments that prove them wrong in order to stress-test their logic.
                            </li>
                            <li>
                                <strong className="font-semibold text-[#2B2F36]">Action Bias (Over-trading):</strong> The feeling that doing something is better than doing nothing. However, in investing, the highest returns often come from sitting quietly on a great asset for decades. Action incurs fees, taxes, and mistakes.
                            </li>
                        </ul>
                    </section>

                    <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50">
                        <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-3">LockIn Principle</h4>
                        <p className="text-[#2B2F36] font-medium leading-relaxed">
                            A great valuation model is useless if you sell in a panic during a 20% market correction. You must manage yourself before you manage your portfolio.
                        </p>
                    </div>

                </article>

                <div className="mt-24 pt-10 border-t border-[#E5E7EB]/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <Link
                        href="/stocks/valuation"
                        className="text-[14px] font-medium text-[#7A7F87] hover:text-[#2B2F36] transition-colors order-2 md:order-1"
                    >
                        ← Previous: Company Analysis
                    </Link>
                    <Link
                        href="/stocks/valuation-in-depth"
                        className="px-8 py-3.5 bg-[#1E4D3A] text-white text-[13px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px] order-1 md:order-2 w-full md:w-auto text-center"
                    >
                        Next Lesson
                    </Link>
                </div>

            </main>
        </div>
    );
}
