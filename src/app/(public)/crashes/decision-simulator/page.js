"use client";

import { useState } from "react";
import Link from "next/link";

/* ── SVG Line Chart Component ── */
function PerformanceChart({ paths, labels, years = 10 }) {
    const W = 600, H = 220, padL = 50, padR = 20, padT = 20, padB = 35;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const allValues = paths.flatMap(p => p.data);
    const minVal = Math.min(...allValues);
    const maxVal = Math.max(...allValues);
    const range = maxVal - minVal || 1;

    const toX = (i, total) => padL + (i / (total - 1)) * plotW;
    const toY = (v) => padT + plotH - ((v - minVal) / range) * plotH;

    const makePath = (data) => {
        return data.map((v, i) => `${i === 0 ? "M" : "L"}${toX(i, data.length).toFixed(1)},${toY(v).toFixed(1)}`).join(" ");
    };

    const yearTicks = [];
    for (let y = 0; y <= years; y += years <= 5 ? 1 : 2) {
        const total = paths[0].data.length;
        const idx = Math.round((y / years) * (total - 1));
        yearTicks.push({ x: toX(idx, total), label: `Y${y}` });
    }

    const valueTicks = [];
    const step = range / 4;
    for (let i = 0; i <= 4; i++) {
        const v = minVal + step * i;
        valueTicks.push({ y: toY(v), label: v >= 100 ? `₹${(v / 100).toFixed(0)}L` : `₹${v.toFixed(0)}K` });
    }

    return (
        <div className="bg-white p-6 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ maxHeight: "240px" }}>
                {/* Grid lines */}
                {valueTicks.map((t, i) => (
                    <line key={`g${i}`} x1={padL} x2={W - padR} y1={t.y} y2={t.y} stroke="#E5E7EB" strokeWidth="0.5" />
                ))}

                {/* Crash marker line */}
                <line x1={toX(0, paths[0].data.length)} y1={padT} x2={toX(0, paths[0].data.length)} y2={padT + plotH} stroke="#C4A35A" strokeWidth="1" strokeDasharray="4,3" opacity="0.5" />
                <text x={toX(0, paths[0].data.length) + 4} y={padT + 10} fill="#C4A35A" fontSize="8" fontWeight="600">CRASH</text>

                {/* Data paths */}
                {paths.map((p, i) => (
                    <path key={i} d={makePath(p.data)} fill="none" stroke={p.color} strokeWidth={p.primary ? "2.5" : "1.5"} strokeLinecap="round" strokeLinejoin="round" opacity={p.primary ? 1 : 0.5} />
                ))}

                {/* Y axis labels */}
                {valueTicks.map((t, i) => (
                    <text key={`y${i}`} x={padL - 8} y={t.y + 3} fill="#7A7F87" fontSize="8" textAnchor="end" fontFamily="inherit">{t.label}</text>
                ))}

                {/* X axis labels */}
                {yearTicks.map((t, i) => (
                    <text key={`x${i}`} x={t.x} y={H - 8} fill="#7A7F87" fontSize="8" textAnchor="middle" fontFamily="inherit">{t.label}</text>
                ))}
            </svg>

            {/* Legend */}
            <div className="flex flex-wrap gap-5 mt-4 justify-center">
                {labels.map((l, i) => (
                    <div key={i} className="flex items-center gap-2 text-[12px] text-[#4A4F56]">
                        <div className="w-4 h-[2px] rounded-full" style={{ background: l.color }}></div>
                        {l.text}
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ── Scenario Data ── */
const scenarios = [
    {
        id: "2008",
        title: "Scenario 1 — 2008 Environment",
        context: [
            "Markets have declined roughly 50% from their peak.",
            "Several major banks have failed or been rescued.",
            "Unemployment is rising sharply across the economy.",
            "Media coverage is overwhelmingly negative.",
            "Your portfolio is down significantly.",
        ],
        question: "What do you do with your portfolio?",
        options: [
            {
                label: "A",
                text: "Sell entire portfolio and move to cash",
                analysis: {
                    title: "Selling Locks In Losses",
                    shortTerm: "Immediate relief from anxiety. You stop watching your portfolio fall. The pain stops.",
                    longTerm: "Your capital sits in cash, earning near-zero returns, while the market recovers 400%+ over the next decade. The loss becomes permanent because you exited at the worst moment.",
                    why: "Selling converted a temporary unrealized loss into a permanent realized one. The S&P 500 recovered fully by 2013 and then compounded for years after.",
                },
                chart: {
                    paths: [
                        { data: [100, 50, 52, 53, 54, 55, 56, 57, 58, 60, 62], color: "#7A7F87", primary: true },
                        { data: [100, 50, 60, 72, 85, 100, 115, 132, 150, 170, 195], color: "#1E4D3A", primary: false },
                    ],
                    labels: [
                        { color: "#7A7F87", text: "Sold at bottom (cash)" },
                        { color: "#1E4D3A", text: "Market recovery (missed)" },
                    ],
                },
            },
            {
                label: "B",
                text: "Hold positions and do nothing",
                analysis: {
                    title: "Holding Preserves Long-Term Exposure",
                    shortTerm: "Painful. Portfolio remains down 50%. Every day feels like more damage. Media is negative. There is no immediate comfort.",
                    longTerm: "Portfolio recovers fully within ~4 years and continues compounding. By year 10, the investor has significantly more than their original amount.",
                    why: "A 50% decline requires a 100% gain to recover. That sounds daunting — but the S&P 500 achieved exactly that by 2013, then continued growing for another decade.",
                },
                chart: {
                    paths: [
                        { data: [100, 50, 60, 72, 85, 100, 115, 132, 150, 170, 195], color: "#1E4D3A", primary: true },
                    ],
                    labels: [
                        { color: "#1E4D3A", text: "Held through decline" },
                    ],
                },
            },
            {
                label: "C",
                text: "Buy more diversified assets",
                analysis: {
                    title: "Buying During Undervaluation",
                    shortTerm: "Portfolio drops further initially as markets haven't bottomed yet. The additional purchases feel risky and counterintuitive.",
                    longTerm: "Assets purchased near the bottom compound at significantly higher rates. The effective cost basis is much lower, leading to stronger long-term returns than simply holding.",
                    why: "Quality assets at discounted prices are the foundation of long-term wealth building. Warren Buffett's October 2008 NYT op-ed — 'Buy American. I Am.' — was proven correct by the following decade of returns.",
                },
                chart: {
                    paths: [
                        { data: [100, 50, 60, 72, 85, 100, 115, 132, 150, 170, 195], color: "#7A7F87", primary: false },
                        { data: [100, 45, 58, 74, 95, 118, 142, 168, 198, 232, 275], color: "#1E4D3A", primary: true },
                    ],
                    labels: [
                        { color: "#7A7F87", text: "Hold only" },
                        { color: "#1E4D3A", text: "Hold + buy at lows" },
                    ],
                },
            },
        ],
    },
    {
        id: "2020",
        title: "Scenario 2 — 2020 Pandemic Shock",
        context: [
            "Markets have dropped roughly 34% in just 33 trading days.",
            "A global pandemic has shut down economies worldwide.",
            "Uncertainty is extreme — nobody knows how long lockdowns will last.",
            "Unemployment claims spike to historic levels.",
            "Daily news is filled with alarming statistics.",
        ],
        question: "How do you respond?",
        options: [
            {
                label: "A",
                text: "Exit the market entirely",
                analysis: {
                    title: "The Timing Trap",
                    shortTerm: "You feel protected. Cash feels safe. The news confirms your decision — everything is getting worse.",
                    longTerm: "Markets bottom on March 23, 2020 and recover to pre-crash highs within 5 months. By year-end, at all-time highs. You missed the fastest recovery in modern history.",
                    why: "Market timing requires being right twice — when to sell AND when to buy back. Missing just the 10 best trading days in a decade can cut returns in half. Many of those best days occur immediately after the worst days.",
                },
                chart: {
                    paths: [
                        { data: [100, 66, 68, 70, 72, 74, 76], color: "#7A7F87", primary: true },
                        { data: [100, 66, 80, 95, 110, 125, 145], color: "#1E4D3A", primary: false },
                    ],
                    labels: [
                        { color: "#7A7F87", text: "Exited to cash" },
                        { color: "#1E4D3A", text: "Market recovery (missed)" },
                    ],
                    years: 5,
                },
            },
            {
                label: "B",
                text: "Continue systematic investing (SIP)",
                analysis: {
                    title: "Discipline Through Systematic Investing",
                    shortTerm: "Your monthly investment buys more units at lower prices. It feels uncomfortable — investing while markets fall.",
                    longTerm: "Discounted units purchased during March-April 2020 generate outsized returns as markets recover. The average cost basis is significantly lower. Long-term returns are enhanced.",
                    why: "SIPs remove the timing decision entirely. The system decides — not your emotions. During crashes, your fixed amount buys more. During booms, it buys less. Over time, this averages out favorably.",
                },
                chart: {
                    paths: [
                        { data: [100, 66, 82, 100, 115, 130, 150], color: "#7A7F87", primary: false },
                        { data: [100, 68, 88, 110, 130, 152, 180], color: "#1E4D3A", primary: true },
                    ],
                    labels: [
                        { color: "#7A7F87", text: "Lump sum hold" },
                        { color: "#1E4D3A", text: "Continued SIP" },
                    ],
                    years: 5,
                },
            },
            {
                label: "C",
                text: "Increase risk concentration in one stock",
                analysis: {
                    title: "Concentration Amplifies Both Sides",
                    shortTerm: "If correct — massive gains. If wrong — massive, potentially unrecoverable losses. During a crisis, information is incomplete and changing rapidly.",
                    longTerm: "Some concentrated bets during 2020 paid off enormously (certain tech stocks). Many others did not. Diversification would have captured the broad recovery with far less risk of a single wrong bet.",
                    why: "Confidence is not the same as correctness. During uncertainty, diversification protects against the things you cannot predict — which, during a crisis, is most things.",
                },
                chart: {
                    paths: [
                        { data: [100, 66, 82, 100, 115, 130, 150], color: "#7A7F87", primary: false },
                        { data: [100, 40, 55, 70, 60, 50, 65], color: "#C4A35A", primary: true },
                    ],
                    labels: [
                        { color: "#7A7F87", text: "Diversified market" },
                        { color: "#C4A35A", text: "Concentrated single stock (if wrong)" },
                    ],
                    years: 5,
                },
            },
        ],
    },
    {
        id: "leverage",
        title: "Scenario 3 — The Leverage Mistake",
        context: [
            "An investor borrowed money (margin debt) to increase their market exposure.",
            "Their portfolio is leveraged 2:1 — for every ₹1 of their own, they borrowed ₹1.",
            "The market drops 40%.",
            "Their broker issues a margin call — demanding immediate repayment or forced liquidation.",
        ],
        question: "What happens to this investor?",
        options: [
            {
                label: "A",
                text: "They lose 40% — same as everyone else",
                analysis: {
                    title: "Leverage Losses Are Amplified",
                    shortTerm: "With 2:1 leverage, a 40% market decline means an 80% loss on the investor's actual capital. Math: ₹10L own + ₹10L borrowed = ₹20L portfolio. 40% decline → ₹12L. Still owe ₹10L. Left with ₹2L.",
                    longTerm: "At higher leverage (3:1, 5:1), a 40% decline can wipe out the entire capital and leave the investor owing money. There is no recovery to participate in — the capital is gone.",
                    why: "Leverage does not just increase gains. It multiplies losses disproportionately and can cause total, permanent capital destruction.",
                },
                chart: {
                    paths: [
                        { data: [100, 60, 72, 85, 100, 115, 132, 150, 170, 195, 220], color: "#1E4D3A", primary: false },
                        { data: [100, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20], color: "#7A7F87", primary: true },
                    ],
                    labels: [
                        { color: "#1E4D3A", text: "Unleveraged investor (holds)" },
                        { color: "#7A7F87", text: "Leveraged investor (forced out)" },
                    ],
                },
            },
            {
                label: "B",
                text: "They can ride it out and wait for recovery",
                analysis: {
                    title: "Margin Calls Remove the Choice to Wait",
                    shortTerm: "Unlike an unleveraged investor who can choose to hold, a margin call forces liquidation. The broker sells your assets at the current price — even if that price is the absolute bottom.",
                    longTerm: "Once force-liquidated, the investor has no remaining position to recover. The market recovers without them. The loss is permanent, and they may still owe money on the loan.",
                    why: "Leverage removes the investor's most powerful tool: time. Without the ability to wait, every downturn becomes a potential wipeout.",
                },
                chart: {
                    paths: [
                        { data: [100, 60, 72, 85, 100, 115, 132, 150, 170, 195, 220], color: "#1E4D3A", primary: false },
                        { data: [100, 20, 5, 5, 5, 5, 5, 5, 5, 5, 5], color: "#7A7F87", primary: true },
                    ],
                    labels: [
                        { color: "#1E4D3A", text: "Unleveraged (recovers)" },
                        { color: "#7A7F87", text: "Leveraged (forced liquidation)" },
                    ],
                },
            },
            {
                label: "C",
                text: "They should add more leverage to average down",
                analysis: {
                    title: "Adding Leverage During Decline Is Extremely Dangerous",
                    shortTerm: "More borrowed money into a falling market increases exposure and debt simultaneously. If the market falls further — which during crashes it often does — losses accelerate exponentially.",
                    longTerm: "A common pattern in major crashes: investors who doubled down on leverage were the ones who lost everything. Not most of it — everything. And often owed money beyond their initial investment.",
                    why: "Never add leverage to a losing leveraged position. This is how permanent, unrecoverable loss happens. Deleverage during stress — reduce exposure, preserve optionality.",
                },
                chart: {
                    paths: [
                        { data: [100, 60, 72, 85, 100, 115, 132, 150, 170, 195, 220], color: "#1E4D3A", primary: false },
                        { data: [100, 20, -15, -15, -15, -15, -15, -15, -15, -15, -15], color: "#7A7F87", primary: true },
                    ],
                    labels: [
                        { color: "#1E4D3A", text: "Unleveraged (recovers)" },
                        { color: "#7A7F87", text: "Double-down leverage (owes money)" },
                    ],
                },
            },
        ],
    },
];

export default function DecisionSimulatorPage() {
    const [currentScenario, setCurrentScenario] = useState(0);
    const [selectedOption, setSelectedOption] = useState(null);
    const [completedScenarios, setCompletedScenarios] = useState([]);

    const scenario = scenarios[currentScenario];
    const selected = selectedOption !== null ? scenario.options[selectedOption] : null;

    const handleSelect = (index) => {
        setSelectedOption(index);
        if (!completedScenarios.includes(currentScenario)) {
            setCompletedScenarios([...completedScenarios, currentScenario]);
        }
    };

    const handleNext = () => {
        if (currentScenario < scenarios.length - 1) {
            setCurrentScenario(currentScenario + 1);
            setSelectedOption(null);
        }
    };

    const handlePrev = () => {
        if (currentScenario > 0) {
            setCurrentScenario(currentScenario - 1);
            setSelectedOption(null);
        }
    };

    return (
        <div className="min-h-screen bg-[#F9F9F8] text-[#2B2F36] font-sans selection:bg-[#1E4D3A] selection:text-white pb-32">

            <main className="w-full max-w-[750px] mx-auto px-6 pt-24 md:pt-32">

                {/* Header */}
                <div className="mb-16">
                    <nav className="text-[13px] text-[#7A7F87] font-medium tracking-wide flex items-center gap-2 mb-6">
                        <Link href="/crashes/crash-mechanics" className="hover:text-[#1E4D3A] transition-colors">Crashes</Link>
                        <span>→</span>
                        <span className="text-[#2B2F36]">Decision Simulator</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#2B2F36] leading-[1.1]">
                        Crisis Decision Simulator
                    </h1>
                    <p className="mt-4 text-[17px] text-[#7A7F87] leading-relaxed">
                        Train structured thinking during market stress. Choose an action, study the trade-offs, and observe likely long-term outcomes based on historical patterns.
                    </p>
                </div>

                {/* Progress Indicator */}
                <div className="flex items-center gap-3 mb-10">
                    {scenarios.map((s, i) => (
                        <button
                            key={s.id}
                            onClick={() => { setCurrentScenario(i); setSelectedOption(null); }}
                            className={`flex items-center gap-2 px-4 py-2 rounded-[4px] text-[12px] font-bold uppercase tracking-wide transition-all duration-200 border ${currentScenario === i
                                    ? "bg-[#1E4D3A] text-white border-[#1E4D3A]"
                                    : completedScenarios.includes(i)
                                        ? "bg-white text-[#1E4D3A] border-[#1E4D3A]/30"
                                        : "bg-white text-[#7A7F87] border-[#E5E7EB]"
                                }`}
                        >
                            {completedScenarios.includes(i) && currentScenario !== i && (
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                            )}
                            {i + 1}
                        </button>
                    ))}
                </div>

                {/* Scenario */}
                <div className="space-y-8">
                    <h2 className="text-2xl font-bold text-[#2B2F36] tracking-tight">{scenario.title}</h2>

                    {/* Context */}
                    <div className="bg-white p-8 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                        <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-4">Market Context</h4>
                        <ul className="space-y-3">
                            {scenario.context.map((item, i) => (
                                <li key={i} className="flex items-start gap-3 text-[15px] text-[#4A4F56]">
                                    <span className="w-1.5 h-1.5 bg-[#7A7F87] rounded-full mt-2 shrink-0"></span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Question */}
                    <p className="text-[18px] font-bold text-[#2B2F36]">{scenario.question}</p>

                    {/* Options */}
                    <div className="space-y-3">
                        {scenario.options.map((opt, i) => (
                            <button
                                key={i}
                                onClick={() => handleSelect(i)}
                                className={`w-full text-left p-5 rounded-[8px] border transition-all duration-200 ${selectedOption === i
                                        ? "bg-[#1E4D3A] text-white border-[#1E4D3A]"
                                        : "bg-white border-[#E5E7EB]/60 hover:border-[#1E4D3A]/30 text-[#2B2F36]"
                                    }`}
                            >
                                <div className="flex items-center gap-4">
                                    <span className={`w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-bold shrink-0 transition-colors ${selectedOption === i
                                            ? "bg-white/20 text-white"
                                            : "bg-[#F2F3F4] text-[#2B2F36]"
                                        }`}>
                                        {opt.label}
                                    </span>
                                    <span className="text-[15px] font-medium">{opt.text}</span>
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* Analysis Panel + Chart */}
                    {selected && (
                        <div className="mt-8 space-y-6">
                            {/* Structured Outcome */}
                            <div className="bg-white p-8 rounded-[8px] border border-[#E5E7EB]/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                                <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-2">Analysis</h4>
                                <h3 className="text-xl font-bold text-[#2B2F36] mb-6">{selected.analysis.title}</h3>

                                <div className="space-y-5">
                                    <div>
                                        <h5 className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#7A7F87] mb-1">Short-Term Effect</h5>
                                        <p className="text-[15px] text-[#4A4F56] leading-[1.7]">{selected.analysis.shortTerm}</p>
                                    </div>
                                    <div>
                                        <h5 className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#7A7F87] mb-1">Long-Term Outcome</h5>
                                        <p className="text-[15px] text-[#4A4F56] leading-[1.7]">{selected.analysis.longTerm}</p>
                                    </div>
                                    <div className="p-4 bg-[#F2F3F4] rounded-[6px] border border-[#E5E7EB]/50">
                                        <h5 className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#7A7F87] mb-1">Why</h5>
                                        <p className="text-[14px] text-[#2B2F36] font-medium leading-relaxed">{selected.analysis.why}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Performance Chart */}
                            <div>
                                <h4 className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#7A7F87] mb-3">Likely Long-Term Performance (Based on Historical Patterns)</h4>
                                <PerformanceChart
                                    paths={selected.chart.paths}
                                    labels={selected.chart.labels}
                                    years={selected.chart.years || 10}
                                />
                                <p className="text-[12px] text-[#7A7F87] mt-3 text-center italic">
                                    Time horizon determines outcome more than short-term movement.
                                </p>
                            </div>

                            {/* Try other options */}
                            <p className="text-[13px] text-[#7A7F87] text-center italic">
                                Select a different option above to compare outcomes.
                            </p>
                        </div>
                    )}

                    {/* Scenario Navigation */}
                    <div className="flex items-center justify-between pt-8">
                        <button
                            onClick={handlePrev}
                            disabled={currentScenario === 0}
                            className={`text-[13px] font-medium transition-colors ${currentScenario === 0 ? "text-[#E5E7EB] cursor-not-allowed" : "text-[#7A7F87] hover:text-[#2B2F36]"
                                }`}
                        >
                            ← Previous Scenario
                        </button>
                        {currentScenario < scenarios.length - 1 ? (
                            <button
                                onClick={handleNext}
                                className="px-6 py-3 bg-[#1E4D3A] text-white text-[12px] font-bold tracking-wide uppercase hover:bg-[#16382b] transition-colors rounded-[4px]"
                            >
                                Next Scenario →
                            </button>
                        ) : (
                            <span className="text-[13px] text-[#7A7F87] italic">Final scenario</span>
                        )}
                    </div>
                </div>

                {/* Final Message */}
                <div className="bg-[#F2F3F4] p-8 rounded-[8px] border border-[#E5E7EB]/50 mt-16">
                    <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#7A7F87] mb-3">Final Principle</h4>
                    <p className="text-xl text-[#2B2F36] font-medium leading-relaxed">
                        "Structure determines survival.<br />
                        Time determines growth."
                    </p>
                    <p className="text-[14px] text-[#7A7F87] mt-3 leading-relaxed">
                        Build your structure before the crisis. Let time compound your discipline into results.
                    </p>
                </div>

                {/* Bottom Navigation */}
                <div className="mt-24 pt-10 border-t border-[#E5E7EB]/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <Link
                        href="/crashes/crash-mechanics"
                        className="text-[14px] font-medium text-[#7A7F87] hover:text-[#2B2F36] transition-colors order-2 md:order-1"
                    >
                        ← Back to Crash Mechanics
                    </Link>
                    
                </div>

            </main>
        </div>
    );
}
