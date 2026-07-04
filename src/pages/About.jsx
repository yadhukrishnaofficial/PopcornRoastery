import StorySection from "../components/StorySection";
import FeaturesSection from "../components/FeaturesSection";
import TestimonialsSection from "../components/TestimonialsSection";
import CTASection from "../components/CTASection";

export default function About() {
  return (
    <main className="pt-24">
      <section className="bg-white px-6 py-12 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] border border-slate-200 bg-[#f8f5ee] px-6 py-14 sm:px-10 lg:px-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-amber-700">
            Our story
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-black tracking-tight text-slate-950 md:text-6xl">
            Built to make everyday snacks feel memorable.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 md:text-base">
            Popcorn Roastery blends playful flavour ideas with luxury presentation so every box feels like a small celebration.
          </p>
        </div>
      </section>

      <StorySection />
      <FeaturesSection />
      <TestimonialsSection />
      <CTASection />
    </main>
  );
}
