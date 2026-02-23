"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { PawPrint, Building2, User, Mail, Lock, Phone, FileText, ArrowRight } from "lucide-react";
import { signup } from "@/lib/auth";
import Navbar from "@/components/layout/Navbar";

export default function SignupPage() {
    const router = useRouter();
    const [form, setForm] = useState({
        companyName: "",
        contactName: "",
        email: "",
        password: "",
        phone: "",
        description: "",
    });
    const [error, setError] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.companyName || !form.contactName || !form.email || !form.password) {
            setError("Please fill in all required fields.");
            return;
        }
        signup({
            companyName: form.companyName,
            contactName: form.contactName,
            email: form.email,
            phone: form.phone,
            logoUrl: "",
            description: form.description,
        });
        router.push("/seller");
    };

    const update = (field: string, value: string) => {
        setError("");
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    return (
        <main className="min-h-screen bg-cream">
            <Navbar />
            <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-lg mx-auto">
                    <div className="text-center mb-10">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-paw-coral to-paw-pink flex items-center justify-center mx-auto mb-6">
                            <PawPrint className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="font-montserrat font-bold text-3xl sm:text-4xl text-bark mb-3">
                            Start selling on{" "}
                            <span className="bg-gradient-to-r from-paw-coral to-paw-purple bg-clip-text text-transparent">
                                Furrever Smart
                            </span>
                        </h1>
                        <p className="text-bark-light">
                            Create your seller account and list AI-powered pet products today. 🐾
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="p-8 rounded-2xl bg-white border border-warm-gray shadow-warm space-y-5">
                        {error && (
                            <div className="p-3 rounded-lg bg-paw-coral/10 border border-paw-coral/30 text-paw-coral text-sm">
                                {error}
                            </div>
                        )}

                        <div>
                            <label className="flex items-center gap-2 text-bark-light text-sm font-medium mb-2">
                                <Building2 className="w-4 h-4" /> Company Name *
                            </label>
                            <input type="text" value={form.companyName} onChange={(e) => update("companyName", e.target.value)}
                                className="w-full px-4 py-3 rounded-lg bg-cream border border-warm-gray text-bark placeholder-bark-light/50 focus:outline-none focus:border-paw-coral transition-colors"
                                placeholder="e.g. NeuroTail Labs" required />
                        </div>

                        <div>
                            <label className="flex items-center gap-2 text-bark-light text-sm font-medium mb-2">
                                <User className="w-4 h-4" /> Contact Name *
                            </label>
                            <input type="text" value={form.contactName} onChange={(e) => update("contactName", e.target.value)}
                                className="w-full px-4 py-3 rounded-lg bg-cream border border-warm-gray text-bark placeholder-bark-light/50 focus:outline-none focus:border-paw-coral transition-colors"
                                placeholder="Your full name" required />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                                <label className="flex items-center gap-2 text-bark-light text-sm font-medium mb-2">
                                    <Mail className="w-4 h-4" /> Work Email *
                                </label>
                                <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)}
                                    className="w-full px-4 py-3 rounded-lg bg-cream border border-warm-gray text-bark placeholder-bark-light/50 focus:outline-none focus:border-paw-coral transition-colors"
                                    placeholder="you@company.com" required />
                            </div>
                            <div>
                                <label className="flex items-center gap-2 text-bark-light text-sm font-medium mb-2">
                                    <Phone className="w-4 h-4" /> Phone
                                </label>
                                <input type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)}
                                    className="w-full px-4 py-3 rounded-lg bg-cream border border-warm-gray text-bark placeholder-bark-light/50 focus:outline-none focus:border-paw-coral transition-colors"
                                    placeholder="+1 (555) 000-0000" />
                            </div>
                        </div>

                        <div>
                            <label className="flex items-center gap-2 text-bark-light text-sm font-medium mb-2">
                                <Lock className="w-4 h-4" /> Password *
                            </label>
                            <input type="password" value={form.password} onChange={(e) => update("password", e.target.value)}
                                className="w-full px-4 py-3 rounded-lg bg-cream border border-warm-gray text-bark placeholder-bark-light/50 focus:outline-none focus:border-paw-coral transition-colors"
                                placeholder="Create a strong password" required />
                        </div>

                        <div>
                            <label className="flex items-center gap-2 text-bark-light text-sm font-medium mb-2">
                                <FileText className="w-4 h-4" /> Business Description
                            </label>
                            <textarea value={form.description} onChange={(e) => update("description", e.target.value)} rows={3}
                                className="w-full px-4 py-3 rounded-lg bg-cream border border-warm-gray text-bark placeholder-bark-light/50 focus:outline-none focus:border-paw-coral resize-none transition-colors"
                                placeholder="Tell retailers about your AI pet products..." />
                        </div>

                        <button type="submit"
                            className="w-full flex items-center justify-center gap-2 py-4 rounded-full bg-gradient-to-r from-paw-coral to-paw-pink text-white font-montserrat font-bold text-lg hover:shadow-coral-glow transition-all">
                            Create Seller Account <ArrowRight className="w-5 h-5" />
                        </button>

                        <p className="text-center text-bark-light text-sm">
                            Already have an account?{" "}
                            <Link href="/login" className="text-paw-coral hover:underline font-medium">Log in</Link>
                        </p>
                    </form>
                </div>
            </div>
        </main>
    );
}
