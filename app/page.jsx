import { Header } from "../components/header"
import { HeroSection } from "../components/hero-section"
import { SearchSection } from "../components/search-section"
import { FeaturedCars } from "../components/featured-cars"
import { BrandCarousel } from "../components/brand-carousel"
import { StatsSection } from "../components/stats-section"
import { AICarFinder } from "../components/ai-car-finder"
import { TestimonialsSection } from "../components/testimonials-section"
import { BlogPreview } from "../components/blog-preview"
import { MobileAppSection } from "../components/mobile-app-section"
import { Footer } from "../components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <SearchSection />
      <FeaturedCars />
      <BrandCarousel />
      <StatsSection />
      <AICarFinder />
      <TestimonialsSection />
      <BlogPreview />
      <MobileAppSection />
      <Footer />
    </main>
  )
}
