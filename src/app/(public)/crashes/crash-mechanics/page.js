"use client";

import Link from "next/link";

export default function CrashMechanicsLesson() {
    return (
        <div className="min-h-screen bg-[#F9F9F8] text-[#2B2F36] font-sans selection:bg-[#1E4D3A] selection:text-white pb-32">

            <main className="w-full max-w-[750px] mx-auto px-6 pt-24 md:pt-32">

                {/* Header */}
                <div className="mb-16">
                    <nav className="text-[13px] text-[#7A7F87] font-medium tracking-wide flex items-center gap-2 mb-6">
                        <Link href="/crashes/crash-mechanics" className="hover:text-[#1E4D3A] transition-colors">Crashes</Link>
                        <span>→</span>
                        <span className="text-[#2B2F36]">Crash Mechanics</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2B2F36] leading-[1.1]">
                        Understanding Market Crashes
                    </h1>
                    <p className="mt-4 text-[17px] text-[#7A7F87] leading-relaxed">
                        Why markets break, how panic spreads, and why recovery eventually occurs.
                    </p>
                </div>

                <article className="space-y-16 text-[17px] leading-[1.7] text-[#4A4F56]">

                    {/* Section 1 — What Is a Market Crash? */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">What Is a Market Crash?</h2>
                        <p className="mb-6">
                            A market crash is a sudden, sharp decline in the value of a broad stock market. Prices drop fast — typically 20% or more over days or weeks. But not every drop is a crash. Understanding the differences matters.
                        </p>
                        <div className="overflow-x-auto border border-[#E5E7EB] rounded-[8px] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.02)] mb-6">
                            <table className="w-full text-left text-[14px]">
                                <thead className="bg-[#F9F9F8] border-b border-[#E5E7EB] text-[#7A7F87] uppercase tracking-wide text-[11px] font-bold">
                                    <tr>
                                        <th className="px-6 py-4">Term</th>
                                        <th className="px-6 py-4">Decline</th>
                                        <th className="px-6 py-4">Typical Duration</th>
                                    </tr>
                                </thead>
                                <tbody className="text-[#2B2F36]">
                                    <tr className="border-b border-[#E5E7EB]/50">
                                        <td className="px-6 py-4 font-semibold">Correction</td>
                                        <td className="px-6 py-4 text-[#7A7F87]">10–20%</td>
                                        <td className="px-6 py-4 text-[#7A7F87]">Weeks to months</td>
                                    </tr>
                                    <tr className="border-b border-[#E5E7EB]/50">
                                        <td className="px-6 py-4 font-semibold">Bear Market</td>
                                        <td className="px-6 py-4 text-[#7A7F87]">20%+ sustained</td>
                                        <td className="px-6 py-4 text-[#7A7F87]">Months to years</td>
                                    </tr>
                                    <tr>
                                        <td className="px-6 py-4 font-semibold">Crash</td>
                                        <td className="px-6 py-4 text-[#7A7F87]">20%+ rapid</td>
                                        <td className="px-6 py-4 text-[#7A7F87]">Days to weeks</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <p className="mb-6">
                            Corrections happen regularly — roughly once every 1–2 years. Bear markets happen less often — roughly once every 5–7 years. True crashes are rare, but they are a normal feature of financial systems. They are not anomalies. They are part of how markets work.
                        </p>
                        <p>
                            A crash is also different from a single stock failing. When one company's stock drops 80%, that is a company-specific event. When the entire market drops 30–50%, that is a systemic event — driven by broader economic forces and collective panic.
                        </p>
                    </section>

                    {/* Section 2 — Why Markets Crash */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Why Markets Crash</h2>
                        <p className="mb-6">
                            Crashes do not happen for one reason. They happen when multiple fragilities line up at the same time. Here are the most common causes:
                        </p>

                        <div className="space-y-6">
                            <div className="bg-white p-6 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                                <h4 className="text-[15px] font-bold text-[#2B2F36] mb-2">Excessive Leverage</h4>
                                <p className="text-[14px] text-[#4A4F56]">
                                    Leverage means borrowing money to invest. When markets are rising, leverage amplifies gains. When markets fall, it amplifies losses. Investors who borrowed heavily are forced to sell assets at any price to repay loans — this creates a cascade of selling.
                                </p>
                            </div>
                            <div className="bg-white p-6 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                                <h4 className="text-[15px] font-bold text-[#2B2F36] mb-2">Asset Bubbles</h4>
                                <p className="text-[14px] text-[#4A4F56]">
                                    A bubble forms when asset prices rise far beyond their actual value — driven by speculation, hype, and the belief that prices will keep going up forever. When reality sets in, the gap between price and value closes rapidly and painfully.
                                </p>
                            </div>
                            <div className="bg-white p-6 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                                <h4 className="text-[15px] font-bold text-[#2B2F36] mb-2">Liquidity Breakdown</h4>
                                <p className="text-[14px] text-[#4A4F56]">
                                    Liquidity means the ability to buy or sell easily. During normal markets, there are always buyers and sellers. During a crash, buyers disappear. Everyone wants to sell at the same time, and there is nobody on the other side. Prices fall until buyers return.
                                </p>
                            </div>
                            <div className="bg-white p-6 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                                <h4 className="text-[15px] font-bold text-[#2B2F36] mb-2">External Economic Shocks</h4>
                                <p className="text-[14px] text-[#4A4F56]">
                                    A pandemic, war, oil crisis, or sudden policy change can shock the economy in ways nobody anticipated. These events are impossible to predict and often serve as the trigger that exposes existing weaknesses.
                                </p>
                            </div>
                            <div className="bg-white p-6 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                                <h4 className="text-[15px] font-bold text-[#2B2F36] mb-2">Psychological Panic</h4>
                                <p className="text-[14px] text-[#4A4F56]">
                                    Fear is contagious. When investors see others selling, they sell too — not because of analysis, but because of emotion. This creates a self-reinforcing spiral: selling causes prices to drop, which causes more fear, which causes more selling.
                                </p>
                            </div>
                        </div>

                        {/* Visual: Crash Cycle */}
                        <div className="bg-white p-8 mt-8 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                            <h4 className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-6 text-center">Crash Cycle Pattern</h4>
                            <div className="flex flex-col items-center gap-3 text-center text-[14px]">
                                <div className="px-6 py-3 bg-[#F2F3F4] border border-[#E5E7EB] rounded-[6px] w-full max-w-[280px] font-medium text-[#2B2F36]">Bubble Builds</div>
                                <span className="text-[#7A7F87]">↓</span>
                                <div className="px-6 py-3 bg-[#F2F3F4] border border-[#E5E7EB] rounded-[6px] w-full max-w-[280px] font-medium text-[#2B2F36]">Trigger Event</div>
                                <span className="text-[#7A7F87]">↓</span>
                                <div className="px-6 py-3 bg-[#FEF2F2] border border-[#FECACA] rounded-[6px] w-full max-w-[280px] font-medium text-[#DC2626]">Panic Selling</div>
                                <span className="text-[#7A7F87]">↓</span>
                                <div className="px-6 py-3 bg-[#FEF2F2] border border-[#F87171] rounded-[6px] w-full max-w-[280px] font-medium text-[#DC2626]">Capitulation</div>
                                <span className="text-[#7A7F87]">↓</span>
                                <div className="px-6 py-3 bg-[#F0FDF4] border border-[#BBF7D0] rounded-[6px] w-full max-w-[280px] font-medium text-[#1E4D3A]">Recovery Begins</div>
                            </div>
                        </div>
                    </section>

                    {/* Section 3 — Anatomy of a Crash */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Anatomy of a Crash — Step by Step</h2>
                        <p className="mb-6">
                            Every crash follows a roughly similar pattern. Understanding this pattern helps you recognize where you are in the cycle when it is happening.
                        </p>

                        <div className="bg-white p-8 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                            <div className="space-y-0">
                                <div className="flex gap-4 items-start">
                                    <div className="flex flex-col items-center">
                                        <div className="w-8 h-8 rounded-full bg-[#52B788] text-white text-[12px] font-bold flex items-center justify-center shrink-0">1</div>
                                        <div className="w-[2px] h-12 bg-[#E5E7EB]"></div>
                                    </div>
                                    <div className="pb-4">
                                        <p className="text-[14px] font-bold text-[#2B2F36]">Optimism & Risk Expansion</p>
                                        <p className="text-[13px] text-[#7A7F87]">Markets have been rising. People feel confident. Risk-taking increases. Borrowing increases.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 items-start">
                                    <div className="flex flex-col items-center">
                                        <div className="w-8 h-8 rounded-full bg-[#40916C] text-white text-[12px] font-bold flex items-center justify-center shrink-0">2</div>
                                        <div className="w-[2px] h-12 bg-[#E5E7EB]"></div>
                                    </div>
                                    <div className="pb-4">
                                        <p className="text-[14px] font-bold text-[#2B2F36]">Overvaluation</p>
                                        <p className="text-[13px] text-[#7A7F87]">Prices move well above what the actual businesses are worth. People justify high prices with "this time is different."</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 items-start">
                                    <div className="flex flex-col items-center">
                                        <div className="w-8 h-8 rounded-full bg-[#F59E0B] text-white text-[12px] font-bold flex items-center justify-center shrink-0">3</div>
                                        <div className="w-[2px] h-12 bg-[#E5E7EB]"></div>
                                    </div>
                                    <div className="pb-4">
                                        <p className="text-[14px] font-bold text-[#2B2F36]">Trigger Event</p>
                                        <p className="text-[13px] text-[#7A7F87]">Something breaks — a bank fails, earnings disappoint, a policy changes. This is the match, not the fuel. The fuel was the fragility that built up in steps 1 and 2.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 items-start">
                                    <div className="flex flex-col items-center">
                                        <div className="w-8 h-8 rounded-full bg-[#EF4444] text-white text-[12px] font-bold flex items-center justify-center shrink-0">4</div>
                                        <div className="w-[2px] h-12 bg-[#E5E7EB]"></div>
                                    </div>
                                    <div className="pb-4">
                                        <p className="text-[14px] font-bold text-[#2B2F36]">Rapid Decline</p>
                                        <p className="text-[13px] text-[#7A7F87]">Prices fall fast. News becomes extremely negative. Fear dominates. People sell based on emotion, not analysis.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 items-start">
                                    <div className="flex flex-col items-center">
                                        <div className="w-8 h-8 rounded-full bg-[#DC2626] text-white text-[12px] font-bold flex items-center justify-center shrink-0">5</div>
                                        <div className="w-[2px] h-12 bg-[#E5E7EB]"></div>
                                    </div>
                                    <div className="pb-4">
                                        <p className="text-[14px] font-bold text-[#2B2F36]">Forced Selling</p>
                                        <p className="text-[13px] text-[#7A7F87]">Leveraged investors are forced to sell because their loans are called. This pushes prices even lower, far below fair value.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 items-start">
                                    <div className="flex flex-col items-center">
                                        <div className="w-8 h-8 rounded-full bg-[#7A7F87] text-white text-[12px] font-bold flex items-center justify-center shrink-0">6</div>
                                        <div className="w-[2px] h-12 bg-[#E5E7EB]"></div>
                                    </div>
                                    <div className="pb-4">
                                        <p className="text-[14px] font-bold text-[#2B2F36]">Bottom Formation</p>
                                        <p className="text-[13px] text-[#7A7F87]">Selling exhausts itself. Prices stop falling — not because of good news, but because everyone who wanted to sell has already sold.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 items-start">
                                    <div className="flex flex-col items-center">
                                        <div className="w-8 h-8 rounded-full bg-[#1E4D3A] text-white text-[12px] font-bold flex items-center justify-center shrink-0">7</div>
                                        <div className="w-[2px] h-0 bg-transparent"></div>
                                    </div>
                                    <div>
                                        <p className="text-[14px] font-bold text-[#2B2F36]">Recovery</p>
                                        <p className="text-[13px] text-[#7A7F87]">Markets begin recovering — often before the economy does. Prices rise as investors recognize value. Confidence returns slowly.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-6 border-l-2 border-[#1E4D3A] rounded-r-[6px] shadow-[0_2px_10px_rgba(0,0,0,0.02)] mt-8">
                            <p className="text-[14px]">
                                <strong className="text-[#2B2F36]">Key Insight:</strong> The trigger event is rarely the real cause of a crash. Structural weakness — leverage, overvaluation, speculation — builds up over months or years before the trigger exposes it.
                            </p>
                        </div>
                    </section>

                    {/* Section 4 — 2008 Case Study */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Case Study: 2008 Financial Crisis</h2>
                        <p className="mb-6">
                            The 2008 crisis remains the most important crash to understand for any investor. It shows how fragility builds, how panic spreads, and how structural problems can bring down the entire financial system.
                        </p>

                        <div className="space-y-6">
                            <div className="bg-white p-6 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                                <h4 className="text-[14px] font-bold text-[#2B2F36] mb-2">The Housing Bubble</h4>
                                <p className="text-[14px] text-[#4A4F56]">
                                    Banks gave home loans to people who could not afford them — called subprime mortgages. Housing prices kept rising, so nobody worried. Banks packaged these risky loans into complex financial products and sold them to investors worldwide, spreading the risk through the entire system.
                                </p>
                            </div>
                            <div className="bg-white p-6 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                                <h4 className="text-[14px] font-bold text-[#2B2F36] mb-2">Excessive Leverage</h4>
                                <p className="text-[14px] text-[#4A4F56]">
                                    Major banks were leveraged 30:1 — meaning for every ₹1 of their own money, they had borrowed ₹30. This magnified profits on the way up, but when housing prices dropped even slightly, the losses were catastrophic. A 3–4% decline wiped out their entire capital.
                                </p>
                            </div>
                            <div className="bg-white p-6 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                                <h4 className="text-[14px] font-bold text-[#2B2F36] mb-2">The Credit Freeze</h4>
                                <p className="text-[14px] text-[#4A4F56]">
                                    Banks stopped lending to each other because nobody knew who was holding the toxic assets. Credit froze. Businesses could not get loans. The economy seized up. The S&P 500 fell roughly 57% from its peak by March 2009.
                                </p>
                            </div>
                            <div className="bg-white p-6 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                                <h4 className="text-[14px] font-bold text-[#2B2F36] mb-2">Recovery & Lessons</h4>
                                <p className="text-[14px] text-[#4A4F56]">
                                    Markets bottomed in March 2009 and began one of the longest bull runs in history. The S&P 500 recovered its pre-crisis highs by 2013. Investors who panic sold in 2008–2009 locked in massive losses. Investors who held diversified portfolios and stayed invested recovered fully and then some.
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                            <div className="p-5 bg-[#FEF2F2] rounded-[6px] border border-[#FECACA]">
                                <h5 className="text-[13px] font-bold text-[#DC2626] uppercase tracking-wide mb-2">Who Suffered Most</h5>
                                <p className="text-[13px] text-[#4A4F56]">Overleveraged investors, concentrated positions, panic sellers, those who needed to sell at the bottom.</p>
                            </div>
                            <div className="p-5 bg-[#F0FDF4] rounded-[6px] border border-[#BBF7D0]">
                                <h5 className="text-[13px] font-bold text-[#1E4D3A] uppercase tracking-wide mb-2">Who Benefited Long-Term</h5>
                                <p className="text-[13px] text-[#4A4F56]">Diversified investors, those with cash reserves, disciplined buyers who continued investing through the downturn.</p>
                            </div>
                        </div>
                    </section>

                    {/* Section 5 — 2020 Case Study */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Case Study: 2020 Pandemic Crash</h2>
                        <p className="mb-6">
                            In February–March 2020, global markets dropped roughly 34% in just 33 trading days — the fastest decline of that magnitude in modern history. The trigger was the COVID-19 pandemic, which shut down economies worldwide overnight.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56] mb-6">
                            <li><strong className="font-semibold text-[#2B2F36]">The shock was real:</strong> Businesses closed, travel stopped, unemployment spiked. The economic damage was immediate and severe.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">The recovery was fast:</strong> Markets bottomed on March 23, 2020, and recovered to pre-crash levels within 5 months. By the end of 2020, the S&P 500 was at all-time highs.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">The lesson was clear:</strong> Markets price in future expectations, not today's headlines. While the news was at its most terrifying, markets had already begun pricing in recovery.</li>
                        </ul>
                        <div className="bg-white p-6 border-l-2 border-[#1E4D3A] rounded-r-[6px] shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                            <p className="text-[14px]">
                                <strong className="text-[#2B2F36]">Critical Point:</strong> Investors who panic sold during the March 2020 lows locked in their losses permanently. Those who held or continued investing through the panic saw full recovery within months. Panic selling during the worst moment is the most expensive mistake an investor can make.
                            </p>
                        </div>
                    </section>

                    {/* Section 6 — Core Lessons */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Core Lessons from Market Crashes</h2>

                        <div className="space-y-4">
                            <div className="flex items-start gap-4 p-5 bg-white rounded-[8px] border border-[#E5E7EB]/60">
                                <div className="w-7 h-7 rounded-full bg-[#1E4D3A] text-white text-[11px] font-bold flex items-center justify-center shrink-0">1</div>
                                <div>
                                    <p className="text-[14px] font-bold text-[#2B2F36]">Leverage magnifies risk.</p>
                                    <p className="text-[13px] text-[#7A7F87]">Borrowed money amplifies losses during crashes. The most devastating outcomes always involve excessive leverage.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 p-5 bg-white rounded-[8px] border border-[#E5E7EB]/60">
                                <div className="w-7 h-7 rounded-full bg-[#1E4D3A] text-white text-[11px] font-bold flex items-center justify-center shrink-0">2</div>
                                <div>
                                    <p className="text-[14px] font-bold text-[#2B2F36]">Diversification reduces catastrophic loss.</p>
                                    <p className="text-[13px] text-[#7A7F87]">Spreading investments across different assets, sectors, and regions limits the damage from any single failure.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 p-5 bg-white rounded-[8px] border border-[#E5E7EB]/60">
                                <div className="w-7 h-7 rounded-full bg-[#1E4D3A] text-white text-[11px] font-bold flex items-center justify-center shrink-0">3</div>
                                <div>
                                    <p className="text-[14px] font-bold text-[#2B2F36]">Liquidity provides flexibility.</p>
                                    <p className="text-[13px] text-[#7A7F87]">Having cash reserves means you are not forced to sell at the worst possible moment. It also lets you buy assets at heavily discounted prices.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 p-5 bg-white rounded-[8px] border border-[#E5E7EB]/60">
                                <div className="w-7 h-7 rounded-full bg-[#1E4D3A] text-white text-[11px] font-bold flex items-center justify-center shrink-0">4</div>
                                <div>
                                    <p className="text-[14px] font-bold text-[#2B2F36]">A long-term time horizon changes outcomes.</p>
                                    <p className="text-[13px] text-[#7A7F87]">Every major crash in modern history was followed by a recovery. If your time horizon is 10+ years, short-term crashes are painful but temporary.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 p-5 bg-white rounded-[8px] border border-[#E5E7EB]/60">
                                <div className="w-7 h-7 rounded-full bg-[#1E4D3A] text-white text-[11px] font-bold flex items-center justify-center shrink-0">5</div>
                                <div>
                                    <p className="text-[14px] font-bold text-[#2B2F36]">Emotional control determines behavior.</p>
                                    <p className="text-[13px] text-[#7A7F87]">The difference between investors who survive crashes and those who do not is rarely knowledge — it is behavior. The ability to stay calm when everyone else is panicking is the most valuable financial skill.</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50">
                        <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-3">Core Principle</h4>
                        <p className="text-xl text-[#2B2F36] font-medium leading-relaxed">
                            "Crashes expose weak structures."
                        </p>
                        <p className="text-[14px] text-[#7A7F87] mt-3 leading-relaxed">
                            If your portfolio, your cash reserves, and your emotional discipline are solid — a crash is temporary pain. If any of those are fragile — a crash can cause permanent damage.
                        </p>
                    </div>

                    {/* Reflection */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Reflection</h2>

                        <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50">
                            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-4">Questions To Think About</h4>
                            <ol className="list-decimal pl-5 space-y-3 text-[15px] text-[#2B2F36]">
                                <li>What structural weakness usually exists before a crash happens?</li>
                                <li>Why does leverage increase danger disproportionately during a downturn?</li>
                                <li>What separates temporary volatility from permanent loss of capital?</li>
                                <li>How does your time horizon change how a crash affects you?</li>
                                <li>Why do markets often begin recovering before public confidence returns?</li>
                            </ol>
                            <p className="mt-5 text-[13px] text-[#7A7F87] italic">
                                No answers provided. The goal is to build your own understanding by reasoning through these questions.
                            </p>
                        </div>
                    </section>

                </article>

                {/* Bottom Navigation */}
                <div className="mt-24 pt-10 border-t border-[#E5E7EB]/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <Link
                        href="/home"
                        className="text-[14px] font-medium text-[#7A7F87] hover:text-[#2B2F36] transition-colors order-2 md:order-1"
                    >
                        ← Back to Home
                    </Link>
                    <Link
                        href="/crashes/decision-simulator"
                        className="px-8 py-3.5 bg-[#1E4D3A] text-white text-[13px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px] order-1 md:order-2 w-full md:w-auto text-center"
                    >
                        Continue to Decision Simulator
                    </Link>
                </div>

            </main>
        </div>
    );
}
