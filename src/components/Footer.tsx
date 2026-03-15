"use client";

import { motion } from "framer-motion";

const footerLinks = [
  {
    heading: "Experience",
    links: ["The Zonda Story", "Atelier Tour", "Track Days", "Ownership Program"],
  },
  {
    heading: "Models",
    links: ["Zonda F", "Zonda R", "Zonda Cinque", "Zonda Revolucion"],
  },
  {
    heading: "Company",
    links: ["About Pagani", "Horacio's Vision", "Press & Media", "Careers"],
  },
  {
    heading: "Contact",
    links: ["Modena Atelier", "Global Dealers", "Private Events", "Inquiries"],
  },
];

export default function Footer() {
  return (
    <footer id="footer" className="relative w-full bg-pagani-secondary border-t border-white/5 overflow-hidden">
      {/* Top gradient accent */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-pagani-bronze/50 to-transparent" />

      {/* Large ghost wordmark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="text-[12vw] font-black text-white/[0.025] uppercase tracking-tighter whitespace-nowrap">
          PAGANI
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Top section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="pt-20 pb-16 border-b border-white/5 flex flex-col lg:flex-row items-center lg:items-start justify-between gap-12"
        >
          {/* Brand */}
          <div className="flex flex-col items-center lg:items-start max-w-sm">
            <h2 className="text-3xl font-black text-pagani-metallic tracking-[0.2em] uppercase mb-2">Pagani</h2>
            <div className="flex items-center gap-2 mb-6">
              <div className="h-px w-8 bg-pagani-bronze" />
              <p className="text-pagani-bronze uppercase tracking-widest text-xs">Zonda</p>
              <div className="h-px w-8 bg-pagani-bronze" />
            </div>
            <p className="text-pagani-metallic/40 text-sm text-center lg:text-left leading-relaxed">
              Born in Modena. Sculpted in carbon fiber. Driven by an obsession with perfection that has no equal.
            </p>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col items-center lg:items-end gap-4 max-w-sm w-full">
            <p className="text-xs uppercase tracking-widest text-pagani-bronze mb-1">Stay in the atelier</p>
            <p className="text-pagani-metallic/50 text-sm text-center lg:text-right mb-2">
              Receive exclusive updates from the world of Pagani.
            </p>
            <div className="flex w-full max-w-sm border border-white/10 rounded-lg overflow-hidden focus-within:border-pagani-bronze/50 transition-colors">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 bg-pagani-bg/60 px-5 py-3 text-sm text-pagani-metallic placeholder-pagani-metallic/20 focus:outline-none"
              />
              <button className="px-6 bg-pagani-bronze text-white text-xs uppercase tracking-widest hover:bg-pagani-gold transition-colors duration-300 whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </motion.div>

        {/* Links grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="py-16 grid grid-cols-2 md:grid-cols-4 gap-10 border-b border-white/5"
        >
          {footerLinks.map((col) => (
            <div key={col.heading}>
              <p className="text-xs uppercase tracking-[0.2em] text-pagani-bronze mb-6">{col.heading}</p>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-pagani-metallic/50 text-sm hover:text-pagani-metallic transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="py-8 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-pagani-metallic/25 text-xs">
            © {new Date().getFullYear()} Pagani Automobili S.p.A. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Use", "Cookie Policy"].map((t) => (
              <a key={t} href="#" className="text-pagani-metallic/25 text-xs hover:text-pagani-metallic/60 transition-colors">
                {t}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
