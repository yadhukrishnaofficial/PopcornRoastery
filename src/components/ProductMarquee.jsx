import { motion } from "framer-motion";

const items = [
  "Caramel Popcorn",
  "Cotton Candy",
  "Ice Cream Sundaes",
  "Fluffy Pancakes",
  "Sweet Corn",
  "Cheese Popcorn",
];

export default function ProductMarquee() {
  const track = [...items, ...items];

  return (
    <section className="overflow-hidden border-y border-[#0f1f42]/10 bg-[#f4c53f] py-3">
      <motion.div
        animate={{ x: [0, "-50%"] }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        className="marquee-track flex items-center whitespace-nowrap"
      >
        {track.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="inline-flex items-center px-4 text-[12px] font-extrabold uppercase tracking-[0.34em] text-brand-navy sm:px-5 sm:text-[13px]"
          >
            {item}
            <span className="ml-4 text-brand-navy">•</span>
          </span>
        ))}
      </motion.div>
    </section>
  );
}
