import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import popcornCup from "../assets/popcorn-cup.png";
import iceCream from "/icecream.png";
import cottoncandy from "/cotton-candy.png";

const products = [
  {
    title: "Popcorn",
    subtitle: "Caramel, cheese, butter & sweet",
    render: () => (
      <img
        src={popcornCup}
        alt="Popcorn"
        className="h-full w-full object-contain object-bottom p-3"
      />
    ),
  },
  {
    title: "Ice Cream",
    subtitle: "Soft serve & signature sundaes",
    render: () => (
      <img
        src={iceCream}
        alt="Ice Cream"
        className="h-full w-full object-contain object-bottom p-3"
      />
    ),
  },
  {
    title: "Cotton Candy",
    subtitle: "Spun-fresh pastel clouds",
    render: () => (
      <img
        src={cottoncandy}
        alt="Cotton Candy"
        className="h-full w-full object-contain object-bottom p-3"
      />
    ),
  },
];

export default function FlavorSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.3em] text-brand-navy/55">
              Explore
            </p>
            <h2 className="mt-2 text-[32px] font-extrabold tracking-tight text-brand-navy sm:text-[38px] lg:text-[44px]">
              Three flavours of joy.
            </h2>
          </div>

          <Link
            to="/products"
            className="hidden items-center gap-2 text-[13px] font-semibold text-brand-navy/80 transition hover:text-brand-navy sm:inline-flex"
          >
            View all products
            <FiArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {products.map((product, index) => (
            <motion.article
              key={product.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ delay: index * 0.08, duration: 0.55, ease: "easeOut" }}
              whileHover={{ y: -8 }}
              className="overflow-hidden rounded-[18px] border border-[#0f1f42]/12 bg-white shadow-[0_10px_40px_rgba(15,31,66,0.06)]"
            >
              <div className="h-[345px] sm:h-[360px]">{product.render()}</div>
              <div className="p-5 pb-6">
                <h3 className="text-[22px] font-extrabold leading-none text-brand-navy">
                  {product.title}
                </h3>
                <p className="mt-2 text-[13px] font-medium text-brand-navy/70">
                  {product.subtitle}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.25em] text-brand-navy"
          >
            View all products
            <FiArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
