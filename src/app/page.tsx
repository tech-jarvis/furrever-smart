import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import TrustStats from "@/components/landing/TrustStats";
import FeaturesGrid from "@/components/landing/FeaturesGrid";
import HowItWorks from "@/components/landing/HowItWorks";
import PlatformBenefits from "@/components/landing/PlatformBenefits";
import SupportSection from "@/components/landing/SupportSection";
import Testimonials from "@/components/landing/Testimonials";
import StepsSection from "@/components/landing/StepsSection";
import DownloadGuideBanner from "@/components/landing/DownloadGuideBanner";
import FAQ from "@/components/landing/FAQ";
import CTABanner from "@/components/landing/CTABanner";
import Footer from "@/components/landing/Footer";

/**
 * Landing Page – Zendrop-style dropshipping for pet sellers.
 * Hero, trust stats, features, how it works, benefits, support, testimonials, steps, guide, FAQ, CTA, footer.
 */
export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <TrustStats />
      <FeaturesGrid />
      <HowItWorks />
      <PlatformBenefits />
      <SupportSection />
      <Testimonials />
      <StepsSection />
      <DownloadGuideBanner />
      <FAQ />
      <CTABanner />
      <Footer />
    </main>
  );
}
