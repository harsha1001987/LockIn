"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";
import LoadingOverlay from "../components/LoadingOverlay";

export default function SignUp() {
    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);

    const handleSignUp = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccess(null);

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            setLoading(false);
            return;
        }

        const startTime = Date.now();

        try {
            const { data, error: signUpError } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: {
                        full_name: name,
                    },
                },
            });

            if (signUpError) throw signUpError;

            // Supabase typically requires email confirmation by default.
            // If it's disabled, data.session will exist, and we can redirect.
            if (data.session) {
                const elapsedTime = Date.now() - startTime;
                const remainingTime = Math.max(0, 3000 - elapsedTime);

                setTimeout(() => {
                    router.push("/dashboard"); // Or wherever you want them to go after login
                }, remainingTime);
            } else {
                const elapsedTime = Date.now() - startTime;
                const remainingTime = Math.max(0, 3000 - elapsedTime);

                setTimeout(() => {
                    setSuccess("Registration successful! Please check your email to confirm your account.");
                    setLoading(false);
                }, remainingTime);
            }
        } catch (err) {
            setError(err.message || "An error occurred during sign up.");
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-[#0B0D0E] font-sans selection:bg-[#1E4D3A] selection:text-white px-6 py-12">
            <LoadingOverlay isVisible={loading} />

            {/* Centered Authentication Container */}
            <div className="w-full max-w-[380px] flex flex-col items-center">

                {/* Minimal 'L' Logo Mark - Identical to Login */}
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
                        Create Your Account.
                    </h1>
                    <p className="text-sm text-[#9A9A9A] font-normal">
                        Start building disciplined financial knowledge.
                    </p>
                </div>

                {error && (
                    <div className="w-full mb-4 p-3 bg-red-900/30 border border-red-900 text-red-200 text-sm text-center">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="w-full mb-4 p-3 bg-green-900/30 border border-green-900 text-green-200 text-sm text-center">
                        {success}
                    </div>
                )}

                {/* Form */}
                <form className="w-full flex flex-col gap-5" onSubmit={handleSignUp}>

                    {/* Full Name Field */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#9A9A9A] ml-1">
                            Full Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            placeholder="John Doe"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-[#121416] border border-white/10 rounded-none px-4 py-3.5 text-[#F2F2F2] text-sm placeholder:text-[#F2F2F2]/20 focus:outline-none focus:border-[#1E4D3A] focus:shadow-[0_0_15px_rgba(30,77,58,0.15)] transition-all duration-300"
                            required
                        />
                    </div>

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
                        <p className="text-[10px] text-[#9A9A9A]/70 ml-1 mt-0.5">
                            Must be at least 8 characters long.
                        </p>
                    </div>

                    {/* Confirm Password Field */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="confirm-password" className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#9A9A9A] ml-1">
                            Confirm Password
                        </label>
                        <input
                            type="password"
                            id="confirm-password"
                            placeholder="••••••••"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full bg-[#121416] border border-white/10 rounded-none px-4 py-3.5 text-[#F2F2F2] text-sm placeholder:text-[#F2F2F2]/20 focus:outline-none focus:border-[#1E4D3A] focus:shadow-[0_0_15px_rgba(30,77,58,0.15)] transition-all duration-300"
                            required
                        />
                    </div>

                    {/* Create Account Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full mt-4 px-10 py-4 bg-[#1E4D3A] text-[#F2F2F2] font-bold text-[11px] tracking-[0.2em] uppercase transition-all duration-300 hover:bg-[#256149] hover:-translate-y-[1px] active:translate-y-[1px] rounded-none border border-transparent hover:border-[#256149] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? "Creating..." : "Create Account"}
                    </button>
                </form>

                {/* Footer Link */}
                <div className="w-full flex flex-col items-center mt-8 gap-6">
                    <div className="h-[1px] w-12 bg-white/10"></div>

                    <p className="text-[11px] text-[#9A9A9A]">
                        Already have an account?{" "}
                        <Link
                            href="/login"
                            className="text-[#1E4D3A] font-bold hover:text-[#256149] transition-colors duration-300 ml-1"
                        >
                            Login
                        </Link>
                    </p>
                </div>

            </div>
        </div>
    );
}