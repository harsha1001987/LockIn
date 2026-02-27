"use client"; // This is required for event handlers like onSubmit

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";
import LoadingOverlay from "../components/LoadingOverlay";

export default function Login() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const startTime = Date.now();

        try {
            const { data, error: signInError } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (signInError) throw signInError;

            if (data.session) {
                const elapsedTime = Date.now() - startTime;
                const remainingTime = Math.max(0, 3000 - elapsedTime);

                setTimeout(() => {
                    router.push("/home"); // Redirect to the dashboard or home page after login
                }, remainingTime);
            }
        } catch (err) {
            setError(err.message || "An error occurred during log in.");
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-[#0B0D0E] font-sans selection:bg-[#1E4D3A] selection:text-white px-6">
            <LoadingOverlay isVisible={loading} />

            {/* Centered Authentication Container */}
            <div className="w-full max-w-[380px] flex flex-col items-center">

                {/* Minimal 'L' Logo Mark */}
                <Link href="/" className="mb-10 group">
                    <div className="relative w-8 h-8 bg-transparent border-[1.5px] border-[#F2F2F2] flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
                        <div className="absolute bottom-1.5 left-1.5 w-3.5 h-[1.5px] bg-[#F2F2F2]"></div>
                        <div className="absolute bottom-1.5 left-1.5 w-[1.5px] h-3.5 bg-[#F2F2F2]"></div>
                        <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-[#1E4D3A]"></div>
                    </div>
                </Link>

                {/* Header Text */}
                <div className="text-center mb-6 w-full">
                    <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#F2F2F2] mb-3">
                        Welcome Back.
                    </h1>
                    <p className="text-sm text-[#9A9A9A] font-normal">
                        Continue building financial intelligence.
                    </p>
                </div>

                {error && (
                    <div className="w-full mb-4 p-3 bg-red-900/30 border border-red-900 text-red-200 text-sm text-center">
                        {error}
                    </div>
                )}

                {/* Form */}
                <form className="w-full flex flex-col gap-5" onSubmit={handleLogin}>

                    {/* Email Field */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#9A9A9A] ml-1">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            placeholder="name@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-[#121416] border border-white/10 rounded-none px-4 py-3.5 text-[#F2F2F2] text-sm placeholder:text-[#F2F2F2]/20 focus:outline-none focus:border-[#1E4D3A] focus:shadow-[0_0_15px_rgba(30,77,58,0.15)] transition-all duration-300"
                            required
                        />
                    </div>

                    {/* Password Field */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="password" className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#9A9A9A] ml-1">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-[#121416] border border-white/10 rounded-none px-4 py-3.5 text-[#F2F2F2] text-sm placeholder:text-[#F2F2F2]/20 focus:outline-none focus:border-[#1E4D3A] focus:shadow-[0_0_15px_rgba(30,77,58,0.15)] transition-all duration-300"
                            required
                        />
                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full mt-4 px-10 py-4 bg-[#1E4D3A] text-[#F2F2F2] font-bold text-[11px] tracking-[0.2em] uppercase transition-all duration-300 hover:bg-[#256149] hover:-translate-y-[1px] active:translate-y-[1px] rounded-none border border-transparent hover:border-[#256149] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>

                {/* Footer Links */}
                <div className="w-full flex flex-col items-center mt-8 gap-6">
                    <Link
                        href="/forgot-password"
                        className="text-[11px] text-[#9A9A9A] hover:text-[#F2F2F2] transition-colors duration-300"
                    >
                        Forgot password?
                    </Link>

                    <div className="h-[1px] w-12 bg-white/10"></div>

                    <p className="text-[11px] text-[#9A9A9A]">
                        Don&apos;t have an account?{" "}
                        <Link
                            href="/signup"
                            className="text-[#1E4D3A] font-bold hover:text-[#256149] transition-colors duration-300 ml-1"
                        >
                            Sign up
                        </Link>
                    </p>
                </div>

            </div>
        </div>
    );
}