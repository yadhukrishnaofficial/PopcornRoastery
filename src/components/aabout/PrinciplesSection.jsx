import { FiEye, FiCompass, FiTarget } from "react-icons/fi";

const principles = [
  {
    title: "Our Vision",
    desc: "To become the most loved premium popcorn brand in the region by turning everyday indulgence into a beautiful, joyful, and instantly recognizable experience.",
    icon: FiEye,
    color: "text-amber-500",
  },
  {
    title: "Our Mission",
    desc: "To craft premium popcorn moments through refined flavors, strong branding, and customer experiences that feel thoughtful, generous, and full of happiness.",
    icon: FiCompass,
    color: "text-teal-500",
  },
  {
    title: "Our Goals",
    desc: "Expand our brand presence, deepen product storytelling, and create signature experiences that feel equally suited for retail, gifting, and celebration.",
    icon: FiTarget,
    color: "text-pink-500",
  },
];

export default function PrinciplesSection() {
  return (
    <section className="bg-[#FCF9F3] py-20 px-6 font-['Inter'] lg:px-12 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Header row */}
        <div className="mb-16 max-w-2xl">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
            Vision, Mission, Goals
          </p>
          <h2 className="mt-2 font-['Montserrat'] text-3xl sm:text-4xl font-bold tracking-tight text-[#0F223D]">
            The principles shaping every pop.
          </h2>
          <p className="mt-4 text-sm font-normal text-gray-400 leading-relaxed">
            Our brand direction is grounded in three clear ideas that help us stay imaginative,
            consistent, and deeply customer-focused.
          </p>
        </div>

        {/* Principles 3-Column Grid Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
          {principles.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex flex-col items-start p-2">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-sm border border-[#F0E5D1]/60 ${item.color} mb-6`}
                >
                  <Icon size={20} strokeWidth={2.2} />
                </div>
                <h3 className="font-['Montserrat'] text-xl font-bold text-slate-800 tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-3 text-xs sm:text-sm font-normal leading-relaxed text-gray-400">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
