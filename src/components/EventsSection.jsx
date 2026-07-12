import { motion } from "framer-motion";

const events = [
  {
    topTags: [
      { text: "Signature setups", variant: "gold" },
      { text: "Private celebrations", variant: "mint" },
    ],
    title: "Birthday Parties",
    text: "Beautifully styled dessert corners, branded popcorn moments, and joyful details that make birthdays feel polished, playful, and photo-ready.",
    bottomTags: ["Luxury styling", "Custom color stories"],
    image: "/birthday-event.png",
  },
  {
    topTags: [
      { text: "Youth-focused", variant: "gold" },
      { text: "High energy", variant: "mint" },
    ],
    title: "College & School Events",
    text: "Branded snack stations and vibrant serving moments that fit school celebrations, campus activations, and community events with the same premium identity.",
    bottomTags: ["Crowd-friendly service", "Bright brand presence"],
    image: "/school-event.png",
  },
  {
    topTags: [
      { text: "Warm gatherings", variant: "gold" },
      { text: "Family moments", variant: "mint" },
    ],
    title: "Private Celebrations",
    text: "For intimate gatherings and home events, we create tasteful popcorn experiences with charming details, premium displays, and a welcoming atmosphere.",
    bottomTags: ["Home-friendly concepts", "Tailored snack tables"],
    image: "/private-event.png",
  },
  {
    topTags: [
      { text: "Brand activations", variant: "gold" },
      { text: "Corporate hospitality", variant: "mint" },
    ],
    title: "Corporate Events",
    text: "A sophisticated snack experience for launches, office gatherings, and hospitality moments—crafted to feel premium, polished, and memorable.",
    bottomTags: ["Professional presentation", "Branded catering moments"],
    image: "/corporate-event.png",
  },
];

const bottomFooterTags = [
  "Custom setups",
  "Branded snack moments",
  "Private and corporate occasions",
  "Elegant visual styling",
];

export default function EventsSection() {
  return (
    <section className="relative overflow-hidden bg-[#EBF0ED] px-6 py-24 font-['Inter'] lg:px-8 lg:py-32">
      {/* Decorative background blur shapes matching the original layout style */}
      <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full border border-slate-300/20 bg-transparent pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full border border-slate-300/20 bg-transparent pointer-events-none" />

      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-gray-500 leading-5">
            Events & Celebrations
          </p>
          <h2 className="mt-3 font-['Montserrat'] text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-slate-800 leading-[1.15]">
            Elegant popcorn for <br className="hidden sm:inline" /> memorable moments
          </h2>
          <p className="mt-6 text-base font-normal text-slate-600 max-w-2xl mx-auto leading-7">
            A more refined showcase for the Popcorn Roastery event world balancing premium
            presentation, soft brand color moments, and elevated styling for celebrations of every
            scale.
          </p>
        </div>

        {/* Asymmetrical Grid Section */}
        <div className="space-y-6">
          {events.map((event, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={event.title}
                className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch"
              >
                {/* Content Card */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className={`bg-white rounded-[32px] p-8 sm:p-12 lg:col-span-8 flex flex-col justify-between shadow-[0_4px_30px_rgba(0,0,0,0.01)] ${
                    !isEven ? "lg:order-last" : ""
                  }`}
                >
                  <div>
                    {/* Top Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {event.topTags.map((tag) => (
                        <span
                          key={tag.text}
                          className={`rounded-full px-4 py-1.5 text-xs font-medium leading-5 ${
                            tag.variant === "gold"
                              ? "bg-[#EBB840] text-slate-900"
                              : "bg-[#E3F4ED] text-[#2D5A46]"
                          }`}
                        >
                          {tag.text}
                        </span>
                      ))}
                    </div>

                    {/* Title & Body */}
                    <h3 className="text-[32px] font-bold text-slate-800 tracking-tight leading-9">
                      {event.title}
                    </h3>
                    <p className="mt-4 text-base font-normal text-gray-500 leading-7 max-w-xl">
                      {event.text}
                    </p>
                  </div>

                  {/* Bottom Tags */}
                  <div className="flex flex-wrap gap-2 mt-8">
                    {event.bottomTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#F8F9FA] border border-gray-100 px-4 py-1.5 text-xs font-medium text-slate-700 leading-5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>

                {/* Image Card */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="lg:col-span-4 min-h-[300px] lg:min-h-full rounded-[32px] overflow-hidden shadow-[0_4px_30px_rgba(0,0,0,0.01)] relative"
                >
                  <img
                    src={event.image}
                    alt={event.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Footer Info & CTA */}
        <div className="mt-20 flex flex-col items-center">
          {/* Bottom Row Independent Tags */}
          <div className="flex flex-wrap justify-center gap-2 mb-10 max-w-3xl">
            {bottomFooterTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white px-5 py-2.5 text-xs font-medium text-slate-700 shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-gray-100"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Contact Button */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center justify-center gap-2 bg-[#312219] hover:bg-[#251912] text-white px-8 py-4 rounded-full text-base font-semibold transition-all duration-300 shadow-lg shadow-[#312219]/10"
          >
            Contact us
            <span className="text-lg leading-none">→</span>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
