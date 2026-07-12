import { motion } from "framer-motion";

export default function CareersCtaSection() {
  return (
    <section className="bg-[#2D1E16] text-white py-20 px-6 text-center font-['Inter'] lg:px-8 lg:py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-['Montserrat'] text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Want to pop with us?
        </h2>
        <p className="mt-4 text-sm font-normal text-white/70 max-w-xl mx-auto leading-6">
          We are always looking for vibrant, passionate individuals to join our growing family
          across the UAE. If you love creating joy, we'd love to hear from you.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <motion.button
            whileTap={{ scale: 0.97 }}
            className="rounded-full bg-[#EAA83A] hover:bg-[#D4932A] text-slate-900 px-6 py-3.5 text-xs font-bold uppercase tracking-wider transition-colors duration-200"
          >
            View Open Roles
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.97 }}
            className="rounded-full border border-white/20 hover:bg-white/5 text-white px-6 py-3.5 text-xs font-bold uppercase tracking-wider transition-colors duration-200"
          >
            Send Open Application
          </motion.button>
        </div>
      </div>
    </section>
  );
}
