import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NavLink, Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import logo from "../assets/logo.png";

const links = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/our-story", label: "Our Story" },
  { to: "/about", label: "About us" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    [
      "relative text-[15px] font-semibold tracking-tight transition-colors",
      isActive ? "text-brand-navy" : "text-brand-navy/85 hover:text-brand-navy",
      "after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-brand-navy after:transition-transform after:duration-300 hover:after:scale-x-100",
    ].join(" ");

  return (
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="fixed left-0 top-0 z-50 w-full px-4 pt-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1240px] rounded-full border border-white/35 bg-white/18 px-4 py-3 backdrop-blur-2xl sm:px-5">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="Popcorn Roastery" className="h-10 w-auto sm:h-11" />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {links.map((link) => (
              <NavLink key={link.label} to={link.to} end={link.to === "/"} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-[14px] font-semibold text-brand-navy shadow-[0_8px_24px_rgba(15,31,66,0.1)] transition hover:-translate-y-0.5"
            >
              Contact us
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/30 text-brand-navy lg:hidden"
            aria-label="Toggle navigation"
          >
            {open ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>

        <AnimatePresence>
          {open ? (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="overflow-hidden lg:hidden"
            >
              <div className="mt-4 rounded-[18px] border border-white/30 bg-white/90 p-4 shadow-soft">
                <div className="flex flex-col gap-4">
                  {links.map((link) => (
                    <NavLink
                      key={link.label}
                      to={link.to}
                      end={link.to === "/"}
                      onClick={() => setOpen(false)}
                      className="text-sm font-semibold text-brand-navy"
                    >
                      {link.label}
                    </NavLink>
                  ))}
                  <Link
                    to="/contact"
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center justify-center rounded-full bg-brand-navy px-5 py-3 text-sm font-semibold text-white"
                  >
                    Contact us
                  </Link>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
