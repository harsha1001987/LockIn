"use client";

import Link from "next/link";

export default function EmotionalControl() {
    return (
        <div className="min-h-screen bg-[#F9F9F8] text-[#2B2F36] font-sans selection:bg-[#1E4D3A] selection:text-white pb-32">

            <main className="w-full max-w-[750px] mx-auto px-6 pt-24 md:pt-32">

                <div className="mb-16">
                    <nav className="text-[13px] text-[#7A7F87] font-medium tracking-wide flex items-center gap-2 mb-6">
                        <Link href="/discipline/overview" className="hover:text-[#1E4D3A] transition-colors">Discipline</Link>
                        <span>→</span>
                        <span className="text-[#2B2F36]">Emotional Control</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2B2F36] leading-[1.1]">
                        Emotional Control
                    </h1>
                </div>

                <article className="space-y-16 text-[17px] leading-[1.7] text-[#4A4F56]">

                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">The Role of Emotion in Decision-Making</h2>
                        <p className="mb-6">
                            Emotions are not inherently bad; they are biological signals meant to keep you alive. However, they evolved for a world of physical predators, not digital spreadsheets and stock tickers.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">Signals are not commands:</strong> Because you feel fear does not mean you must act on it. Because you feel excitement does not mean you should buy.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Separation:</strong> Discipline is the practice of inserting a wedge of time and logic between the feeling of an emotion and the execution of an action.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Fear</h2>
                        <p className="mb-6">
                            Fear in modern finance rarely looks like physical terror. It looks like the <strong className="font-semibold text-[#2B2F36]">fear of loss</strong> (panic selling during a market correction) and the <strong className="font-semibold text-[#2B2F36]">fear of missing out</strong> or FOMO (buying an overvalued asset because everyone else is making money).
                        </p>
                        <p>
                            Fear distorts risk perception. It makes a 10% drop in a fundamentally sound business feel like a life-threatening catastrophe, prompting disastrous emotional selling precisely at the moment of peak opportunity.
                        </p>
                    </section>

                    <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50">
                        <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-3">Core Principle</h4>
                        <p className="text-[#2B2F36] font-medium leading-relaxed md:text-lg">
                            "Discomfort does not mean danger."
                        </p>
                    </div>

                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">Greed</h2>
                        <p className="mb-6">
                            Greed masquerades as intelligence. When an investor experiences a string of short-term successes—often driven entirely by luck or a rising market—they develop extreme overconfidence.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li>They begin chasing higher-risk outcomes to replicate the chemical rush of the initial win.</li>
                            <li>They abandon their structural frameworks in favor of a short-term reward bias.</li>
                            <li>They confuse a bull market with their own financial genius.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#2B2F36] mb-6 tracking-tight">The Pause Mechanism</h2>
                        <p className="mb-6">
                            You cannot stop yourself from feeling fear or greed, but you can engineer systems to neuter their destructive power. The most effective tool is the <strong className="font-semibold text-[#2B2F36]">Pause Mechanism</strong>.
                        </p>
                        <ul className="list-disc pl-5 space-y-4 text-[#4A4F56]">
                            <li><strong className="font-semibold text-[#2B2F36]">The 24-Hour Rule:</strong> Never make a portfolio-altering decision (buying/selling a major position) on the same day you decide to do it. Sleep on it.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Written Reasoning:</strong> Force yourself to write down a one-paragraph logical argument for the action. If you cannot articulate the math or the structural reason, it is an emotional impulse.</li>
                            <li><strong className="font-semibold text-[#2B2F36]">Reviewing Triggers:</strong> Recognize the environments that cause your specific emotional spikes (e.g., checking your portfolio daily, reading financial doom-scrolling media). Eliminate the trigger.</li>
                        </ul>
                    </section>

                </article>

                <div className="mt-24 pt-10 border-t border-[#E5E7EB]/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <Link
                        href="/discipline/overview"
                        className="text-[14px] font-medium text-[#7A7F87] hover:text-[#2B2F36] transition-colors order-2 md:order-1"
                    >
                        ← Back to Discipline
                    </Link>
                    <Link
                        href="/discipline/emotional-triggers"
                        className="px-8 py-3.5 bg-[#1E4D3A] text-white text-[13px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px] order-1 md:order-2 w-full md:w-auto text-center"
                    >
                        Continue to Emotional Triggers
                    </Link>
                </div>

            </main>
        </div>
    );
}
