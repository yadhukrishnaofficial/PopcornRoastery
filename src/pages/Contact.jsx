import { motion } from "framer-motion";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import CTASection from "../components/CTASection";
import heroBg from "../assets/hero-bg.png";
// Updated matching UAE localizations and branding colors
const contactDetails = [
  { icon: FiPhone, label: "+971 58 279 5333", hint: "Call us for custom or bulk orders" },
  { icon: FiMail, label: "hello@popcornroastery.com", hint: "Email for catering and gifting" },
  { icon: FiMapPin, label: "Dubai, UAE", hint: "Serving premium events across the Emirates" },
];

export default function Contact() {
  return (
    <main className=" min-h-screen font-['Inter']">
      {/* 1. Header Hero Area */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EAA83A]/40 via-[#F3CE6C]/20 to-[#FCF9F3] px-6 py-20 text-center lg:px-8 lg:py-28">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.18)_0%,rgba(255,255,255,0.03)_35%,rgba(255,191,0,0.1)_100%)]" />
        <img
          src={heroBg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover mix-blend-multiply opacity-90"
        />
        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-gray-500 leading-5">
            Contact Us
          </p>
          <h1 className="mt-4 font-['Montserrat'] text-4xl sm:text-5xl lg:text-[56px] font-black tracking-tight text-[#0A0F14] leading-[1.1]">
            Let’s plan something <br /> delicious.
          </h1>
          <p className="mt-6 text-sm sm:text-base font-normal text-slate-700 max-w-xl mx-auto leading-6">
            Tell us about your event, gifting idea, or store enquiry and we’ll help shape the right
            premium snack mix.
          </p>
        </div>
      </section>

      {/* 2. Interactive Split Form Area */}
      <section className="bg-[#FCF9F3] px-6 pb-24 lg:px-12 lg:pb-32">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.1fr_0.9fr] items-start">
          {/* Left Form Panel */}
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="rounded-[28px] border border-[#F0E5D1] bg-[#FEFAF4] p-6 shadow-[0_4px_24px_rgba(0,0,0,0.01)] sm:p-10"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                  Name
                </span>
                <input
                  type="text"
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl border border-[#F0E5D1] bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-[#DBA84E]"
                />
              </label>
              <label className="block">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                  Email
                </span>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-xl border border-[#F0E5D1] bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-[#DBA84E]"
                />
              </label>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                  Phone
                </span>
                <input
                  type="tel"
                  placeholder="Phone number"
                  className="mt-2 w-full rounded-xl border border-[#F0E5D1] bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-[#DBA84E]"
                />
              </label>
              <label className="block">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                  Need for
                </span>
                <input
                  type="text"
                  placeholder="Birthday, corporate gifting, event"
                  className="mt-2 w-full rounded-xl border border-[#F0E5D1] bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-[#DBA84E]"
                />
              </label>
            </div>

            <label className="mt-5 block">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                Message
              </span>
              <textarea
                rows={5}
                placeholder="Tell us about your event, flavours, and quantity needs..."
                className="mt-2 w-full rounded-xl border border-[#F0E5D1] bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-[#DBA84E] resize-none"
              />
            </label>

            <motion.button
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-[#2A1B12] hover:bg-[#1E120C] px-8 py-3.5 text-xs font-bold text-white uppercase tracking-wider transition-colors duration-200"
            >
              Send enquiry
            </motion.button>
          </motion.form>

          {/* Right Information Columns */}
          <div className="space-y-6">
            {/* Visual Frame Badge */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-[28px] border border-[#F0E5D1] bg-[#FEFAF4] p-3 shadow-[0_4px_24px_rgba(0,0,0,0.01)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px]  flex items-center justify-center text-6xl">
                <img
                  src="/images/about-hero-cooking.jpg"
                  alt="Popcorn roasting"
                  className="absolute inset-0 h-full w-full object-cover mix-blend-multiply"
                />
              </div>
            </motion.div>

            {/* Direct Metadata Cards Stack */}
            <div className="grid gap-4">
              {contactDetails.map((detail, index) => {
                const Icon = detail.icon;

                return (
                  <motion.div
                    key={detail.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.15 + index * 0.05 }}
                    className="flex items-start gap-4 rounded-[22px] border border-[#F0E5D1] bg-[#FEFAF4] p-5 shadow-[0_4px_24px_rgba(0,0,0,0.005)]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white border border-[#F0E5D1] text-[#DBA84E]">
                      <Icon size={18} strokeWidth={2.2} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 tracking-tight text-base">
                        {detail.label}
                      </p>
                      <p className="mt-0.5 text-xs font-normal text-gray-400">{detail.hint}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Global CTA Module */}
      <CTASection />
    </main>
  );
}
