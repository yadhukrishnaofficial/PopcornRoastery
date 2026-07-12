import { Link } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaXTwitter } from "react-icons/fa6";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";

const footerLinks = [
  { label: "Our Vision", href: "/about" },
  { label: "Flavors", href: "/products" },
  { label: "Find Us", href: "/find-us" },
  { label: "Contact us", href: "/contact" },
];

const socialLinks = [
  { icon: FaInstagram, label: "Instagram", href: "#" },
  { icon: FaFacebookF, label: "Facebook", href: "#" },
  { icon: FaXTwitter, label: "X", href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#03020D] text-white font-sans overflow-hidden border-t border-red-500/10">
      {/* Main Content Container */}
      <div className="mx-auto max-w-7xl px-8 py-20 lg:px-12">
        <div className="grid gap-12 sm:grid-cols-2 md:grid-cols-3 lg:gap-24">
          {/* Column 1: Brand & Socials */}
          <div className="flex flex-col space-y-6">
            <div className="w-28">
              <img
                src="src/assets/logo.png"
                alt="Popcorn Roastery Logo"
                className="w-full h-auto object-contain"
              />
            </div>

            <p className="max-w-[280px] text-sm leading-relaxed text-gray-400">
              Crafting premium gourmet popcorn since 2002. Every kernel is roasted to perfection
              with artisanal flavours.
            </p>

            {/* Darker Pill-Shaped Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B0A16] text-gray-300 transition-colors duration-200 hover:bg-[#151326] hover:text-white"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="lg:pl-12">
            <h3 className="text-base font-bold tracking-wide text-white">Navigation</h3>
            <ul className="mt-8 space-y-4 text-sm font-medium text-gray-400">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link className="transition-colors duration-200 hover:text-white" to={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info & Tagline */}
          <div>
            <h3 className="text-base font-bold tracking-wide text-white">Get in Touch</h3>
            <ul className="mt-8 space-y-4 text-sm font-medium text-gray-400">
              <li className="flex items-center gap-3">
                <FiPhone size={16} className="text-[#00A896]" />
                <a href="tel:+971582795333" className="transition-colors hover:text-white">
                  +971 58 279 5333
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FiMail size={16} className="text-[#00A896]" />
                <a
                  href="mailto:hello@popcornroastery.com"
                  className="transition-colors hover:text-white"
                >
                  hello@popcornroastery.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FiMapPin size={16} className="text-[#00A896]" />
                <span>Dubai, UAE</span>
              </li>
            </ul>

            {/* Accent Cursive Slogan */}
            <p className="mt-10 text-xl font-medium tracking-wide text-[#00A896] italic">
              Popping Happiness!
            </p>
          </div>
        </div>

        {/* Footer Bottom Row with Massive Background Text Effect */}
        <div className="relative mt-20 border-t border-gray-900 pt-8 text-xs font-medium text-gray-500">
          {/* Subtle Watermark Branding across the base */}
          <div className="absolute bottom-0 left-0 right-0 select-none overflow-hidden pointer-events-none opacity-[0.02] text-center font-black tracking-widest text-white text-[12vw] uppercase leading-none translation-y-4">
            Popcorn
          </div>

          <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Popcorn Roastery. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link to="/privacy-policy" className="transition-colors hover:text-gray-300">
                Privacy Policy
              </Link>
              <Link to="/terms-of-service" className="transition-colors hover:text-gray-300">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
