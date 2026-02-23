"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { PawPrint, Mail, Lock, ArrowRight, AlertCircle } from "lucide-react";
import { login } from "@/lib/auth";
import Navbar from "@/components/layout/Navbar";

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password) { setError("Please enter your email and password."); return; }
        const seller = login(email);
        if (!seller) { setError("No seller account found with that email. Try: ava@neurotail.com"); return; }
        router.push("/seller");
    };

    return (
        <main className="min-h-screen bg-cream">
            <Navbar />
            <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-md mx-auto">
                    <div className="text-center mb-10">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-paw-coral to-paw-pink flex items-center justify-center mx-auto mb-6">
                            <PawPrint className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="font-montserrat font-bold text-3xl text-bark mb-3">Welcome back 👋</h1>
                        <p className="text-bark-light">Log in to your seller dashboard</p>
                    </div>

                    <form onSubmit={handleSubmit} className="p-8 rounded-2xl bg-white border border-warm-gray shadow-warm space-y-5">
                        {error && (
                            <div className="flex items-start gap-2 p-3 rounded-lg bg-paw-coral/10 border border-paw-coral/30 text-paw-coral text-sm">
                                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" /> {error}
                            </div>
                        )}

                        <div>
                            <label className="flex items-center gap-2 text-bark-light text-sm font-medium mb-2"><Mail className="w-4 h-4" /> Email</label>
                            <input type="email" value={email} onChange={(e) => { setEmail(e.target.value); setError(""); }}
                                className="w-full px-4 py-3 rounded-lg bg-cream border border-warm-gray text-bark placeholder-bark-light/50 focus:outline-none focus:border-paw-coral transition-colors"
                                placeholder="you@company.com" required />
                        </div>

                        <div>
                            <label className="flex items-center gap-2 text-bark-light text-sm font-medium mb-2"><Lock className="w-4 h-4" /> Password</label>
                            <input type="password" value={password} onChange={(e) => { setPassword(e.target.value); setError(""); }}
                                className="w-full px-4 py-3 rounded-lg bg-cream border border-warm-gray text-bark placeholder-bark-light/50 focus:outline-none focus:border-paw-coral transition-colors"
                                placeholder="Enter your password" required />
                        </div>

                        <button type="submit"
                            className="w-full flex items-center justify-center gap-2 py-4 rounded-full bg-gradient-to-r from-paw-coral to-paw-pink text-white font-montserrat font-bold text-lg hover:shadow-coral-glow transition-all">
                            Log In <ArrowRight className="w-5 h-5" />
                        </button>

                        <p className="text-center text-bark-light text-sm">
                            Don&apos;t have an account?{" "}
                            <Link href="/signup" className="text-paw-coral hover:underline font-medium">Sign up</Link>
                        </p>

                        <div className="p-3 rounded-lg bg-paw-teal/10 border border-paw-teal/30">
                            <p className="text-paw-teal text-xs text-center">
                                <strong>Demo:</strong> Try{" "}
                                <code className="bg-cream px-1.5 py-0.5 rounded text-bark">ava@neurotail.com</code>,{" "}
                                <code className="bg-cream px-1.5 py-0.5 rounded text-bark">marco@pawbotics.io</code>, or{" "}
                                <code className="bg-cream px-1.5 py-0.5 rounded text-bark">lina@aquapet.co</code>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </main>
    );
}
