"use client";

import Link from "next/link";

export default function TenYearFrameworkLesson() {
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
                        <span className="text-[#2B2F36]">10-Year Framework</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2B2F36] leading-[1.1]">
                        Designing a 10-Year Mental Framework
                    </h1>
                </div>

                <article className="space-y-16 text-[17px] leading-[1.7] text-[#4A4F56]">

                    {/* Section 1 — Thinking in Decades */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Thinking in Decades, Not Weeks</h2>
                        <p className="mb-6">
                            Most people evaluate their financial progress week by week or month by month. They check if their portfolio went up or down. They celebrate small wins and panic over small losses. This is shortsighted and harmful.
                        </p>
                        <p className="mb-6">
                            A 10-year framework means making decisions based on where you want to be in a decade. Not next quarter. Not next year. A decade. When you extend your thinking to that timeframe, most of the daily noise becomes irrelevant.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">A 10% market drop this month?</strong> Over 10 years, this is a footnote. It happens multiple times per decade, and recovery always follows.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">A stock you picked is down 20%?</strong> If your original thesis is still valid, 10 years gives it room to recover and grow far beyond the dip.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Your friends made more money this year?</strong> In 10 years, what matters is your system, not anyone else's results in one year.</li>
                        </ul>
                    </section>

                    {/* Section 2 — Delayed Gratification */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Delayed Gratification</h2>
                        <p className="mb-6">
                            Delayed gratification is choosing a bigger reward later over a smaller reward now. It sounds simple, but it goes against how the human brain is wired. Your brain evolved to prefer immediate things — food now, safety now, pleasure now.
                        </p>
                        <p className="mb-6">
                            In finance, delayed gratification looks like:
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li>Investing ₹10,000/month instead of spending it on things you will not remember in a year.</li>
                            <li>Keeping money in a growing investment instead of withdrawing it for a short-term purchase.</li>
                            <li>Choosing a lower-paying but more stable career path that leads to larger financial gains over time.</li>
                        </ul>
                        <p className="mt-6">
                            The ability to delay gratification is one of the strongest predictors of long-term financial success. It is not about suffering or constantly saying no. It is about prioritizing your future self.
                        </p>
                    </section>

                    {/* Section 3 — Avoiding Comparison */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Avoiding Short-Term Comparison</h2>
                        <p className="mb-6">
                            One of the most psychologically damaging things in finance is comparing your results to other people's results — especially over short time periods.
                        </p>
                        <p className="mb-6">
                            Your friend made 50% on a stock this year? Maybe. But you do not know their starting point, their risk, their losses they are not talking about, or whether they can sustain that over a decade. Short-term results are almost entirely driven by luck and timing.
                        </p>
                        <div className="bg-white p-6 border-l-2 border-[#1E4D3A] rounded-r-[6px] shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                            <p className="text-[14px]">
                                <strong className="text-[#2B2F36]">Reality Check:</strong> The people who post winning trades on social media do not post the losing ones. You are comparing your full reality to someone else's highlight reel. This comparison distorts your judgment.
                            </p>
                        </div>
                    </section>

                    {/* Section 4 — Annual Review */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Reviewing Strategy Annually (Not Daily)</h2>
                        <p className="mb-6">
                            Once you have set a strategy, review it once a year — not once a day. Daily reviews serve no purpose except to create anxiety and temptation to change things.
                        </p>
                        <p className="mb-6">
                            An annual review should answer:
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">Are my goals still the same?</strong> Life changes — marriage, job change, new expenses. Your goals may need updating.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Is my allocation still aligned?</strong> If one investment grew significantly, your portfolio balance may have shifted. Rebalance if needed.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Did I follow my system?</strong> Grade yourself on process, not outcomes. A good year with bad process is a warning sign.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">What did I learn this year?</strong> Write it down. Over 10 years, these notes become incredibly valuable.</li>
                        </ul>
                    </section>

                    {/* Section 5 — Stability vs Excitement */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Stability vs Excitement</h2>
                        <p className="mb-6">
                            Financial success is boring. It is the same system repeated every month for years. It does not make for interesting social media posts. But it works.
                        </p>
                        <p>
                            The desire for excitement — "I want to find the next big thing," "I want my money to grow faster," "I want to feel the thrill of a big trade" — is one of the most expensive emotions in finance. It pushes people toward unnecessary risk and away from steady, proven systems.
                        </p>

                        {/* Visual: 10-Year Projection */}
                        <div className="bg-white p-8 mt-8 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                            <h4 className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-6 text-center">10-Year Horizon — Steady vs Erratic</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="p-5 bg-[#F0FDF4] rounded-[6px] border border-[#BBF7D0]">
                                    <h5 className="text-[13px] font-bold text-[#1E4D3A] uppercase tracking-wide mb-3">Steady Investor</h5>
                                    <ul className="space-y-2 text-[13px] text-[#4A4F56]">
                                        <li>→ Same amount every month</li>
                                        <li>→ Ignores daily market noise</li>
                                        <li>→ Reviews once a year</li>
                                        <li>→ Never panic sells</li>
                                    </ul>
                                    <p className="mt-3 text-[13px] font-bold text-[#1E4D3A]">Result: Reliable, compounding growth</p>
                                </div>
                                <div className="p-5 bg-[#FEF2F2] rounded-[6px] border border-[#FECACA]">
                                    <h5 className="text-[13px] font-bold text-[#DC2626] uppercase tracking-wide mb-3">Excitement Seeker</h5>
                                    <ul className="space-y-2 text-[13px] text-[#4A4F56]">
                                        <li>→ Chases hot stocks and trends</li>
                                        <li>→ Checks portfolio daily</li>
                                        <li>→ Switches strategy often</li>
                                        <li>→ Sells during every dip</li>
                                    </ul>
                                    <p className="mt-3 text-[13px] font-bold text-[#DC2626]">Result: Higher cost, lower returns</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50">
                        <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-3">Core Principle</h4>
                        <p className="text-xl text-[#2B2F36] font-medium leading-relaxed">
                            "Intensity creates noise. Consistency creates results."
                        </p>
                        <p className="text-[14px] text-[#7A7F87] mt-3 leading-relaxed">
                            The person who quietly invests every month for 20 years will almost always outperform the person who tries to outsmart the market every week.
                        </p>
                    </div>

                    {/* Challenge */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Long-Term Challenge</h2>

                        <div className="bg-white p-6 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] mb-8">
                            <h4 className="text-[13px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-4">Situation</h4>
                            <p className="text-[15px] text-[#4A4F56]">
                                You experience a 30% portfolio drop in year 2 of a 10-year investment plan. News headlines are negative. Friends are pulling their money out. Everything feels wrong.
                            </p>
                        </div>

                        <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50">
                            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-4">Questions To Think About</h4>
                            <ol className="list-decimal pl-5 space-y-3 text-[15px] text-[#2B2F36]">
                                <li>Does a 30% drop in year 2 invalidate a 10-year thesis?</li>
                                <li>What structured review steps should you take before deciding?</li>
                                <li>Under what specific conditions should a long-term strategy actually change?</li>
                                <li>Is volatility the same as failure?</li>
                            </ol>
                            <p className="mt-5 text-[13px] text-[#7A7F87] italic">
                                The hardest part of long-term investing is not the math. It is the psychology of sitting through the difficult years.
                            </p>
                        </div>
                    </section>

                </article>

                {/* Bottom Navigation */}
                <div className="mt-24 pt-10 border-t border-[#E5E7EB]/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <Link
                        href="/discipline/time-horizon"
                        className="text-[14px] font-medium text-[#7A7F87] hover:text-[#2B2F36] transition-colors order-2 md:order-1"
                    >
                        ← Previous: Time Horizon & Compounding
                    </Link>
                    <Link
                        href="/"
                        className="px-8 py-3.5 bg-[#1E4D3A] text-white text-[13px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px] order-1 md:order-2 w-full md:w-auto text-center"
                    >
                        Return Home
                    </Link>
                </div>

            </main>
        </div>
    );
}
