import { motion } from "framer-motion";
import heroBg from "../../assets/hero-bg.png";
export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#EAA83A]/50 via-[#F3CE6C]/20 to-[#FCF9F3] px-6 py-20 font-['Inter'] lg:px-12 lg:py-28">
      {/* Visual background blurred organic spot elements */}
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.18)_0%,rgba(255,255,255,0.03)_35%,rgba(255,191,0,0.1)_100%)]" />
      <img
        src={heroBg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover mix-blend-multiply opacity-90"
      />
      <div className="mx-auto max-w-7xl relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Messaging Copy block */}
        <div className="lg:col-span-6 space-y-6">
          <h1 className="font-['Montserrat'] text-4xl sm:text-5xl lg:text-[56px] font-black tracking-tight text-[#0A0F14] leading-[1.1]">
            A brand that makes every handful memorable
          </h1>
          <p className="text-sm sm:text-base font-normal text-slate-700 max-w-lg leading-7">
            Popcorn Roastery was created to turn a simple snack into a premium experience bright in
            personality, thoughtful in craft, and designed to leave people smiling from the first
            pop to the last.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <motion.button
              whileTap={{ scale: 0.97 }}
              className="rounded-full bg-[#0F223D] hover:bg-[#0A1629] text-white px-6 py-3 text-xs font-bold transition-colors duration-200"
            >
              Discover Our Story
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.97 }}
              className="rounded-full bg-white hover:bg-gray-50 border border-[#F0E5D1] text-slate-800 px-6 py-3 text-xs font-bold transition-colors duration-200 shadow-sm"
            >
              Meet the Team
            </motion.button>
          </div>
        </div>

        {/* Right Compound Media Grid with overlaying asset cards */}
        <div className="lg:col-span-6 flex justify-center relative">
          <div className="relative w-full max-w-[480px] aspect-[4/4] rounded-[36px] overflow-hidden border border-[#F0E5D1] bg-gray-200 shadow-sm">
            <img
              src="/images/about-hero-cooking.jpg"
              alt="Joyful moment snacking popcorn"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Floating Feature Card Top Right */}
          <div className="absolute -top-4 -right-2 bg-white rounded-2xl p-4 shadow-xl border border-[#F0E5D1]/40 max-w-[180px]">
            <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">
              Made For
            </span>
            <h4 className="text-xs font-black text-slate-800 mt-1">Every occasion</h4>
            <p className="text-[10px] text-gray-400 leading-normal mt-1">
              From gifting moments to everyday cravings and unforgettable events.
            </p>
          </div>

          {/* Floating Feature Card Bottom Left */}
          <div className="absolute -bottom-4 left-2 bg-white rounded-2xl p-4 shadow-xl border border-[#F0E5D1]/40 max-w-[180px]">
            <span className="text-[9px] font-bold text-[#DBA84E] uppercase tracking-wider">
              Brand Promise
            </span>
            <h4 className="text-xs font-black text-slate-800 mt-1">Popping Happiness!</h4>
            <p className="text-[10px] text-gray-400 leading-normal mt-1">
              A playful spirit presented with refined quality and care.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
