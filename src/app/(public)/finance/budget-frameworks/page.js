"use client";

import Link from "next/link";

export default function BudgetFrameworksLesson() {
    return (
        <div className="min-h-screen bg-[#F9F9F8] text-[#2B2F36] font-sans selection:bg-[#1E4D3A] selection:text-white pb-32">

            <main className="w-full max-w-[750px] mx-auto px-6 pt-24 md:pt-32">

                {/* Header */}
                <div className="mb-16">
                    <nav className="text-[13px] text-[#7A7F87] font-medium tracking-wide flex items-center gap-2 mb-6">
                        <Link href="/finance/overview" className="hover:text-[#1E4D3A] transition-colors">Personal Finance</Link>
                        <span>→</span>
                        <Link href="/finance/budgeting" className="hover:text-[#1E4D3A] transition-colors">Budgeting & Saving</Link>
                        <span>→</span>
                        <span className="text-[#2B2F36]">Budget Frameworks</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2B2F36] leading-[1.1]">
                        Budget Frameworks That Actually Work
                    </h1>
                </div>

                <article className="space-y-16 text-[17px] leading-[1.7] text-[#4A4F56]">

                    {/* Section 1 — Why Most Budgets Fail */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Why Most Budgets Fail</h2>
                        <p className="mb-6">
                            Most budgets fail for a few simple reasons — they are too complicated, too restrictive, or they rely on willpower instead of systems. People try to track every single rupee, get overwhelmed within two weeks, and quit.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">Too many categories:</strong> Splitting expenses into 20+ categories makes tracking a full-time job. Simplify.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">No flexibility:</strong> A budget that leaves zero room for unplanned spending will break the first time something unexpected comes up.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Relying on memory:</strong> You will not remember what you spent ₹300 on last Thursday. You need a system, not memory.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Treating it like a diet:</strong> Extreme restriction leads to binge spending. A budget should feel like a plan, not a punishment.</li>
                        </ul>
                    </section>

                    <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50 my-10">
                        <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-3">Key Idea</h4>
                        <p className="text-xl text-[#2B2F36] font-medium leading-relaxed">
                            "Budgeting is awareness, not restriction."
                        </p>
                        <p className="text-[14px] text-[#7A7F87] mt-3 leading-relaxed">
                            The goal is to always know where your money is going. Once you have that clarity, better decisions follow naturally.
                        </p>
                    </div>

                    {/* Section 2 — The 50/30/20 Rule */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">The 50/30/20 Rule</h2>
                        <p className="mb-6">
                            This is one of the simplest and most effective budget frameworks. It divides your after-tax income into three broad categories. You do not need to track every small expense — just make sure the totals stay within these ranges.
                        </p>

                        {/* Visual: Budget Allocation Chart */}
                        <div className="bg-white p-8 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] mb-8">
                            <h4 className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-6 text-center">Budget Allocation — 50/30/20</h4>
                            <div className="flex h-12 rounded-[6px] overflow-hidden border border-[#E5E7EB]/60 mb-6">
                                <div className="bg-[#1E4D3A] flex items-center justify-center text-white text-[12px] font-bold" style={{ width: "50%" }}>Needs — 50%</div>
                                <div className="bg-[#52B788] flex items-center justify-center text-white text-[12px] font-bold" style={{ width: "30%" }}>Wants — 30%</div>
                                <div className="bg-[#95D5B2] flex items-center justify-center text-[#2B2F36] text-[12px] font-bold" style={{ width: "20%" }}>Save — 20%</div>
                            </div>
                            <div className="space-y-4 text-[14px]">
                                <div className="flex items-start gap-3">
                                    <span className="w-3 h-3 mt-1 rounded-sm bg-[#1E4D3A] shrink-0"></span>
                                    <div><strong className="text-[#2B2F36]">50% Needs:</strong> <span className="text-[#4A4F56]">Rent, groceries, utilities, insurance, EMIs, transport — things you must pay for.</span></div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <span className="w-3 h-3 mt-1 rounded-sm bg-[#52B788] shrink-0"></span>
                                    <div><strong className="text-[#2B2F36]">30% Wants:</strong> <span className="text-[#4A4F56]">Eating out, entertainment, shopping, hobbies, subscriptions — things you enjoy but could live without.</span></div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <span className="w-3 h-3 mt-1 rounded-sm bg-[#95D5B2] shrink-0"></span>
                                    <div><strong className="text-[#2B2F36]">20% Savings & Investing:</strong> <span className="text-[#4A4F56]">Emergency fund, retirement accounts, investments, extra debt payments beyond minimums.</span></div>
                                </div>
                            </div>
                        </div>

                        <p className="border-l-2 border-[#E5E7EB] pl-4 italic text-[#7A7F87] text-[15px]">
                            These percentages are guidelines, not strict rules. If your rent takes 40% of your income, adjust the other categories. The goal is awareness and intentional allocation.
                        </p>
                    </section>

                    {/* Section 3 — Custom Allocation */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Custom Percentage Allocation</h2>
                        <p className="mb-6">
                            The 50/30/20 framework is a starting point. Your real budget should fit your actual life. Someone living in a high-rent city might need to allocate 40% to needs and cut wants to 20%. Someone with no debt and low expenses might put 40% into savings.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">High expenses?</strong> Reduce wants first. Then look for ways to lower needs (roommate, cheaper transport).</li>
                            <li><strong className="font-semibold text-[#2B2F36]">High income, low expenses?</strong> Increase savings to 30–40%. This is how wealth is built faster.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Paying off debt aggressively?</strong> Move more into the savings/debt category temporarily. 60/20/20 or 50/15/35.</li>
                        </ul>
                        <p className="mt-6">
                            The framework should serve you, not the other way around. Adjust it every few months as your life changes.
                        </p>
                    </section>

                    {/* Section 4 — Fixed vs Variable Expenses */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Fixed vs Variable Expenses</h2>
                        <p className="mb-6">
                            Understanding this difference makes budgeting much easier. Fixed expenses stay roughly the same each month. Variable expenses change based on your choices.
                        </p>

                        <div className="overflow-x-auto border border-[#E5E7EB] rounded-[8px] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.02)] mb-6">
                            <table className="w-full text-left text-[14px]">
                                <thead className="bg-[#F9F9F8] border-b border-[#E5E7EB] text-[#7A7F87] uppercase tracking-wide text-[11px] font-bold">
                                    <tr>
                                        <th className="px-6 py-4">Fixed Expenses</th>
                                        <th className="px-6 py-4">Variable Expenses</th>
                                    </tr>
                                </thead>
                                <tbody className="text-[#2B2F36]">
                                    <tr className="border-b border-[#E5E7EB]/50">
                                        <td className="px-6 py-3">Rent / EMI</td>
                                        <td className="px-6 py-3">Groceries</td>
                                    </tr>
                                    <tr className="border-b border-[#E5E7EB]/50">
                                        <td className="px-6 py-3">Insurance premiums</td>
                                        <td className="px-6 py-3">Eating out</td>
                                    </tr>
                                    <tr className="border-b border-[#E5E7EB]/50">
                                        <td className="px-6 py-3">Phone / internet bill</td>
                                        <td className="px-6 py-3">Shopping</td>
                                    </tr>
                                    <tr>
                                        <td className="px-6 py-3">Loan payments</td>
                                        <td className="px-6 py-3">Entertainment</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p>
                            Fixed expenses are harder to reduce quickly but can be renegotiated (switch phone plans, refinance a loan). Variable expenses are where most people have the most control — and where small changes give quick results.
                        </p>
                    </section>

                    {/* Section 5 — Tracking Methods */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Tracking Methods</h2>
                        <p className="mb-6">
                            Tracking does not need to be complicated. Pick one method and stick with it.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">Manual tracking:</strong> A simple notebook or spreadsheet. Write down what you spend each day. Takes 5 minutes a day but builds strong awareness.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Digital apps:</strong> Apps like Walnut, Money Manager, or even a Google Sheet. Most can auto-read SMS to categorize spending.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Bank statement review:</strong> At minimum, review your bank statement at the end of each month. Categorize every transaction. This is the baseline.</li>
                        </ul>
                        <p className="mt-6">
                            The best tracking method is the one you will actually use consistently. Start simple and upgrade if you want.
                        </p>
                    </section>

                    {/* Visual: Expense Category Pie */}
                    <div className="bg-white p-8 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                        <h4 className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-6 text-center">Typical Expense Categories</h4>
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center gap-4">
                                <span className="w-24 text-[13px] font-bold text-[#2B2F36]">Housing</span>
                                <div className="flex-1 h-6 bg-[#F2F3F4] rounded-full overflow-hidden">
                                    <div className="h-full bg-[#1E4D3A] rounded-full" style={{ width: "30%" }}></div>
                                </div>
                                <span className="text-[12px] text-[#7A7F87] w-10">30%</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="w-24 text-[13px] font-bold text-[#2B2F36]">Food</span>
                                <div className="flex-1 h-6 bg-[#F2F3F4] rounded-full overflow-hidden">
                                    <div className="h-full bg-[#2D6A4F] rounded-full" style={{ width: "18%" }}></div>
                                </div>
                                <span className="text-[12px] text-[#7A7F87] w-10">18%</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="w-24 text-[13px] font-bold text-[#2B2F36]">Transport</span>
                                <div className="flex-1 h-6 bg-[#F2F3F4] rounded-full overflow-hidden">
                                    <div className="h-full bg-[#40916C] rounded-full" style={{ width: "10%" }}></div>
                                </div>
                                <span className="text-[12px] text-[#7A7F87] w-10">10%</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="w-24 text-[13px] font-bold text-[#2B2F36]">Shopping</span>
                                <div className="flex-1 h-6 bg-[#F2F3F4] rounded-full overflow-hidden">
                                    <div className="h-full bg-[#52B788] rounded-full" style={{ width: "14%" }}></div>
                                </div>
                                <span className="text-[12px] text-[#7A7F87] w-10">14%</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="w-24 text-[13px] font-bold text-[#2B2F36]">Savings</span>
                                <div className="flex-1 h-6 bg-[#F2F3F4] rounded-full overflow-hidden">
                                    <div className="h-full bg-[#95D5B2] rounded-full" style={{ width: "20%" }}></div>
                                </div>
                                <span className="text-[12px] text-[#7A7F87] w-10">20%</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="w-24 text-[13px] font-bold text-[#2B2F36]">Other</span>
                                <div className="flex-1 h-6 bg-[#F2F3F4] rounded-full overflow-hidden">
                                    <div className="h-full bg-[#B7E4C7] rounded-full" style={{ width: "8%" }}></div>
                                </div>
                                <span className="text-[12px] text-[#7A7F87] w-10">8%</span>
                            </div>
                        </div>
                        <p className="text-[12px] text-[#7A7F87] mt-4 text-center">These are illustrative. Your actual split will vary based on your income and location.</p>
                    </div>

                    {/* Practice Case */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Practice Case</h2>
                        <p className="mb-6">
                            Review the following monthly income and expense breakdown. Think about whether this is a sustainable and healthy budget.
                        </p>

                        <div className="bg-white p-6 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)] mb-8">
                            <h4 className="text-[13px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-4">Monthly Snapshot</h4>
                            <ul className="space-y-2 text-[14px] text-[#4A4F56]">
                                <li className="flex justify-between"><span>Monthly Income</span><span className="font-semibold text-[#2B2F36]">₹70,000</span></li>
                                <li className="flex justify-between border-t border-[#E5E7EB]/40 pt-2"><span>Rent</span><span className="font-semibold text-[#2B2F36]">₹20,000</span></li>
                                <li className="flex justify-between"><span>Food</span><span className="font-semibold text-[#2B2F36]">₹12,000</span></li>
                                <li className="flex justify-between"><span>Transport</span><span className="font-semibold text-[#2B2F36]">₹6,000</span></li>
                                <li className="flex justify-between"><span>Shopping</span><span className="font-semibold text-[#2B2F36]">₹10,000</span></li>
                                <li className="flex justify-between"><span>Subscriptions</span><span className="font-semibold text-[#2B2F36]">₹3,000</span></li>
                            </ul>
                            <div className="mt-4 pt-3 border-t border-[#E5E7EB]/60">
                                <div className="flex justify-between text-[14px]">
                                    <span className="text-[#7A7F87]">Total Expenses</span>
                                    <span className="font-bold text-[#DC2626]">₹51,000</span>
                                </div>
                                <div className="flex justify-between text-[14px] mt-1">
                                    <span className="text-[#7A7F87]">Remaining</span>
                                    <span className="font-bold text-[#1E4D3A]">₹19,000</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50">
                            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-4">Questions To Think About</h4>
                            <ol className="list-decimal pl-5 space-y-3 text-[15px] text-[#2B2F36]">
                                <li>Is this spending aligned with long-term financial stability?</li>
                                <li>Which categories could realistically be adjusted?</li>
                                <li>How much can this person realistically save each month?</li>
                                <li>What percentage of income is going to savings? Is that healthy?</li>
                            </ol>
                            <p className="mt-5 text-[13px] text-[#7A7F87] italic">
                                Think through each question carefully. There are trade-offs, not perfect answers.
                            </p>
                        </div>
                    </section>

                </article>

                {/* Bottom Navigation */}
                <div className="mt-24 pt-10 border-t border-[#E5E7EB]/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <Link
                        href="/finance/budgeting"
                        className="text-[14px] font-medium text-[#7A7F87] hover:text-[#2B2F36] transition-colors order-2 md:order-1"
                    >
                        ← Previous: Budgeting & Saving Systems
                    </Link>
                    <Link
                        href="/finance/saving-system"
                        className="px-8 py-3.5 bg-[#1E4D3A] text-white text-[13px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px] order-1 md:order-2 w-full md:w-auto text-center"
                    >
                        Continue to Building a Saving System
                    </Link>
                </div>

            </main>
        </div>
    );
}
