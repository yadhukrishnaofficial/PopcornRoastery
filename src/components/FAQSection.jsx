import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiPlus, FiMinus } from "react-icons/fi";

const faqs = [
  {
    question: "Where can I find Popcorn Roastery stores?",
    answer:
      "Our retail presence can be tailored per city, and our contact page is the quickest way to start a custom order or event inquiry.",
  },
  {
    question: "Do you make custom packs for events and gifting?",
    answer:
      "Yes. We create custom combinations, branded inserts, and packaging sizes for birthdays, schools, private events, and corporate gifting.",
  },
  {
    question: "What products are most popular?",
    answer:
      "Caramel, cheese, butter salt, and the signature savory blends are the most requested across retail and event orders.",
  },
  {
    question: "Can I order for pickup or direct contact?",
    answer:
      "Absolutely. Use the contact page to send your details and we’ll help you choose the best format and timeline.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-white px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <p className="text-[11px] font-black uppercase tracking-[0.25em] text-[#0D2343]/60">
            FAQ
          </p>
          <h2 className="mt-2 text-4xl sm:text-5xl font-black tracking-tight text-[#0D2343]">
            Everything customers usually ask first.
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={faq.question}
                className="rounded-[20px] border border-[#0D2343]/10 bg-[#FCFAF5] overflow-hidden transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left"
                >
                  <span className="text-base sm:text-lg font-black text-[#0D2343] tracking-wide uppercase">
                    {faq.question}
                  </span>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#0D2343] shadow-sm border border-[#0D2343]/10">
                    {isOpen ? <FiMinus size={14} /> : <FiPlus size={14} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-sm sm:text-base leading-relaxed text-[#0D2343]/70 font-semibold border-t border-[#0D2343]/5 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
