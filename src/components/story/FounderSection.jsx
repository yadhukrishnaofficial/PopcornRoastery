import { motion } from "framer-motion";

export default function FounderSection() {
  return (
    <section className="bg-[#FCF9F3] px-6 py-16 lg:px-12 lg:py-24 font-['Inter']">
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        {/* Left Side: Founder Card Container */}
        <div className="lg:col-span-5 flex justify-center relative">
          {/* Subtle background abstract ring matching the image */}
          <div className="absolute -inset-4 rounded-full border border-gray-200/40 pointer-events-none" />

          <div className="relative bg-white p-6 rounded-[36px] shadow-sm border border-[#F0E5D1] max-w-[340px] text-center">
            <div className="aspect-square w-full overflow-hidden rounded-[28px] bg-slate-100">
              <img
                src="/images/aboobackar-alath.png"
                alt="Aboobackar Alath"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="mt-5 text-lg font-bold text-slate-900">Aboobackar Alath</h3>
            <p className="text-xs font-semibold text-[#00A896] tracking-wider uppercase mt-1">
              Founder
            </p>
          </div>
        </div>

        {/* Right Side: Copywriting Content */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative">
            <span className="absolute -top-10 left-0 text-[80px] font-black text-gray-200/30 leading-none select-none">
              01
            </span>
            <h2 className="font-['Montserrat'] text-3xl sm:text-4xl font-bold text-slate-800 leading-[1.2]">
              Our Story: <br />
              <span className="text-[#00A896]">Popping Happiness</span> <br />
              One Kernel At A Time.
            </h2>
          </div>

          <p className="text-sm text-gray-500 leading-7">
            Founded in 2002 by Mr. Aboobackar Alath, we have become unmatched among the best popcorn
            and ice cream in town. With a passionate commitment to bringing delight to customers of
            all ages, we have expanded our presence across the United Arab Emirates (UAE) and are on
            a mission to win more taste buds beyond borders.
          </p>
          <p className="text-sm text-gray-500 leading-7">
            At Popcornroastery, we focus on treating everyone with sensational delights to create
            unforgettable moments.
          </p>

          {/* Stats Grid Block */}
          <div className="grid grid-cols-2 gap-6 pt-6 border-t border-[#F0E5D1]/60">
            <div>
              <p className="text-3xl font-extrabold text-slate-800">100%</p>
              <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase mt-1">
                Natural Kernels
              </p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-slate-800">Artisanal</p>
              <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase mt-1">
                Hand-Crafted Flavors
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
