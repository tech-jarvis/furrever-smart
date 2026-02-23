import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/landing/Footer";
import { Check, PawPrint, Sparkles, Zap, Crown } from "lucide-react";

const tiers = [
    {
        name: "Starter",
        price: "Free",
        period: "",
        description: "Perfect for getting started with your first AI pet products.",
        icon: PawPrint,
        gradient: "from-paw-teal to-paw-teal",
        iconBg: "bg-paw-teal/10",
        iconColor: "text-paw-teal",
        features: ["Up to 10 product listings", "Basic analytics dashboard", "Standard catalog placement", "Email support", "Bulk quote requests"],
        cta: "Get Started Free",
        href: "/signup",
        featured: false,
    },
    {
        name: "Growth",
        price: "$49",
        period: "/month",
        description: "For growing sellers who need unlimited listings and priority visibility.",
        icon: Zap,
        gradient: "from-paw-coral to-paw-pink",
        iconBg: "bg-paw-coral/10",
        iconColor: "text-paw-coral",
        features: ["Unlimited product listings", "Advanced analytics & reports", "Priority catalog placement", "AI-assisted listing optimization", "Priority email & chat support", "Verified seller badge", "Custom wholesale tiers", "Fulfillment network access"],
        cta: "Start Growth Plan",
        href: "/signup",
        featured: true,
    },
    {
        name: "Enterprise",
        price: "Custom",
        period: "",
        description: "For high-volume sellers needing dedicated support and API access.",
        icon: Crown,
        gradient: "from-paw-purple to-paw-purple",
        iconBg: "bg-paw-purple/10",
        iconColor: "text-paw-purple",
        features: ["Everything in Growth", "Dedicated account manager", "API access & integrations", "Custom branding on listings", "Premium catalog placement", "White-glove onboarding", "Volume fulfillment discounts", "SLA-backed support"],
        cta: "Contact Sales",
        href: "/signup",
        featured: false,
    },
];

export default function PricingPage() {
    return (
        <main className="min-h-screen bg-cream">
            <Navbar />
            <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-paw-coral/10 border border-paw-coral/25 mb-6">
                            <Sparkles className="w-4 h-4 text-paw-coral" />
                            <span className="text-paw-coral text-sm font-medium">Simple, transparent pricing</span>
                        </div>
                        <h1 className="font-montserrat font-bold text-4xl sm:text-5xl text-bark mb-4">Choose your seller plan 🐾</h1>
                        <p className="text-bark-light text-lg max-w-2xl mx-auto">
                            Start free and scale as your AI pet accessories business grows. No hidden fees, no commission on sales.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {tiers.map((tier) => (
                            <div key={tier.name}
                                className={`relative p-8 rounded-2xl border transition-all ${tier.featured
                                        ? "bg-white border-paw-coral/40 shadow-warm-lg scale-[1.02]"
                                        : "bg-white border-warm-gray hover:shadow-warm"
                                    }`}>
                                {tier.featured && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-paw-coral to-paw-pink text-white text-xs font-bold">
                                        Most Popular
                                    </div>
                                )}
                                <div className={`w-12 h-12 rounded-xl ${tier.iconBg} flex items-center justify-center mb-4`}>
                                    <tier.icon className={`w-6 h-6 ${tier.iconColor}`} />
                                </div>
                                <h3 className="font-montserrat font-bold text-xl text-bark mb-1">{tier.name}</h3>
                                <p className="text-bark-light text-sm mb-4">{tier.description}</p>
                                <div className="mb-6">
                                    <span className="font-montserrat font-bold text-4xl text-bark">{tier.price}</span>
                                    {tier.period && <span className="text-bark-light text-sm">{tier.period}</span>}
                                </div>
                                <Link href={tier.href}
                                    className={`block w-full text-center py-3 rounded-full font-montserrat font-semibold transition-all ${tier.featured
                                            ? "bg-gradient-to-r from-paw-coral to-paw-pink text-white hover:shadow-coral-glow"
                                            : "border-2 border-warm-gray text-bark-light hover:border-paw-coral hover:text-paw-coral"
                                        }`}>
                                    {tier.cta}
                                </Link>
                                <div className="mt-6 pt-6 border-t border-warm-gray">
                                    <ul className="space-y-3">
                                        {tier.features.map((feature) => (
                                            <li key={feature} className="flex items-start gap-2 text-sm text-bark-light">
                                                <Check className="w-4 h-4 text-paw-teal shrink-0 mt-0.5" /> {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <p className="text-bark-light/60 text-sm">
                            All plans include access to the B2B marketplace, bulk quote system, and seller analytics. No commission on sales — ever. 🎉
                        </p>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
