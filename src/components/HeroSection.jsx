import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import heroBg from "../assets/hero-bg.png";
import bucket from "../assets/popcorn-bucket.png";
import cup from "../assets/popcorn-cup.png";
import popcorn from "../assets/popcorn-small.png";

function FloatingPopcorn({ className = "", delay = 0 }) {
  return (
    <motion.img
      src={popcorn}
      alt=""
      aria-hidden="true"
      initial={{ opacity: 0, y: 18, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.6, ease: "easeOut" }}
      className={`pointer-events-none absolute ${className}`}
    />
  );
}

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-24 sm:pt-28">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.18)_0%,rgba(255,255,255,0.03)_35%,rgba(255,191,0,0.1)_100%)]" />
      <img
        src={heroBg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover mix-blend-multiply opacity-90"
      />

      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="relative min-h-[660px] overflow-hidden rounded-[0px] px-4 pb-8 pt-6 sm:px-6 lg:px-8 lg:pb-0">
          <FloatingPopcorn
            className="left-4 top-16 w-16 sm:left-14 sm:top-8 sm:w-20 lg:left-6 lg:top-32 lg:w-20"
            delay={0.15}
          />

          <div className="grid items-center gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-6">
            <div className="relative z-10 max-w-xl pt-24 sm:pt-28 lg:pt-24">
              <motion.h1
                initial={{ opacity: 0, y: 34 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="max-w-[420px] text-[56px] leading-[0.88] font-extrabold tracking-tight text-brand-navy sm:text-[74px] lg:text-[92px]"
              >
                Freshly
                <br />
                popped
                <br />
                happiness
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18, duration: 0.65, ease: "easeOut" }}
                className="mt-6 max-w-[370px] text-[13px] leading-6 text-brand-navy/90 sm:text-[15px]"
              >
                From our classic caramel crunch to colorful cotton candy and fluffy pancakes, we
                bring childhood joy back in every bite.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.32, duration: 0.65, ease: "easeOut" }}
                className="mt-7 flex flex-col gap-3 sm:flex-row"
              >
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center rounded-full bg-brand-navy px-6 py-3.5 text-[13px] font-semibold text-white shadow-[0_14px_30px_rgba(15,31,66,0.2)] transition hover:-translate-y-0.5"
                >
                  Explore Flavors
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-[#f7de97] px-6 py-3.5 text-[13px] font-semibold text-brand-navy transition hover:-translate-y-0.5"
                >
                  Visit Locations
                </Link>
              </motion.div>
            </div>

            <div className="relative flex min-h-[540px] items-end justify-center lg:min-h-[660px]">
              <div className="absolute right-6 top-4 h-40 w-40 rounded-full bg-white/18 blur-2xl sm:h-56 sm:w-56" />
              <div className="absolute right-0 top-10 h-72 w-72 rounded-full bg-[#cfd04e]/40 blur-2xl sm:right-10 sm:h-96 sm:w-96" />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.75, ease: "easeOut" }}
                className="relative z-10 w-full max-w-[640px]"
              >
                <img
                  src={bucket}
                  alt="Popcorn bucket"
                  className="relative z-10 w-[85%] drop-shadow-[0_34px_42px_rgba(133,83,14,0.26)] sm:w-[82%] lg:w-[78%]"
                />
                <img
                  src={cup}
                  alt="Popcorn cup"
                  className="absolute bottom-2 right-0 z-20 w-[34%] drop-shadow-[0_24px_30px_rgba(133,83,14,0.22)] sm:bottom-3 sm:right-2 sm:w-[31%] lg:right-2 lg:w-[28%]"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
