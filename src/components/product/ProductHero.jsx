import { motion } from "framer-motion";
import heroBg from "../../assets/hero-bg.png";

export default function ProductHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#EAA83A]/40 via-[#F3CE6C]/20 to-[#FCF9F3] px-6 py-28 text-center font-['Inter'] lg:px-8 lg:py-36">
      {/* Soft color-blurred organic blobs matching the visual layout */}
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.18)_0%,rgba(255,255,255,0.03)_35%,rgba(255,191,0,0.1)_100%)]" />
      <img
        src={heroBg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover mix-blend-multiply opacity-90"
      />
      <div className="relative z-10 mx-auto max-w-3xl">
        <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#0A0F14]/60 leading-5">
          The Catalog
        </p>
        <h1 className="mt-4 font-['Montserrat'] text-4xl sm:text-5xl lg:text-[56px] font-black tracking-tight text-[#0A0F14] leading-[1.1]">
          A collection made <br /> to savour.
        </h1>
        <p className="mt-6 text-sm sm:text-base font-normal text-slate-700 max-w-xl mx-auto leading-6">
          Explore the flavors that make Popcorn Roastery a household favorite. Visit a store to
          taste — or reach out for events and bulk inquiries.
        </p>
      </div>
    </section>
  );
}
