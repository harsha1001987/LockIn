"use client";

import Link from "next/link";

export default function BudgetingAndSaving() {
    return (
        <div className="min-h-screen bg-[#F9F9F8] text-[#2B2F36] font-sans selection:bg-[#1E4D3A] selection:text-white pb-32">

            <main className="w-full max-w-[750px] mx-auto px-6 pt-24 md:pt-32">

                <div className="mb-16">
                    <nav className="text-[13px] text-[#7A7F87] font-medium tracking-wide flex items-center gap-2 mb-6">
                        <Link href="/finance/overview" className="hover:text-[#1E4D3A] transition-colors">Personal Finance</Link>
                        <span>→</span>
                        <span className="text-[#2B2F36]">Budgeting & Saving Systems</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2B2F36] leading-[1.1]">
                        Budgeting & Saving Systems
                    </h1>
                </div>

                <article className="space-y-16 text-[17px] leading-[1.7] text-[#4A4F56]">

                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Why Most Budgets Fail</h2>
                        <p className="mb-6">
                            Most budgets fail because they rely on willpower rather than systems. They are treated like diets—periods of extreme psychological restriction followed by an inevitable binge.
                        </p>
                        <p>
                            A true budget is not a set of handcuffs; it is an allocation system. It tells every dollar where to go before the month even begins, removing the emotional friction of daily decision-making.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Simple Frameworks</h2>
                        <p className="mb-6">
                            You do not need a spreadsheet with 400 categories. A highly effective, structured approach is the <strong className="font-semibold text-[#2B2F36]">50/30/20 Rule</strong>, or a modified version that fits your life:
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">50% Needs:</strong> Non-negotiables. Housing, transportation, groceries, basic utilities, minimum debt payments.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">30% Wants:</strong> Lifestyle choices. Dining out, entertainment, travel, hobbies. </li>
                            <li><strong className="font-semibold text-[#2B2F36]">20% Saving & Investing:</strong> Wealth building. Emergency funds, retirement accounts, brokerage investments.</li>
                        </ul>
                    </section>

                    <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50 my-10">
                        <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-3">LockIn Rule</h4>
                        <p className="text-xl text-[#2B2F36] font-medium leading-relaxed">
                            "Save first. Spend intentionally."
                        </p>
                        <p className="text-[14px] text-[#7A7F87] mt-3 leading-relaxed">
                            Do not save what is left after spending. Spend what is left after saving. The order of operations defines the outcome.
                        </p>
                    </div>

                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Automating Savings</h2>
                        <p className="mb-6">
                            If you have to log into your bank account every two weeks and manually move money into a savings or investment account, you will eventually fail. You will forget, or you will find an excuse to spend it instead.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li>Set up an automatic transfer on the exact day your paycheck hits.</li>
                            <li>Route the 20% (or whatever your allocation is) completely out of sight.</li>
                            <li>Make the wealth-building process invisible and frictionless.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Emergency Fund Rules</h2>
                        <p className="mb-6">
                            An emergency fund is your financial shock absorber. It prevents a sudden medical bill or job loss from forcing you into high-interest credit card debt or causing you to liquidate investments at the wrong time.
                        </p>
                        <p className="mb-6">
                            <strong className="font-semibold text-[#2B2F36]">The Standard:</strong> 3 to 6 months of absolute basic living expenses (Needs only). Keep this capital in a highly liquid, easily accessible account like a High-Yield Savings Account. It is not there to earn massive returns; it is there to provide psychological stability.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Discipline Over Motivation</h2>
                        <p>
                            Motivation is a fleeting emotion. Discipline is a structured response. When you automate your savings and establish clear rules for your capital allocation, you remove the requirement for daily motivation. The system executes the plan regardless of how you feel.
                        </p>
                    </section>

                </article>

                <div className="mt-24 pt-10 border-t border-[#E5E7EB]/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <Link
                        href="/finance/foundations"
                        className="text-[14px] font-medium text-[#7A7F87] hover:text-[#2B2F36] transition-colors order-2 md:order-1"
                    >
                        ← Previous: Financial Foundations
                    </Link>
                    <Link
                        href="/finance/budget-frameworks"
                        className="px-8 py-3.5 bg-[#1E4D3A] text-white text-[13px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px] order-1 md:order-2 w-full md:w-auto text-center"
                    >
                        Continue to Budget Frameworks
                    </Link>
                </div>

            </main>
        </div>
    );
}
