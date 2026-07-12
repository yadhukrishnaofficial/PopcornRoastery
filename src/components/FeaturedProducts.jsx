import { motion } from "framer-motion";

const products = [
  {
    title: "Caramel Popcorn",
    text: "Rich caramel. Unforgettable crunch.",
    image: "/caramel-popcorn.png",
  },
  {
    title: "Cheese Popcorn",
    text: "Bold, cheesy, addictive.",
    image: "/cheese-popcorn.png",
  },
  {
    title: "Butter Salt Popcorn",
    text: "Classic. Buttery. Timeless.",
    image: "/butter-popcorn.png",
  },
  {
    title: "Sweet Corn",
    text: "Lightly sweet. Forever loved.",
    image: "/sweet-popcorn.png",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="bg-[#FAFAF8] py-24">
      <div className="mx-auto max-w-[1380px] px-6">
        {/* Heading */}

        <div className="mx-auto mb-20 max-w-xl text-center">
          <p className="text-sm font-semibold uppercase leading-5 tracking-[0.08em] text-slate-800">
            Signature Flavors
          </p>

          <h2 className="mt-3 text-6xl font-bold leading-[60px] text-gray-950">
            Our Popcorn,
            <br />
            perfected.
          </h2>
        </div>

        {/* Cards */}

        <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-4">
          {products.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
              }}
              whileHover={{
                y: -10,
              }}
              className="overflow-hidden rounded-[20px] border border-[#E7E2DA] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.05)]"
            >
              {/* Image */}

              <div className="h-[290px] overflow-hidden bg-[#F8F4EB]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>

              {/* Content */}

              <div className="p-6">
                <h3 className="text-2xl font-extrabold leading-9 text-black">{item.title}</h3>

                <p className="mt-1 text-xs font-medium leading-5 text-zinc-500">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
