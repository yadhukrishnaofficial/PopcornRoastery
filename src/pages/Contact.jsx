import { motion } from "framer-motion";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import MediaPlaceholder from "../components/MediaPlaceholder";
import CTASection from "../components/CTASection";

const contactDetails = [
  { icon: FiPhone, label: "+91 98765 43210", hint: "Call us for custom orders" },
  { icon: FiMail, label: "hello@popcornroastery.com", hint: "Email for catering and gifting" },
  { icon: FiMapPin, label: "Pan-India event support", hint: "Delivery and pickups by request" },
];

export default function Contact() {
  return (
    <main className="pt-24">
      <section className="bg-white px-6 py-12 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-[linear-gradient(135deg,#fff5d9,#f4c94b)] px-6 py-14 sm:px-10 lg:px-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-amber-800">
            Contact
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-black tracking-tight text-slate-950 md:text-6xl">
            Let’s plan something delicious.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-700 md:text-base">
            Tell us about your event, gifting idea, or store enquiry and we’ll help shape the right mix.
          </p>
        </div>
      </section>

      <section className="bg-amber-50/40 px-6 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.06)] sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Name</span>
                <input
                  type="text"
                  placeholder="Your name"
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-amber-300"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Email</span>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-amber-300"
                />
              </label>
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Phone</span>
                <input
                  type="tel"
                  placeholder="Phone number"
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-amber-300"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Need for</span>
                <input
                  type="text"
                  placeholder="Birthday, gifting, event"
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-amber-300"
                />
              </label>
            </div>
            <label className="mt-5 block">
              <span className="text-sm font-medium text-slate-700">Message</span>
              <textarea
                rows="6"
                placeholder="Tell us about your event, flavours, and quantity needs"
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-amber-300"
              />
            </label>
            <button
              type="submit"
              className="mt-6 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Send enquiry
            </button>
          </motion.form>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-[0_18px_50px_rgba(15,23,42,0.06)]"
            >
              <MediaPlaceholder className="h-72 rounded-[1.5rem]">
                <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(180deg,#fff8e7,#ffd37a)] text-7xl">
                  🍿
                </div>
              </MediaPlaceholder>
            </motion.div>

            <div className="grid gap-4">
              {contactDetails.map((detail) => {
                const Icon = detail.icon;

                return (
                  <div
                    key={detail.label}
                    className="flex items-start gap-4 rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-[0_12px_30px_rgba(15,23,42,0.04)]"
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 text-amber-800">
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-950">{detail.label}</p>
                      <p className="mt-1 text-sm text-slate-600">{detail.hint}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
