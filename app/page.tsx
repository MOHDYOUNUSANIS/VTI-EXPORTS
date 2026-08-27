import { Navbar } from "@/components/navbar"
import { MarqueeBanner } from "@/components/marquee-banner"
import { HeroSection } from "@/components/hero-section"
import { CollectionsSection } from "@/components/collections-section"
import { BrandStory } from "@/components/brand-story"
import { TannerySection } from "@/components/tannery-section"
import { CertificatesSection } from "@/components/certificates-section"
import { EditorialSection } from "@/components/editorial-section"
import { NewsletterSection } from "@/components/newsletter-section"
import { MapSection } from "@/components/map-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main className="relative bg-[#fafaf9] overflow-hidden">
      {/* Global Minimal Leather Grain Texture */}
      <div className="absolute inset-0 bg-grain opacity-[0.025] pointer-events-none z-30 mix-blend-overlay" />
      
      {/* Floating Minimalist Leather Hide Outlines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[12%] right-[-15%] w-[650px] h-[650px] opacity-[0.025] text-stone-900">
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.4" className="w-full h-full">
            <path d="M 50,5 C 65,5 80,15 90,30 C 95,45 85,55 90,70 C 85,85 75,95 50,95 C 25,95 15,85 10,70 C 15,55 5,45 10,30 C 20,15 35,5 50,5 Z" />
          </svg>
        </div>
        <div className="absolute top-[38%] left-[-20%] w-[850px] h-[850px] opacity-[0.02] text-stone-900 rotate-45">
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.3" className="w-full h-full">
            <path d="M 50,5 C 65,5 80,15 90,30 C 95,45 85,55 90,70 C 85,85 75,95 50,95 C 25,95 15,85 10,70 C 15,55 5,45 10,30 C 20,15 35,5 50,5 Z" />
          </svg>
        </div>
        <div className="absolute top-[68%] right-[-15%] w-[750px] h-[750px] opacity-[0.025] text-stone-900 -rotate-12">
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.4" className="w-full h-full">
            <path d="M 50,5 C 65,5 80,15 90,30 C 95,45 85,55 90,70 C 85,85 75,95 50,95 C 25,95 15,85 10,70 C 15,55 5,45 10,30 C 20,15 35,5 50,5 Z" />
          </svg>
        </div>
      </div>

      <Navbar />
      <HeroSection />
      <MarqueeBanner />
      <CollectionsSection />
      <BrandStory />
      <TannerySection />
      <CertificatesSection />
      <EditorialSection />
      <NewsletterSection />
      <MapSection />
      <Footer />
    </main>
  )
}
