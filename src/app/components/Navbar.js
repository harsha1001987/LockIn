"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation"; // 1. Import usePathname
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
    const pathname = usePathname(); // 2. Get the current URL
    
    const [scrolled, setScrolled] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const dropdownTimeout = useRef(null);

    // 3. Define the routes where the Navbar should NOT render
    const hiddenRoutes = ["/", "/learn-more", "/login", "/signup"];

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            setScrolled(scrollY > 60);

            // Scroll progress calculation
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            if (docHeight > 0) {
                setScrollProgress(Math.min((scrollY / docHeight) * 100, 100));
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleMouseEnter = (menu) => {
        if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
        setActiveDropdown(menu);
    };

    const handleMouseLeave = () => {
        dropdownTimeout.current = setTimeout(() => setActiveDropdown(null), 120);
    };

    // 4. If the current URL is in the hidden list, don't render anything
    if (hiddenRoutes.includes(pathname)) {
        return null;
    }

    const navItems = [
        {
            title: "Stocks",
            menuKey: "stocks",
            items: [
                { label: "Stocks Overview", href: "/stocks/overview" },
                { label: "Market Fundamentals", href: "/stocks/fundamentals" },
                { label: "Company Analysis", href: "/stocks/valuation" },
                { label: "Valuation & Psychology", href: "/stocks/risk" },
            ],
        },
        {
            title: "Personal Finance",
            menuKey: "finance",
            items: [
                { label: "Finance Overview", href: "/finance/overview" },
                { label: "Financial Foundations", href: "/finance/foundations" },
                { label: "Budgeting & Saving", href: "/finance/budgeting" },
                { label: "Debt & Planning", href: "/finance/planning" },
            ],
        },
        {
            title: "Discipline",
            menuKey: "discipline",
            items: [
                { label: "Discipline Overview", href: "/discipline/overview" },
                { label: "Emotional Control", href: "/discipline/emotional-control" },
                { label: "Decision Systems", href: "/discipline/decision-making" },
                { label: "Long-Term Thinking", href: "/discipline/long-term" },
            ],
        },
        {
            title: "Crashes",
            menuKey: "crashes",
            items: [
                { label: "Crash Mechanics", href: "/crashes/crash-mechanics" },
                { label: "Decision Simulator", href: "/crashes/decision-simulator" },
            ],
        },
    ];

    return (
        <>
            {/* Scroll Progress Bar */}
            <div
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: `${scrollProgress}%`,
                    height: "2px",
                    background: "#C4A35A",
                    zIndex: 100,
                    transition: "width 80ms linear",
                }}
            />

            {/* Navbar */}
            <nav
                style={{
                    position: "sticky",
                    top: 0,
                    zIndex: 50,
                    width: "100%",
                    height: "56px",
                    background: scrolled ? "rgba(210, 190, 145, 0.92)" : "#FFFFFF",
                    borderBottom: scrolled ? "none" : "1px solid rgba(229, 231, 235, 0.6)",
                    boxShadow: scrolled
                        ? "0 1px 12px rgba(196, 163, 90, 0.10)"
                        : "0 1px 4px rgba(0,0,0,0.02)",
                    transition: "background 300ms ease, box-shadow 300ms ease, border-bottom 300ms ease",
                    backdropFilter: scrolled ? "blur(8px)" : "none",
                }}
            >
                <div
                    style={{
                        maxWidth: "1200px",
                        margin: "0 auto",
                        padding: "0 24px",
                        height: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >
                    {/* Logo & Wordmark */}
                    <Link href="/home" style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none" }}>
                        <div
                            style={{
                                position: "relative",
                                width: "22px",
                                height: "22px",
                                border: "1.5px solid #2B2F36",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                transition: "transform 500ms ease",
                            }}
                        >
                            <div style={{ position: "absolute", bottom: "3px", left: "3px", width: "9px", height: "1.5px", background: "#2B2F36" }} />
                            <div style={{ position: "absolute", bottom: "3px", left: "3px", width: "1.5px", height: "9px", background: "#2B2F36" }} />
                            <div style={{ position: "absolute", top: "2px", right: "2px", width: "4px", height: "4px", background: "#1E4D3A" }} />
                        </div>
                        <span
                            style={{
                                fontSize: "16px",
                                fontWeight: 700,
                                letterSpacing: "-0.02em",
                                color: "#2B2F36",
                            }}
                        >
                            LockIn
                        </span>
                    </Link>

                    {/* Nav Items */}
                    <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
                        {navItems.map((nav) => (
                            <div
                                key={nav.menuKey}
                                style={{ position: "relative" }}
                                onMouseEnter={() => handleMouseEnter(nav.menuKey)}
                                onMouseLeave={handleMouseLeave}
                            >
                                <button
                                    style={{
                                        background: "none",
                                        border: "none",
                                        cursor: "pointer",
                                        fontSize: "13px",
                                        fontWeight: 500,
                                        color: "#2B2F36",
                                        padding: "8px 0",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "4px",
                                        position: "relative",
                                        fontFamily: "inherit",
                                    }}
                                >
                                    <span className="nav-link-text">{nav.title}</span>
                                    <svg
                                        width="10"
                                        height="10"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        style={{
                                            transition: "transform 200ms ease",
                                            transform: activeDropdown === nav.menuKey ? "rotate(180deg)" : "rotate(0)",
                                        }}
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>

                                {/* Dropdown Panel */}
                                <AnimatePresence>
                                    {activeDropdown === nav.menuKey && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 8 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 8 }}
                                            transition={{ duration: 0.18 }}
                                            style={{
                                                position: "absolute",
                                                top: "100%",
                                                left: "-8px",
                                                marginTop: "4px",
                                                width: "220px",
                                                background: "#FFFFFF",
                                                border: "1px solid rgba(229, 231, 235, 0.8)",
                                                boxShadow: "0 8px 32px -8px rgba(0,0,0,0.08)",
                                                borderRadius: "6px",
                                                padding: "6px 0",
                                                zIndex: 60,
                                            }}
                                        >
                                            {nav.items.map((item, idx) => (
                                                <Link
                                                    key={idx}
                                                    href={item.href}
                                                    className="navbar-dropdown-link"
                                                    style={{
                                                        display: "block",
                                                        padding: "10px 18px",
                                                        fontSize: "13px",
                                                        color: "#2B2F36",
                                                        textDecoration: "none",
                                                        transition: "color 150ms ease",
                                                    }}
                                                >
                                                    {item.label}
                                                </Link>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </div>
            </nav>

            {/* Navbar Styles */}
            <style jsx global>{`
                .nav-link-text {
                    position: relative;
                    display: inline-block;
                }
                .nav-link-text::after {
                    content: '';
                    position: absolute;
                    left: 0;
                    bottom: -2px;
                    width: 0;
                    height: 1.5px;
                    background: #1E4D3A;
                    transition: width 150ms ease;
                }
                button:hover .nav-link-text::after {
                    width: 100%;
                }
                .navbar-dropdown-link:hover {
                    color: #1E4D3A !important;
                    background: rgba(30, 77, 58, 0.03);
                }
            `}</style>
        </>
    );
}