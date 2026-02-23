"use client";

import { useState } from "react";
import { getCurrentSeller } from "@/lib/auth";
import { updateSeller } from "@/lib/mock-db";
import { Save, Building2, User, Mail, Phone, FileText, CheckCircle } from "lucide-react";

export default function SellerProfilePage() {
    const seller = getCurrentSeller();
    const [saved, setSaved] = useState(false);
    const [companyName, setCompanyName] = useState(seller?.companyName ?? "");
    const [contactName, setContactName] = useState(seller?.contactName ?? "");
    const [email, setEmail] = useState(seller?.email ?? "");
    const [phone, setPhone] = useState(seller?.phone ?? "");
    const [description, setDescription] = useState(seller?.description ?? "");
    const [logoUrl, setLogoUrl] = useState(seller?.logoUrl ?? "");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!seller) return;
        updateSeller(seller.id, { companyName, contactName, email, phone, description, logoUrl });
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <div className="p-8">
            <h1 className="font-montserrat font-bold text-3xl text-bark mb-2">Company Profile</h1>
            <p className="text-bark-light mb-8">Update your seller information visible to retailers. 🏢</p>

            <form onSubmit={handleSubmit} className="max-w-2xl space-y-6 p-6 rounded-2xl bg-white border border-warm-gray shadow-warm">
                {saved && (
                    <div className="flex items-center gap-2 p-3 rounded-lg bg-paw-teal/10 border border-paw-teal/30 text-paw-teal text-sm">
                        <CheckCircle className="w-4 h-4" /> Profile saved successfully!
                    </div>
                )}

                <div>
                    <label className="flex items-center gap-2 text-bark-light text-sm font-medium mb-2"><Building2 className="w-4 h-4" /> Company Name</label>
                    <input type="text" value={companyName} onChange={(e) => setCompanyName(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg bg-cream border border-warm-gray text-bark placeholder-bark-light/50 focus:outline-none focus:border-paw-coral transition-colors" placeholder="Your company name" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                        <label className="flex items-center gap-2 text-bark-light text-sm font-medium mb-2"><User className="w-4 h-4" /> Contact Name</label>
                        <input type="text" value={contactName} onChange={(e) => setContactName(e.target.value)}
                            className="w-full px-4 py-3 rounded-lg bg-cream border border-warm-gray text-bark placeholder-bark-light/50 focus:outline-none focus:border-paw-coral transition-colors" placeholder="Your full name" />
                    </div>
                    <div>
                        <label className="flex items-center gap-2 text-bark-light text-sm font-medium mb-2"><Mail className="w-4 h-4" /> Email</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 rounded-lg bg-cream border border-warm-gray text-bark placeholder-bark-light/50 focus:outline-none focus:border-paw-coral transition-colors" placeholder="you@company.com" />
                    </div>
                </div>
                <div>
                    <label className="flex items-center gap-2 text-bark-light text-sm font-medium mb-2"><Phone className="w-4 h-4" /> Phone</label>
                    <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg bg-cream border border-warm-gray text-bark placeholder-bark-light/50 focus:outline-none focus:border-paw-coral transition-colors" placeholder="+1 (555) 000-0000" />
                </div>
                <div>
                    <label className="flex items-center gap-2 text-bark-light text-sm font-medium mb-2"><FileText className="w-4 h-4" /> Business Description</label>
                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4}
                        className="w-full px-4 py-3 rounded-lg bg-cream border border-warm-gray text-bark placeholder-bark-light/50 focus:outline-none focus:border-paw-coral resize-none transition-colors" placeholder="Tell retailers about your AI pet products and company..." />
                </div>
                <div>
                    <label className="block text-bark-light text-sm font-medium mb-2">Logo URL</label>
                    <input type="url" value={logoUrl} onChange={(e) => setLogoUrl(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg bg-cream border border-warm-gray text-bark placeholder-bark-light/50 focus:outline-none focus:border-paw-coral transition-colors" placeholder="https://..." />
                </div>
                <button type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-paw-coral to-paw-pink text-white font-montserrat font-semibold hover:shadow-coral-glow transition-all">
                    <Save className="w-4 h-4" /> Save Profile
                </button>
            </form>
        </div>
    );
}
