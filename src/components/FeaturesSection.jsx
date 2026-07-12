import { motion } from "framer-motion";
import { FiFeather, FiCheckCircle } from "react-icons/fi";
import { LuFlaskConical, LuSparkles } from "react-icons/lu";

const features = [
  {
    title: "Premium ingredients",
    text: "Hand-picked, slow-cooked, never compromised.",
    icon: FiFeather,
  },
  {
    title: "Flavor innovation",
    text: "Unique infusion techniques perfected over years.",
    icon: LuFlaskConical, // Matches the beaker icon in the image
  },
  {
    title: "Quality & consistency",
    text: "Every kernel, every cup — held to the same bar.",
    icon: FiCheckCircle,
  },
  {
    title: "Creative combinations",
    text: "Pairings that surprise and stay with you.",
    icon: LuSparkles,
  },
];

export default function FeaturesSection() {
  return (
    <section className="bg-[#FCF9F3] py-24 lg:py-32">
      <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-16 px-8 lg:flex-row lg:gap-20">
        {/* Left Side (Sticky Header) */}
        <div className="max-w-[460px] lg:sticky lg:top-24 h-fit">
          <p className="font-sans text-[11px] font-bold uppercase tracking-[0.15em] text-[#1E2E3D]">
            Why Popcorn Roastery
          </p>

          <h2 className="mt-5 font-sans text-[44px] font-extrabold leading-[1.1] tracking-tight text-[#0F1419] sm:text-[54px]">
            Crafted to be <br /> remembered.
          </h2>

          <p className="mt-8 font-sans text-base font-normal leading-[1.6] text-[#4A5568]">
            Every batch is a small ritual — premium ingredients, <br className="hidden sm:inline" />
            careful technique, and a whole lot of joy folded in.
          </p>
        </div>

        {/* Right Side (Grid Cards) */}
        <div className="grid flex-1 gap-6 sm:grid-cols-2">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: [0.21, 0.47, 0.32, 0.98],
                }}
                whileHover={{ y: -5 }}
                className="rounded-[28px] border border-[#F0E5D1] bg-[#FEFAF4] p-10 transition-shadow duration-300 hover:shadow-md"
              >
                {/* Icon Container */}
                <div className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#DBA84E]">
                  <Icon className="text-white" size={22} strokeWidth={2} />
                </div>

                {/* Card Title */}
                <h3 className="mt-10 font-sans text-[22px] font-extrabold tracking-tight text-[#0A0F14]">
                  {item.title}
                </h3>

                {/* Card Description */}
                <p className="mt-3 max-w-[240px] font-sans text-[14px] font-medium leading-[1.5] text-[#718096]">
                  {item.text}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
