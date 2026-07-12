import AboutHero from "../components/aabout/AboutHero";
import JourneySection from "../components/aabout/JourneySection";
import PrinciplesSection from "../components/aabout/PrinciplesSection";
import CareersCtaSection from "../components/story/CareersCtaSection";

export default function AboutUsPage() {
  return (
    <div className="bg-[#FCF9F3] min-h-screen selection:bg-[#DBA84E]/30">
      <AboutHero />
      <JourneySection />
      <PrinciplesSection />
      <CareersCtaSection />
    </div>
  );
}
