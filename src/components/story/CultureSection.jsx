import { FiSmile, FiHeart, FiAward } from "react-icons/fi";

const pillars = [
  {
    title: "Playful Professionalism",
    desc: "We take our craft seriously, but never ourselves. Excellence delivered with a smile.",
    icon: FiSmile,
  },
  {
    title: "Warm Welcome",
    desc: "Inclusivity and kindness are our baseline. Every team member and guest is family.",
    icon: FiHeart,
  },
  {
    title: "Flavor Innovation",
    desc: "We encourage bold ideas and creative experiments. The best flavors come from curiosity.",
    icon: FiAward,
  },
];

export default function CultureSection() {
  return (
    <section className="bg-[#FCF9F3] py-20 px-6 font-['Inter'] lg:px-12 lg:py-28">
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Copy Info Column */}
        <div className="lg:col-span-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
            Life at Popcorn Roastery
          </p>
          <h2 className="mt-2 font-['Montserrat'] text-3xl sm:text-4xl font-bold tracking-tight text-slate-800 leading-tight">
            We believe joy is an <br />
            inside job.
          </h2>
          <p className="mt-4 text-sm font-normal text-gray-500 leading-relaxed max-w-md">
            Our team culture is built on the same ingredients as our menu: brightness, quality, and
            a little bit of magic. We craft a workspace where creativity flows and everyone feels at
            home.
          </p>

          <div className="mt-10 space-y-6">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex gap-4 items-start">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEFAF4] border border-[#F0E5D1] text-[#DBA84E]">
                    <Icon size={18} strokeWidth={2.2} />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-800 tracking-tight">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs font-normal text-gray-400 leading-relaxed max-w-sm">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Split Image Frame */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="w-full max-w-[460px] aspect-[4/5] rounded-[36px] overflow-hidden bg-gray-100 border border-[#F0E5D1] shadow-sm">
            <img
              src="/images/culture-interior.jpg"
              alt="Team at work inside Popcorn Roastery store"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
