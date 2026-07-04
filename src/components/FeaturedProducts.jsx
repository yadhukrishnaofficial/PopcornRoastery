import { motion } from "framer-motion";

const products = [
  { 
    title: "Raw kernels", 
    text: "Carefully selected non-GMO organic corn kernels.",
    image: "/raw-kernels.png"
  },
  { 
    title: "Small pop", 
    text: "Beginning of the magic with temperature-controlled popping.",
    image: "/small-pop.png"
  }, 
  { 
    title: "Popcorn bowl", 
    text: "Fluffy, white, and ready for our signature seasonings.",
    image: "/popcorn-bowl.png"
  }, 
  { 
    title: "Ready to serve", 
    text: "Perfectly glazed, rich and delicious final masterpiece.",
    image: "/ready-to-serve.png"
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function FeaturedProducts() {
  return (
    <section className="bg-[#FAF6EE] px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-[11px] font-black uppercase tracking-[0.25em] text-[#0D2343]/60">
            Handcrafted Process
          </p>
          <h2 className="mt-2 text-4xl sm:text-5xl font-black tracking-tight text-[#0D2343]">
            Our Popcorn, perfected.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#0D2343]/70 font-semibold max-w-2xl mx-auto">
            From selected seeds to your snack box, every single stage is handled with precision and passion.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {products.map((product) => (
            <motion.article
              key={product.title}
              variants={item}
              whileHover={{ y: -8 }}
              className="overflow-hidden rounded-[20px] border border-[#0D2343]/5 bg-white p-4 shadow-[0_10px_30px_rgba(13,35,67,0.02)] transition-all duration-300 hover:shadow-[0_20px_40px_rgba(13,35,67,0.06)]"
            >
              <div className="aspect-square w-full rounded-[14px] overflow-hidden bg-[#FDFBF7] mb-4">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="px-2 pb-2">
                <h3 className="text-lg font-black text-[#0D2343] uppercase tracking-wide">{product.title}</h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#0D2343]/70 font-semibold">{product.text}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
