import EventsSection from "../components/EventsSection";
import CTASection from "../components/CTASection";
import FAQSection from "../components/FAQSection";

export default function Events() {
  return (
    <main className="pt-24">
      <section className="bg-white px-6 py-12 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-[linear-gradient(135deg,#eef6f0,#d9efe0)] px-6 py-14 sm:px-10 lg:px-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-emerald-700">
            Events and gifting
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-black tracking-tight text-slate-950 md:text-6xl">
            Create the snack moment people remember.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 md:text-base">
            We support birthdays, school functions, private celebrations, and corporate experiences with flexible packaging and polished presentation.
          </p>
        </div>
      </section>

      <EventsSection />
      <FAQSection />
      <CTASection />
    </main>
  );
}
