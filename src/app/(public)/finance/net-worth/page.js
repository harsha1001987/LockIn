"use client";

import Link from "next/link";

export default function NetWorthLesson() {
    return (
        <div className="min-h-screen bg-[#F9F9F8] text-[#2B2F36] font-sans selection:bg-[#1E4D3A] selection:text-white pb-32">

            <main className="w-full max-w-[750px] mx-auto px-6 pt-24 md:pt-32">

                {/* Header */}
                <div className="mb-16">
                    <nav className="text-[13px] text-[#7A7F87] font-medium tracking-wide flex items-center gap-2 mb-6">
                        <Link href="/finance/overview" className="hover:text-[#1E4D3A] transition-colors">Personal Finance</Link>
                        <span>→</span>
                        <Link href="/finance/foundations" className="hover:text-[#1E4D3A] transition-colors">Financial Foundations</Link>
                        <span>→</span>
                        <span className="text-[#2B2F36]">Net Worth</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2B2F36] leading-[1.1]">
                        Net Worth & Financial Position
                    </h1>
                </div>

                <article className="space-y-16 text-[17px] leading-[1.7] text-[#4A4F56]">

                    {/* Section 1 — What Is Net Worth */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">What Is Net Worth?</h2>
                        <p className="mb-6">
                            Net worth is the simplest and most honest snapshot of where you stand financially. It is one number that tells you more than your salary ever will.
                        </p>
                        <div className="bg-white p-6 border-l-2 border-[#1E4D3A] rounded-r-[6px] shadow-[0_2px_10px_rgba(0,0,0,0.02)] my-6">
                            <p className="text-[14px]">
                                <strong className="text-[#2B2F36]">Formula:</strong> Net Worth = Total Assets − Total Liabilities
                            </p>
                        </div>
                        <p className="mb-6">
                            If you own things worth ₹10,00,000 total and you owe ₹4,00,000 in debt, your net worth is ₹6,00,000. That is the money you would actually have left if you sold everything and paid off all your debts today.
                        </p>
                        <p>
                            A positive net worth means you own more than you owe. A negative net worth means your debts are larger than what you own. Neither is permanent — what matters is the direction you are heading.
                        </p>
                    </section>

                    {/* Visual: Net Worth Breakdown */}
                    <div className="bg-white p-8 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                        <h4 className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-6 text-center">Net Worth Breakdown</h4>
                        <div className="flex flex-col md:flex-row gap-8">
                            {/* Assets side */}
                            <div className="flex-1">
                                <h5 className="text-[13px] font-bold text-[#1E4D3A] uppercase tracking-wide mb-4">Assets (What You Own)</h5>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3">
                                        <div className="flex-1 h-5 bg-[#F2F3F4] rounded-full overflow-hidden">
                                            <div className="h-full bg-[#1E4D3A] rounded-full" style={{ width: "40%" }}></div>
                                        </div>
                                        <span className="text-[12px] text-[#7A7F87] w-24">Savings</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="flex-1 h-5 bg-[#F2F3F4] rounded-full overflow-hidden">
                                            <div className="h-full bg-[#2D6A4F] rounded-full" style={{ width: "30%" }}></div>
                                        </div>
                                        <span className="text-[12px] text-[#7A7F87] w-24">Investments</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="flex-1 h-5 bg-[#F2F3F4] rounded-full overflow-hidden">
                                            <div className="h-full bg-[#40916C] rounded-full" style={{ width: "25%" }}></div>
                                        </div>
                                        <span className="text-[12px] text-[#7A7F87] w-24">Property</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="flex-1 h-5 bg-[#F2F3F4] rounded-full overflow-hidden">
                                            <div className="h-full bg-[#52B788] rounded-full" style={{ width: "15%" }}></div>
                                        </div>
                                        <span className="text-[12px] text-[#7A7F87] w-24">Retirement</span>
                                    </div>
                                </div>
                            </div>
                            {/* Liabilities side */}
                            <div className="flex-1">
                                <h5 className="text-[13px] font-bold text-[#DC2626] uppercase tracking-wide mb-4">Liabilities (What You Owe)</h5>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3">
                                        <div className="flex-1 h-5 bg-[#F2F3F4] rounded-full overflow-hidden">
                                            <div className="h-full bg-[#EF4444] rounded-full" style={{ width: "35%" }}></div>
                                        </div>
                                        <span className="text-[12px] text-[#7A7F87] w-24">Mortgage</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="flex-1 h-5 bg-[#F2F3F4] rounded-full overflow-hidden">
                                            <div className="h-full bg-[#F87171] rounded-full" style={{ width: "20%" }}></div>
                                        </div>
                                        <span className="text-[12px] text-[#7A7F87] w-24">Loans</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="flex-1 h-5 bg-[#F2F3F4] rounded-full overflow-hidden">
                                            <div className="h-full bg-[#FCA5A5] rounded-full" style={{ width: "10%" }}></div>
                                        </div>
                                        <span className="text-[12px] text-[#7A7F87] w-24">Credit Cards</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="mt-6 pt-4 border-t border-[#E5E7EB]/60 text-center">
                            <p className="text-[13px] text-[#7A7F87]">Net Worth = <span className="text-[#1E4D3A] font-bold">Total Assets</span> − <span className="text-[#DC2626] font-bold">Total Liabilities</span></p>
                        </div>
                    </div>

                    {/* Section 2 — Types of Assets */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Types of Assets</h2>
                        <p className="mb-6">
                            Assets are anything you own that has value. Some are easy to turn into cash (liquid), some take time (illiquid). Understanding the types help you see what you are actually building.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">Cash & Savings:</strong> Money in your bank accounts. Most liquid. Easily accessible but earns very little on its own.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Investments:</strong> Stocks, mutual funds, fixed deposits, bonds. These grow over time and are a key part of building wealth.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Property:</strong> Real estate you own — a house, land, or a flat. Can appreciate in value but is not quickly convertible to cash.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Retirement Accounts:</strong> EPF, PPF, NPS, or any long-term retirement savings. These are locked away until later but often grow steadily.</li>
                        </ul>
                    </section>

                    {/* Section 3 — Types of Liabilities */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Types of Liabilities</h2>
                        <p className="mb-6">
                            Liabilities are money you owe. Not all debt is equally harmful, but all of it counts against your net worth.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">Credit Card Debt:</strong> Usually the most expensive debt. Interest rates often range from 24–42% per year. Carrying a balance here drains wealth quickly.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Personal Loans:</strong> Borrowed money for various needs. Interest rates vary widely (10–24%). Manageable when controlled, dangerous when stacked.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Home Loan (Mortgage):</strong> A large but generally lower-interest debt (7–10%) used to buy property. Often considered more manageable since the property itself is an asset.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Education Loans:</strong> Debt taken to fund education. Can be productive if it leads to higher earning capacity, but still counts as a liability until paid off.</li>
                        </ul>
                    </section>

                    {/* Section 4 — Why Net Worth Matters More Than Income */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Why Net Worth Matters More Than Income</h2>
                        <p className="mb-6">
                            Income is what flows in every month. Net worth is what stays. Many people earn well but have nothing saved because they spend everything. Others earn modestly but build wealth steadily because they keep more than they spend.
                        </p>
                        <p className="mb-6">
                            A person earning ₹50,000/month with ₹5,00,000 in savings and no debt is in a stronger financial position than someone earning ₹1,50,000/month with ₹8,00,000 in debt and no savings.
                        </p>
                        <p>
                            Income tells you what's coming in. Net worth tells you what you've actually built. Financial strength is measured by what you keep, not what you earn.
                        </p>
                    </section>

                    {/* Visual: Cash Flow Diagram */}
                    <div className="bg-white p-8 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                        <h4 className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-6 text-center">Cash Flow → Net Worth</h4>
                        <div className="flex flex-col items-center gap-3 text-center text-[#2B2F36] font-medium text-[14px]">
                            <div className="px-6 py-4 bg-[#F2F3F4] border border-[#E5E7EB] rounded-[6px] w-full max-w-[280px]">💰 Income Comes In</div>
                            <span className="text-[#7A7F87]">↓</span>
                            <div className="flex flex-col md:flex-row gap-3 w-full max-w-[500px]">
                                <div className="flex-1 px-4 py-4 bg-[#FEF2F2] border border-[#FECACA] rounded-[6px] text-[13px]">Expenses Go Out</div>
                                <div className="flex-1 px-4 py-4 bg-[#F0FDF4] border border-[#BBF7D0] rounded-[6px] text-[13px]">Savings Stay</div>
                            </div>
                            <span className="text-[#7A7F87]">↓</span>
                            <div className="flex flex-col md:flex-row gap-3 w-full max-w-[500px]">
                                <div className="flex-1 px-4 py-4 bg-white border border-[#E5E7EB] rounded-[6px] text-[13px]">Pay Off Debt</div>
                                <div className="flex-1 px-4 py-4 bg-[#1E4D3A] text-white rounded-[6px] text-[13px]">Build Assets</div>
                            </div>
                            <span className="text-[#7A7F87]">↓</span>
                            <div className="px-6 py-4 bg-[#1E4D3A] text-white rounded-[6px] w-full max-w-[280px] font-bold">Net Worth Grows</div>
                        </div>
                    </div>

                    {/* Section 5 — Healthy Financial Position */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Healthy Financial Position Indicators</h2>
                        <p className="mb-6">
                            There is no single magic number that defines financial health. It depends on your age, income, responsibilities, and goals. But there are general signs that tell you things are moving in the right direction.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">Positive net worth:</strong> You own more than you owe. This is the baseline. If you are not here yet, the goal is to get here.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Net worth increasing each year:</strong> Even small growth matters. The direction is more important than the size.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Debts manageable relative to income:</strong> Your monthly debt payments (EMIs, credit card bills) are not eating up more than 30–40% of your take-home pay.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Emergency cushion exists:</strong> You have at least a few months of expenses saved in case something unexpected happens.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Savings are growing, not shrinking:</strong> You are adding to your savings and investments regularly, not dipping into them for daily expenses.</li>
                        </ul>
                        <p className="mt-6 border-l-2 border-[#E5E7EB] pl-4 italic text-[#7A7F87] text-[15px]">
                            These are ranges, not rigid rules. Someone early in their career will naturally have a lower net worth than someone mid-career. What matters is consistent improvement over time.
                        </p>
                    </section>

                    {/* Practice & Reflection */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Practice & Reflection</h2>
                        <p className="mb-8">
                            Read both profiles below. Think about who is in a stronger financial position and why.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                            {/* Person A */}
                            <div className="bg-white p-6 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                                <h4 className="text-[13px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-4">Person A</h4>
                                <ul className="space-y-2 text-[14px] text-[#4A4F56]">
                                    <li className="flex justify-between"><span>Monthly Income</span><span className="font-semibold text-[#2B2F36]">₹80,000</span></li>
                                    <li className="flex justify-between"><span>Total Debt</span><span className="font-semibold text-[#DC2626]">₹6,00,000</span></li>
                                    <li className="flex justify-between"><span>Savings</span><span className="font-semibold text-[#1E4D3A]">₹1,50,000</span></li>
                                    <li className="flex justify-between"><span>Investments</span><span className="font-semibold text-[#7A7F87]">₹0</span></li>
                                </ul>
                                <div className="mt-4 pt-3 border-t border-[#E5E7EB]/60">
                                    <p className="text-[13px] text-[#7A7F87]">Net Worth: <span className="font-bold text-[#DC2626]">−₹4,50,000</span></p>
                                </div>
                            </div>
                            {/* Person B */}
                            <div className="bg-white p-6 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                                <h4 className="text-[13px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-4">Person B</h4>
                                <ul className="space-y-2 text-[14px] text-[#4A4F56]">
                                    <li className="flex justify-between"><span>Monthly Income</span><span className="font-semibold text-[#2B2F36]">₹60,000</span></li>
                                    <li className="flex justify-between"><span>Total Debt</span><span className="font-semibold text-[#DC2626]">₹1,00,000</span></li>
                                    <li className="flex justify-between"><span>Savings</span><span className="font-semibold text-[#1E4D3A]">₹3,00,000</span></li>
                                    <li className="flex justify-between"><span>Investments</span><span className="font-semibold text-[#1E4D3A]">₹2,00,000</span></li>
                                </ul>
                                <div className="mt-4 pt-3 border-t border-[#E5E7EB]/60">
                                    <p className="text-[13px] text-[#7A7F87]">Net Worth: <span className="font-bold text-[#1E4D3A]">+₹4,00,000</span></p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50">
                            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-4">Questions To Think About</h4>
                            <ol className="list-decimal pl-5 space-y-3 text-[15px] text-[#2B2F36]">
                                <li>Who has the stronger financial position? Why?</li>
                                <li>Why does income alone not determine financial strength?</li>
                                <li>What should Person A prioritize first?</li>
                                <li>Is Person B financially stable for the long term?</li>
                            </ol>
                            <p className="mt-5 text-[13px] text-[#7A7F87] italic">
                                There are no answers provided. Think through each question on your own. The goal is to build the habit of evaluating, not memorizing.
                            </p>
                        </div>
                    </section>

                </article>

                {/* Bottom Navigation */}
                <div className="mt-24 pt-10 border-t border-[#E5E7EB]/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <Link
                        href="/finance/foundations"
                        className="text-[14px] font-medium text-[#7A7F87] hover:text-[#2B2F36] transition-colors order-2 md:order-1"
                    >
                        ← Previous: Financial Foundations
                    </Link>
                    <Link
                        href="/finance/emergency-funds"
                        className="px-8 py-3.5 bg-[#1E4D3A] text-white text-[13px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px] order-1 md:order-2 w-full md:w-auto text-center"
                    >
                        Continue to Income & Emergency Funds
                    </Link>
                </div>

            </main>
        </div>
    );
}
