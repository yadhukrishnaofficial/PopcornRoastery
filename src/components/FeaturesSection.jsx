import { motion } from "framer-motion";

const features = [
  {
    num: "01",
    title: "Premium ingredients",
    text: "Selected organic corn kernels popped with refined coconut oil and custom seasonings.",
  },
  {
    num: "02",
    title: "Artisanal batches",
    text: "Small batch popping ensures every kernel is perfectly popped and evenly coated.",
  },
  {
    num: "03",
    title: "Unique flavors",
    text: "From sweet caramel to savory cheese and luxurious black truffle parmesan.",
  },
  {
    num: "04",
    title: "Perfect crunch",
    text: "Advanced heat sealing preserves the airy, crisp texture from roastery to table.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="bg-white px-6 py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] items-start">
        {/* Left Side Content */}
        <div className="max-w-xl">
          <p className="text-[11px] font-black uppercase tracking-[0.25em] text-[#0D2343]/60">
            Why Popcorn Roastery
          </p>
          <h2 className="mt-2 text-4xl sm:text-5xl font-black tracking-tight text-[#0D2343]">
            Crafted to let moments break.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#0D2343]/70 font-semibold leading-relaxed">
            We combine artisanal popping techniques with premium ingredients to create an unforgettable snacking experience.
          </p>
        </div>

        {/* Right Side 2x2 Grid */}
        <div className="grid gap-6 sm:grid-cols-2">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.08, duration: 0.5, ease: "easeOut" }}
              whileHover={{ y: -6 }}
              className="rounded-[20px] border border-[#0D2343]/5 bg-[#FCFAF5] p-6 shadow-[0_10px_30px_rgba(13,35,67,0.01)] transition-all duration-300 hover:shadow-[0_15px_45px_rgba(13,35,67,0.04)]"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#0D2343]/10 text-sm font-black text-[#0D2343]">
                {feature.num}
              </div>
              <h3 className="mt-5 text-lg font-black text-[#0D2343] uppercase tracking-wide">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#0D2343]/70 font-semibold">
                {feature.text}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
