import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import TechnicalSpecs from "@/components/landing/TechnicalSpecs";

/**
 * Landing Page - Furrever Smart
 * Hero section + Technical Specifications grid
 */
export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <TechnicalSpecs />
      {/* Footer */}
      <footer className="py-8 px-4 border-t border-slate-700/50">
        <div className="max-w-6xl mx-auto text-center text-slate-500 text-sm">
          © {new Date().getFullYear()} Furrever Smart. Enterprise AI Pet
          Accessories.
        </div>
      </footer>
    </main>
  );
}
