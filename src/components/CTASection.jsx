import { Link } from "react-router-dom";

export default function CTASection() {
  return (
    <section className="bg-white px-6 py-16 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-[32px] sm:rounded-[48px] bg-gradient-to-r from-[#D79A27] via-[#E4AF31] to-[#F1C33E] px-8 py-14 sm:py-20 text-center shadow-[0_20px_50px_rgba(215,154,39,0.2)] sm:px-12 lg:px-20 relative overflow-hidden">
          {/* Subtle light circles */}
          <div className="absolute -top-10 -left-10 w-40 h-40 rounded-full bg-white/10 pointer-events-none"></div>
          <div className="absolute -bottom-10 -right-10 w-60 h-60 rounded-full bg-white/10 pointer-events-none"></div>

          <div className="relative z-10">
            <p className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.25em] text-white/90">
              Taste the joy in person
            </p>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white uppercase">
              Taste the joy in person.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-white/90 font-semibold">
              Find your nearest Popcorn Roastery store, explore our event menu, or connect with us to build a custom spread.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row items-center">
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-[#0D2343] px-8 py-4 text-xs font-black uppercase tracking-wider text-white shadow-md shadow-[#0d2343]/10 transition-all duration-300 hover:bg-[#0D2343]/90 hover:scale-105"
              >
                Find a store
              </Link>
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-8 py-4 text-xs font-black uppercase tracking-wider text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20 hover:scale-105"
              >
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
