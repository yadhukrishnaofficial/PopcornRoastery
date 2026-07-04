import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const events = [
  {
    tags: ["Popular", "Birthday"],
    title: "Birthday Parties",
    text: "Fun, colorful boxes and crowd-pleasing flavours that instantly lift the mood.",
    image: "/birthday-event.png",
  },
  {
    tags: ["Elegant", "Wedding"],
    title: "Wedding Events",
    text: "Custom-branded wedding tins and matching color schemes for your special day.",
    image: "/wedding-event.png",
  },
  {
    tags: ["Professional", "Corporate"],
    title: "Corporate Events",
    text: "Brand-friendly packaging and custom assortments for launches and client gifting.",
    image: "/corporate-event.png",
  },
  {
    tags: ["Custom", "Special"],
    title: "Custom Gifting",
    text: "From school festivals to intimate private gatherings, we craft the perfect packages.",
    image: "/gifting-event.png",
  },
];

export default function EventsSection() {
  return (
    <section className="bg-[#EEF3F0] px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-[11px] font-black uppercase tracking-[0.25em] text-[#0D2343]/60">
            For Parties & Launches
          </p>
          <h2 className="mt-2 text-4xl sm:text-5xl font-black tracking-tight text-[#0D2343]">
            Elegant popcorn for memorable moments.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#0D2343]/70 font-semibold max-w-2xl mx-auto">
            We tailor each event experience around presentation, scale, and flavor balance so the offering feels effortless and premium.
          </p>
        </div>

        <div className="mt-12 space-y-8">
          {events.map((event, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.article
                key={event.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="overflow-hidden rounded-[24px] sm:rounded-[36px] border border-[#0D2343]/5 bg-white shadow-[0_10px_40px_rgba(13,35,67,0.02)] transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(13,35,67,0.06)]"
              >
                <div className={`flex flex-col ${isEven ? "lg:flex-row-reverse" : "lg:flex-row"} items-stretch`}>
                  {/* Image Column */}
                  <div className="w-full lg:w-5/12 min-h-[240px] sm:min-h-[300px] relative overflow-hidden bg-[#FDFBF7]">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>

                  {/* Content Column */}
                  <div className="w-full lg:w-7/12 flex items-center p-8 sm:p-12">
                    <div className="w-full">
                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {event.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex rounded-full bg-[#0D2343]/5 border border-[#0D2343]/10 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[#0D2343]/80"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <h3 className="mt-4 text-2xl sm:text-3xl font-black text-[#0D2343] uppercase tracking-wide">
                        {event.title}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#0D2343]/70 font-semibold">
                        {event.text}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* View All Events Button */}
        <div className="mt-16 text-center">
          <Link
            to="/events"
            className="inline-flex items-center justify-center bg-[#0D2343] hover:bg-[#0D2343]/90 text-white px-8 py-4 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 hover:scale-105 shadow-md shadow-[#0d2343]/10"
          >
            View All Events
          </Link>
        </div>
      </div>
    </section>
  );
}
