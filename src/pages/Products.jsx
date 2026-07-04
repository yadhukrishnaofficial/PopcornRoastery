import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ProductMarquee from "../components/ProductMarquee";

const popcornProducts = [
  {
    title: "Caramel Popcorn",
    description: "Rich, sweet, and perfectly glazed.",
    image: "/popcorn.png",
  },
  {
    title: "Cheese Popcorn",
    description: "Savoury, cheesy goodness.",
    image: "/popcorn-bowl.png",
  },
  {
    title: "Butter Salt Popcorn",
    description: "Classic butter and salt flavor.",
    image: "/ready-to-serve.png",
  },
  {
    title: "Sweet Corn",
    description: "Lightly sweet. Forever loved.",
    image: "/small-pop.png",
  },
];

const iceCreamProducts = [
  {
    title: "Soft Ice Cream",
    description: "Creamy soft serve, perfected.",
    image: "/icecream.png",
  },
  {
    title: "Ice Cream Sundae",
    description: "Layered indulgence.",
    image: "/icecream.png",
  },
  {
    title: "Soft Ice Cream Sundae",
    description: "Soft serve meets caramel popcorn.",
    image: "/icecream.png",
  },
];

const cottonCandyProducts = [
  {
    title: "Cotton Candy",
    description: "Fluffy, sweet, nostalgic.",
    image: "/cotton-candy.png",
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function ProductCard({ product }) {
  return (
    <motion.article
      variants={itemVariants}
      whileHover={{ y: -8 }}
      className="group overflow-hidden rounded-[24px] border border-[#0D2343]/8 bg-white shadow-[0_4px_30px_rgba(13,35,67,0.03)] transition-all duration-300 hover:border-[#0D2343]/15 hover:shadow-[0_20px_50px_rgba(13,35,67,0.08)]"
    >
      {/* Product Image */}
      <div className="aspect-[4/3] bg-gradient-to-br from-[#FFF8E1] via-[#FFFDF5] to-[#FFF3CD] overflow-hidden relative">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* Product Content */}
      <div className="p-6 sm:p-7">
        <h3 className="text-lg sm:text-xl font-black text-[#0D2343] uppercase tracking-wide">
          {product.title}
        </h3>
        <p className="mt-2 text-sm text-[#0D2343]/60 font-semibold leading-relaxed">
          {product.description}
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 mt-5 text-sm font-bold text-[#E8438C] hover:text-[#d63a7d] transition-colors duration-300 group/link"
        >
          Enquire now
          <ArrowRight
            size={15}
            className="transition-transform duration-300 group-hover/link:translate-x-1"
          />
        </Link>
      </div>
    </motion.article>
  );
}

function ProductSection({ title, itemCount, products }) {
  return (
    <div className="mb-20 last:mb-0">
      {/* Section Header */}
      <div className="flex items-end justify-between mb-10">
        <div>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0D2343] tracking-tight"
          >
            {title}
          </motion.h2>
        </div>
        <motion.span
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-sm font-bold text-[#0D2343]/40 uppercase tracking-widest hidden sm:block"
        >
          {itemCount} items
        </motion.span>
      </div>

      {/* Products Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {products.map((product, index) => (
          <ProductCard key={`${product.title}-${index}`} product={product} />
        ))}
      </motion.div>
    </div>
  );
}

export default function Products() {
  return (
    <main>
      {/* Hero Section */}
      <section
        className="relative min-h-[70vh] flex items-center overflow-hidden pt-24 pb-16 lg:pt-32"
        style={{ backgroundImage: "url('/Hero Section.png')" }}
      >
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F7CA3B]/90 via-[#F7CA3B]/70 to-transparent" />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full relative z-10">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[11px] font-black uppercase tracking-[0.35em] text-[#0D2343]/60"
            >
              Product Catalog
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="mt-4 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-[#0D2343] leading-[1.05]"
            >
              Our full menu of joy.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
              className="mt-6 text-sm sm:text-base md:text-lg text-[#0D2343]/75 font-semibold leading-relaxed max-w-lg"
            >
              From nostalgic sweet flavours to refined savory blends, each
              product is designed to feel premium, giftable, and easy to share.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24 }}
              className="flex flex-row items-center gap-4 mt-8"
            >
              <Link
                to="/contact"
                className="inline-flex items-center justify-center bg-[#0D2343] text-white hover:bg-[#0D2343]/90 px-8 py-4 rounded-full text-sm font-extrabold uppercase tracking-wider shadow-lg shadow-[#0d2343]/20 transition-all duration-300 hover:scale-105"
              >
                Order Now
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center bg-white/70 hover:bg-white text-[#0D2343] border border-[#0D2343]/10 px-8 py-4 rounded-full text-sm font-extrabold uppercase tracking-wider shadow-sm transition-all duration-300 hover:scale-105"
              >
                Our Story
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Marquee Banner */}
      <ProductMarquee />

      {/* Products Catalog */}
      <section className="bg-white px-6 py-20 sm:py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Page Header */}
          <div className="text-center mb-20">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[11px] font-black uppercase tracking-[0.25em] text-[#0D2343]/60"
            >
              Explore Our Menu
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="mt-3 text-4xl sm:text-5xl font-black tracking-tight text-[#0D2343]"
            >
              Browse the full collection.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.16 }}
              className="mt-4 text-sm sm:text-base text-[#0D2343]/60 font-semibold max-w-2xl mx-auto"
            >
              Crafted for celebrations, gifting, and everyday joy â€” every flavor
              is designed to delight.
            </motion.p>
          </div>

          {/* Popcorn Section */}
          <ProductSection
            title="Popcorn"
            itemCount="04"
            products={popcornProducts}
          />

          {/* Divider */}
          <div className="my-16 border-t border-[#0D2343]/5" />

          {/* Ice Cream Section */}
          <ProductSection
            title="Ice Cream"
            itemCount="03"
            products={iceCreamProducts}
          />

          {/* Divider */}
          <div className="my-16 border-t border-[#0D2343]/5" />

          {/* Cotton Candy Section */}
          <ProductSection
            title="Cotton Candy"
            itemCount="01"
            products={cottonCandyProducts}
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#FAF6EE] px-6 py-16 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-[32px] sm:rounded-[48px] bg-gradient-to-r from-[#D79A27] via-[#E4AF31] to-[#F1C33E] px-8 py-14 sm:py-20 text-center shadow-[0_20px_50px_rgba(215,154,39,0.2)] sm:px-12 lg:px-20 relative overflow-hidden"
          >
            {/* Subtle light circles */}
            <div className="absolute -top-10 -left-10 w-40 h-40 rounded-full bg-white/10 pointer-events-none" />
            <div className="absolute -bottom-10 -right-10 w-60 h-60 rounded-full bg-white/10 pointer-events-none" />
            <div className="absolute top-1/2 left-1/4 w-32 h-32 rounded-full bg-white/5 pointer-events-none" />

            <div className="relative z-10">
              <p className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.25em] text-white/90">
                Can't decide? We'll help
              </p>
              <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white uppercase">
                Let's build your perfect box.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-white/90 font-semibold">
                Whether it's for an event, a gift, or just because â€” reach out
                and we'll curate the perfect selection for you.
              </p>
              <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row items-center">
                <Link
                  to="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-[#0D2343] px-8 py-4 text-xs font-black uppercase tracking-wider text-white shadow-md shadow-[#0d2343]/10 transition-all duration-300 hover:bg-[#0D2343]/90 hover:scale-105"
                >
                  Enquire Now
                </Link>
                <Link
                  to="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-8 py-4 text-xs font-black uppercase tracking-wider text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20 hover:scale-105"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}


