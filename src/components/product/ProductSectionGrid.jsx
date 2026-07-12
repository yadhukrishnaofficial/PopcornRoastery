import { motion } from "framer-motion";

export default function ProductSectionGrid({ title, subtitle, countText, tagLabel, items }) {
  return (
    <section className="bg-[#FCF9F3] px-6 py-12 lg:px-12 font-['Inter']">
      <div className="mx-auto max-w-7xl">
        {/* Category Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between border-b border-[#F0E5D1]/60 pb-5 mb-10">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-800 font-['Montserrat'] lg:text-4xl">
              {title}
            </h2>
            <p className="mt-2 text-sm font-normal text-gray-500">{subtitle}</p>
          </div>
          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-gray-400 sm:mt-0">
            {countText}
          </p>
        </div>

        {/* Responsive Grid System */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((product, index) => (
            <motion.article
              key={product.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -6 }}
              className="group overflow-hidden rounded-[28px] border border-[#F0E5D1] bg-[#FEFAF4] shadow-[0_4px_24px_rgba(0,0,0,0.01)] transition-all duration-300 hover:shadow-md"
            >
              {/* Product Card Image Wrapper */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5ECD7]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Product Card Content Block */}
              <div className="p-8">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#DBA84E]">
                  {tagLabel}
                </span>
                <h3 className="mt-2 font-['Montserrat'] text-2xl font-bold tracking-tight text-slate-900">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-gray-400 min-h-[40px]">
                  {product.description}
                </p>

                {/* Enquire Now CTA Button */}
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#2A1B12] hover:bg-[#1E120C] px-6 py-3 text-xs font-semibold text-white tracking-wide transition-colors duration-200"
                >
                  Enquire now <span className="text-sm leading-none">→</span>
                </motion.button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
