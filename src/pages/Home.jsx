import HeroSection from "../components/HeroSection";
import ProductMarquee from "../components/ProductMarquee";
import FlavorSection from "../components/FlavorSection";
import FeaturedProducts from "../components/FeaturedProducts";
import StorySection from "../components/StorySection";
import FeaturesSection from "../components/FeaturesSection";
import EventsSection from "../components/EventsSection";
import TestimonialsSection from "../components/TestimonialsSection";
import CTASection from "../components/CTASection";
import FAQSection from "../components/FAQSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ProductMarquee />
      <FlavorSection />
      <FeaturedProducts />
      <StorySection />
      <FeaturesSection />
      <EventsSection />
      <TestimonialsSection />
      <CTASection />
      <FAQSection />
    </main>
  );
}
