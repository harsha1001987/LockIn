"use client";

import Link from "next/link";

export default function CompanyAnalysis() {
    return (
        <div className="min-h-screen bg-[#F9F9F8] text-[#2B2F36] font-sans selection:bg-[#1E4D3A] selection:text-white pb-32">

            <main className="w-full max-w-[750px] mx-auto px-6 pt-24 md:pt-32">

                <div className="mb-16">
                    <nav className="text-[13px] text-[#7A7F87] font-medium tracking-wide flex items-center gap-2 mb-6">
                        <Link href="/stocks/overview" className="hover:text-[#1E4D3A] transition-colors">Stocks</Link>
                        <span>→</span>
                        <span className="text-[#2B2F36]">Company Analysis</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2B2F36] leading-[1.1]">
                        Company Analysis
                    </h1>
                </div>

                <article className="space-y-16 text-[17px] leading-[1.7] text-[#4A4F56]">

                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Understanding the Business Model</h2>
                        <p className="mb-6">
                            Before looking at a single number, you must understand exactly how a company makes money. Who do they sell to? What is the product or service? Is it recurring revenue or a one-time purchase?
                        </p>
                        <p>
                            If you cannot explain a company's business model to a twelve-year-old on a single napkin, you have no business investing your hard-earned capital into it. Complexity is a hiding place for risk. Structure requires clarity.
                        </p>
                        <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50 mt-8">
                            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-3">LockIn Principle</h4>
                            <p className="text-[#2B2F36] font-medium leading-relaxed">
                                Stick to your "circle of competence." It is far better to know three or four industries perfectly than to know thirty superficially.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Financial Statements Overview</h2>
                        <p className="mb-6">
                            Think of financial statements as the scoreboard of a business. They tell the absolute truth about a company's past performance, stripping away the noise of public relations and emotional hype.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li>
                                <strong className="font-semibold text-[#2B2F36]">Income Statement:</strong> Shows the company's profitability over a specific period. It starts with total revenue (sales) at the top line and subtracts all costs and expenses to reveal net income (profit) at the bottom line.
                            </li>
                            <li>
                                <strong className="font-semibold text-[#2B2F36]">Balance Sheet:</strong> A snapshot of what the company owns (Assets), what it owes (Liabilities), and what is left over for the owners (Equity) at an exact moment in time.
                            </li>
                            <li>
                                <strong className="font-semibold text-[#2B2F36]">Cash Flow Statement:</strong> The most crucial document. It tracks the actual cash moving into and out of the business, proving whether the company's operations are genuinely producing money or bleeding it.
                            </li>
                        </ul>
                    </section>

                    <div className="bg-white p-6 border-l-2 border-[#1E4D3A] rounded-r-[6px] shadow-[0_2px_10px_rgba(0,0,0,0.02)] my-6">
                        <p className="text-[14px]">
                            <strong className="text-[#2B2F36]">Definition — Free Cash Flow (FCF):</strong> The cash remaining after a company has paid all its operating expenses and capital expenditures (like buying new equipment). It is the lifeblood and true measure of a business's earning power.
                        </p>
                    </div>

                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">The Competitive Advantage</h2>
                        <p className="mb-6">
                            Capitalism is brutal. If a business is highly profitable, competitors will immediately attack it. To survive and compound capital for decades, a company must possess an "economic moat"—a structural competitive advantage that protects its profits.
                        </p>
                        <h3 className="text-lg font-bold text-[#2B2F36] mt-8 mb-4">Examples of Competitive Advantages:</h3>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">Brand Power:</strong> Customers are willing to pay significantly more simply for the name (e.g., Apple, Nike).</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Switching Costs:</strong> The pain, time, or expense of leaving the product for a competitor is too high (e.g., switching bank accounts or enterprise software).</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Network Effects:</strong> Each new user makes the product more valuable for everyone else (e.g., Visa, Social Media platforms).</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Cost Advantage:</strong> They can produce the item much cheaper than anyone else due to scale or unique processes (e.g., Amazon, Costco).</li>
                        </ul>
                    </section>

                    <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50">
                        <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-3">Key Takeaway</h4>
                        <p className="text-[#2B2F36] font-medium leading-relaxed">
                            Evaluating a business means proving the existence of its moat and verifying through cash flows that the moat is widening, not shrinking.
                        </p>
                    </div>

                </article>

                <div className="mt-24 pt-10 border-t border-[#E5E7EB]/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <Link
                        href="/stocks/fundamentals"
                        className="text-[14px] font-medium text-[#7A7F87] hover:text-[#2B2F36] transition-colors order-2 md:order-1"
                    >
                        ← Previous: Market Basics
                    </Link>
                    <Link
                        href="/stocks/financial-statements"
                        className="px-8 py-3.5 bg-[#1E4D3A] text-white text-[13px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px] order-1 md:order-2 w-full md:w-auto text-center"
                    >
                        Next Lesson
                    </Link>
                </div>

            </main>
        </div>
    );
}
