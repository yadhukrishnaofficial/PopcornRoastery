import CareersCtaSection from "../components/story/CareersCtaSection";
import CultureSection from "../components/story/CultureSection";
import FounderSection from "../components/story/FounderSection";
import LocationMapSection from "../components/story/LocationMapSection";
import MissionVisionCards from "../components/story/MissionVisionCards";
import StoryHero from "../components/story/StoryHero";
import TeamSection from "../components/story/TeamSection";

export default function OurStory() {
  return (
    <div className="bg-[#FCF9F3] min-h-screen selection:bg-[#DBA84E]/30">
      <StoryHero />
      <FounderSection />
      <MissionVisionCards />
      <TeamSection />
      <CultureSection />
      <LocationMapSection />
      <CareersCtaSection />
    </div>
  );
}
