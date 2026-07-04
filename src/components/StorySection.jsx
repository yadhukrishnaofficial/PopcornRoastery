import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const stories = [
  {
    kicker: "A signature blend",
    title: "Roastery Mix",
    description:
      "Balanced, buttery, and unmistakably special. Built for first impressions and repeat cravings.",
    image: "/roastery-mix.png",
  },
  {
    kicker: "Dark and decadent",
    title: "Dark Chocolate Sea Salt",
    description:
      "Deep cocoa paired with a clean finish. A polished flavor profile with dessert energy.",
    image: "/chocolate-popcorn.png",
  },
  {
    kicker: "Festival-ready luxury",
    title: "Truffle Parmesan",
    description:
      "An elevated savory flavour with sharp parmesan notes and a rich truffle aroma.",
    image: "/truffle-popcorn.png",
  },
];

export default function StorySection() {
  return (
    <section className="bg-[#FAF4E6] px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-[11px] font-black uppercase tracking-[0.25em] text-[#0D2343]/60">
            Our Story
          </p>
          <h2 className="mt-2 text-4xl sm:text-5xl font-black tracking-tight text-[#0D2343]">
            Made to be remembered.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#0D2343]/70 font-semibold max-w-2xl mx-auto">
            Every collection is curated to feel warm, refined, and event-ready — from generous sharing tins to elegant gift boxes.
          </p>
        </div>

        <div className="mt-12 space-y-8">
          {stories.map((story, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.article
                key={story.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="overflow-hidden rounded-[32px] sm:rounded-[48px] border border-[#0D2343]/5 bg-white shadow-[0_10px_40px_rgba(13,35,67,0.02)] transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(13,35,67,0.06)]"
              >
                <div className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} items-stretch`}>
                  {/* Image Column */}
                  <div className="w-full lg:w-1/2 min-h-[260px] sm:min-h-[360px] relative overflow-hidden bg-[#FDFBF7]">
                    <img
                      src={story.image}
                      alt={story.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>

                  {/* Content Column */}
                  <div className="w-full lg:w-1/2 flex items-center p-8 sm:p-12 lg:p-16">
                    <div className="max-w-md">
                      <p className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.25em] text-[#0D2343]/50">
                        {story.kicker}
                      </p>
                      <h3 className="mt-3 text-2xl sm:text-3xl font-black text-[#0D2343] uppercase tracking-wide">
                        {story.title}
                      </h3>
                      <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#0D2343]/70 font-semibold">
                        {story.description}
                      </p>
                      <div className="mt-8">
                        <Link
                          to="/contact"
                          className="inline-flex items-center justify-center bg-[#0D2343] text-white hover:bg-[#0D2343]/90 px-6 py-3 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 hover:scale-105"
                        >
                          Order Now
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
