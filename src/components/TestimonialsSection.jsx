import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa6";

const testimonials = [
  {
    rating: 5,
    text: "The caramel is perfectly crisp and not overly sweet. It's my absolute go-to for movie nights!",
    name: "Sarah Jenkins",
    role: "Movie Enthusiast",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80",
  },
  {
    rating: 5,
    text: "We ordered custom tin boxes for our wedding and our guests couldn't stop talking about how delicious it was!",
    name: "Michael Brown",
    role: "Happy Groom",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
  },
  {
    rating: 5,
    text: "The truffle parmesan has a rich aroma that pairs beautifully with wine. An absolute gourmet delight!",
    name: "Emma Davis",
    role: "Food Sommelier",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&auto=format&fit=crop&q=80",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-[#FCF9F3] px-6 py-24 lg:px-8 lg:py-32 font-['Inter'] relative overflow-hidden">
      <div className="mx-auto max-w-7xl relative z-10">
        {/* Header Block */}
        <div className="text-center mb-16">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-gray-500 leading-5">
            Reviews
          </p>
          <h2 className="mt-3 font-['Montserrat'] text-4xl sm:text-5xl font-bold tracking-tight text-slate-800 leading-[1.15]">
            Happy Snackers
          </h2>
          <p className="mt-6 text-base font-normal text-gray-500 max-w-xl mx-auto leading-7">
            What our lovely customers say about our popcorn and services.
          </p>
        </div>

        {/* Testimonials Grid Grid */}
        <div className="grid gap-6 md:grid-cols-3 items-stretch">
          {testimonials.map((t, idx) => (
            <motion.article
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.1, duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
              whileHover={{ y: -5 }}
              className="rounded-[28px] bg-[#FEFAF4] border border-[#F0E5D1] p-8 flex flex-col justify-between transition-shadow duration-300 hover:shadow-md"
            >
              <div>
                {/* Brand-Accented Stars */}
                <div className="flex gap-1 mb-6 text-[#DBA84E]">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <FaStar key={i} size={16} />
                  ))}
                </div>

                <p className="text-base font-normal leading-7 text-slate-700 italic">"{t.text}"</p>
              </div>

              {/* User Meta Information */}
              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-[#F0E5D1]/60">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover border border-[#F0E5D1]"
                />
                <div>
                  <h4 className="text-base font-bold text-slate-800 tracking-tight">{t.name}</h4>
                  <p className="text-xs font-medium text-gray-500 mt-0.5">{t.role}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
