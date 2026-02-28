"use client";

import Link from "next/link";

export default function DecisionMaking() {
    return (
        <div className="min-h-screen bg-[#F9F9F8] text-[#2B2F36] font-sans selection:bg-[#1E4D3A] selection:text-white pb-32">

            <main className="w-full max-w-[750px] mx-auto px-6 pt-24 md:pt-32">

                <div className="mb-16">
                    <nav className="text-[13px] text-[#7A7F87] font-medium tracking-wide flex items-center gap-2 mb-6">
                        <Link href="/discipline/overview" className="hover:text-[#1E4D3A] transition-colors">Discipline</Link>
                        <span>→</span>
                        <span className="text-[#2B2F36]">Structured Decision-Making</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2B2F36] leading-[1.1]">
                        Structured Decision-Making
                    </h1>
                </div>

                <article className="space-y-16 text-[17px] leading-[1.7] text-[#4A4F56]">

                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Why Impulse Feels Fast</h2>
                        <p className="mb-6">
                            Human beings are prone to confusing speed with efficiency. In financial markets, moving quickly based on "gut feeling" or impulse is almost always destructive. An impulse decision skips the analytical process and immediately executes an emotional command.
                        </p>
                        <p>
                            True financial discipline involves deliberately slowing down. By inserting mandatory friction before pulling the trigger—whether buying a stock or taking on debt—you give rational thought time to catch up with biological panic or euphoria.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Decision Framework Basics</h2>
                        <p className="mb-6">
                            A framework is a repeatable sequence of questions you must answer before deploying capital. Think of it as an airline pilot's pre-flight checklist. The pilot does not rely on memory or mood; they rely on the printed steps.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li>
                                <strong className="font-semibold text-[#2B2F36]">Define objective:</strong> What exact outcome am I expecting from this action? (e.g., Target 10% annualized return over 5 years).
                            </li>
                            <li>
                                <strong className="font-semibold text-[#2B2F36]">Define risk:</strong> Under what conditions does this action completely fail, and how much can I lose? (e.g., If the thesis breaks, I sell if the price drops by 15%).
                            </li>
                            <li>
                                <strong className="font-semibold text-[#2B2F36]">Define time horizon:</strong> When will I need this money back? (e.g., The capital is locked for 60 months; I cannot panic sell in month 6).
                            </li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Pre-Commitment Rules</h2>
                        <p className="mb-6">
                            Pre-commitment is the strategy of restricting your future options when you know your future self will be emotional or weak. Ulysses tying himself to the mast to survive the Sirens is the classic example.
                        </p>
                        <p>
                            In finance, this looks like setting automatic savings deductions from your paycheck, using limit orders instead of market orders, or adopting a rigid, written policy that you never check your portfolio balance more than once a month.
                        </p>
                    </section>

                    <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50 my-10">
                        <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-3">LockIn Principle</h4>
                        <p className="text-lg text-[#2B2F36] font-medium leading-relaxed">
                            "A system reduces emotional volatility."
                        </p>
                        <p className="text-[#4A4F56] text-[15px] mt-4">
                            You cannot train yourself to stop feeling fear. You can only train yourself to obey the system rather than the fear.
                        </p>
                    </div>

                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Reviewing Outcomes</h2>
                        <p className="mb-6">
                            A crucial component of any decision-making structure is the post-mortem. After a year, review the thesis you wrote down before buying the asset.
                        </p>
                        <p>
                            Separate the process from the outcome. You can make a brilliant, highly rational decision that loses money due to unforeseeable luck. You can also make a reckless, emotional bet that makes money. Do not let a lucky outcome reinforce a bad process. Grade yourself strictly on whether you followed the framework.
                        </p>
                    </section>
                </article>

                <div className="mt-24 pt-10 border-t border-[#E5E7EB]/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <Link
                        href="/discipline/emotional-control"
                        className="text-[14px] font-medium text-[#7A7F87] hover:text-[#2B2F36] transition-colors order-2 md:order-1"
                    >
                        ← Previous: Emotional Control
                    </Link>
                    <Link
                        href="/discipline/decision-frameworks"
                        className="px-8 py-3.5 bg-[#1E4D3A] text-white text-[13px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px] order-1 md:order-2 w-full md:w-auto text-center"
                    >
                        Continue to Decision Frameworks
                    </Link>
                </div>

            </main>
        </div>
    );
}
