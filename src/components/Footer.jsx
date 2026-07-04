import { Link } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaXTwitter, FaLinkedinIn } from "react-icons/fa6";

const footerLinks = [
  ["Home", "/"],
  ["Products", "/products"],
  ["About", "/about"],
  ["Events", "/events"],
  ["Contact", "/contact"],
];

const socialLinks = [
  { icon: FaFacebookF, label: "Facebook", href: "#" },
  { icon: FaInstagram, label: "Instagram", href: "#" },
  { icon: FaXTwitter, label: "X", href: "#" },
  { icon: FaLinkedinIn, label: "LinkedIn", href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0b1020] text-white">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-amber-500 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-orange-500 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 via-orange-400 to-yellow-500 font-black text-slate-950">
                P
              </div>
              <div>
                <p className="text-sm font-semibold tracking-[0.35em] text-amber-300 uppercase">
                  Popcorn Roastery
                </p>
                <p className="text-sm text-slate-400">Modern luxury popcorn, made to delight.</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
              Crafting playful, premium popcorn experiences for celebrations, gifting, and everyday joy.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/15"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-200">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-300">
              {footerLinks.map(([label, href]) => (
                <li key={label}>
                  <Link className="transition hover:text-white" to={href}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-200">
              Get in touch
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-300">
              <li>hello@popcornroastery.com</li>
              <li>+91 98765 43210</li>
              <li>Open daily, 10 AM to 9 PM</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-200">
              Newsletter
            </h3>
            <p className="mt-5 text-sm leading-7 text-slate-300">
              A small monthly note with launches, seasonal flavors, and event updates.
            </p>
            <form className="mt-5 space-y-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-amber-300"
              />
              <button
                type="submit"
                className="rounded-full bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-300"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="relative mt-14 border-t border-white/10 pt-6 text-sm text-slate-400">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <p>© 2026 Popcorn Roastery. All rights reserved.</p>
            <p>Freshly popped joy for modern celebrations.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
