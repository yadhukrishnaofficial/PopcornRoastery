import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa6";

const testimonials = [
  {
    rating: 5,
    text: "The caramel is perfectly crisp and not overly sweet. It's my absolute go-to for movie nights!",
    name: "Sarah Jenkins",
    role: "Movie Enthusiast",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80",
  },
  {
    rating: 5,
    text: "We ordered custom tin boxes for our wedding and our guests couldn't stop talking about how delicious it was!",
    name: "Michael Brown",
    role: "Happy Groom",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
  },
  {
    rating: 5,
    text: "The truffle parmesan has a rich aroma that pairs beautifully with wine. An absolute gourmet delight!",
    name: "Emma Davis",
    role: "Food Sommelier",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&auto=format&fit=crop&q=80",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-[#26170E] text-white px-6 py-24 lg:px-8 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="mx-auto max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <p className="text-[11px] font-black uppercase tracking-[0.25em] text-amber-400">
            Reviews
          </p>
          <h2 className="mt-2 text-4xl sm:text-5xl font-black tracking-tight text-white">
            Happy Snackers
          </h2>
          <p className="mt-4 text-sm sm:text-base text-amber-100/70 font-semibold max-w-xl mx-auto">
            What our lovely customers say about our popcorn and services.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((t, idx) => (
            <motion.article
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: idx * 0.1, duration: 0.5, ease: "easeOut" }}
              className="rounded-[24px] bg-[#322218] border border-white/5 p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:border-amber-500/20 hover:shadow-[0_15px_30px_rgba(0,0,0,0.2)]"
            >
              <div>
                {/* Stars */}
                <div className="flex gap-1 mb-6 text-amber-400">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <FaStar key={i} size={16} />
                  ))}
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-amber-50/80 font-semibold italic">
                  "{t.text}"
                </p>
              </div>

              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-white/5">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-amber-400/35"
                />
                <div>
                  <h4 className="text-sm font-black text-white tracking-wide uppercase">{t.name}</h4>
                  <p className="text-xs text-amber-400/80 font-bold">{t.role}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
