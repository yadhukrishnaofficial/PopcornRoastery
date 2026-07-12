import { FiLayers, FiCheckCircle, FiUsers } from "react-icons/fi";

const highlights = [
  {
    title: "Designed with delight",
    desc: "Every touchpoint—from packaging to spaces and storytelling—is shaped to feel elevated and emotionally warm.",
    icon: FiLayers,
  },
  {
    title: "Rooted in quality",
    desc: "Our approach is guided by consistency, premium ingredients, and presentation that feels curated rather than ordinary.",
    icon: FiCheckCircle,
  },
  {
    title: "Made to bring people together",
    desc: "We love the moments where sharing a flavor creates connection, celebration, and a reason to smile.",
    icon: FiUsers,
  },
];

export default function JourneySection() {
  return (
    <section className="bg-[#FCF9F3] py-20 px-6 font-['Inter'] lg:px-12 lg:py-28">
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Text content block */}
        <div className="lg:col-span-6 space-y-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
            Our Story
          </p>
          <h2 className="font-['Montserrat'] text-3xl sm:text-4xl font-bold tracking-tight text-[#0F223D] leading-tight">
            From a simple craving to <br />a signature destination.
          </h2>
          <p className="text-sm font-normal text-gray-500 leading-relaxed max-w-xl">
            What started as a love for flavor, texture, and memorable presentation evolved into a
            roastery experience centered around delight. We set out to create a brand that feels
            vibrant on the shelf, exciting at events, and satisfying enough to become part of
            people's happiest moments.
          </p>

          <div className="space-y-4 pt-4">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex gap-4 p-5 rounded-2xl border border-[#F0E5D1]/50 bg-[#FEFAF4]/60"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEFAF4] border border-[#F0E5D1] text-[#00A896]">
                    <Icon size={18} strokeWidth={2.2} />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-800 tracking-tight">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs font-normal text-gray-400 leading-relaxed max-w-md">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Image element holding integrated asset badges */}
        <div className="lg:col-span-6 flex justify-center relative">
          <div className="w-full max-w-[460px] aspect-[4/5] rounded-[36px] overflow-hidden bg-gray-100 border border-[#F0E5D1] shadow-sm relative group">
            <img
              src="/images/about-kitchen-craft.jpg"
              alt="Crafting fresh popcorn packaging process inside kitchen"
              className="w-full h-full object-cover"
            />
            {/* Embedded Craft Caption Badge */}
            <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-sm rounded-2xl p-4 border border-[#F0E5D1]/60">
              <h4 className="text-sm font-bold text-slate-900 tracking-tight">
                Craft with character
              </h4>
              <p className="text-[11px] text-gray-400 mt-0.5 leading-normal">
                A brand experience where visual identity and product quality rise together.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
