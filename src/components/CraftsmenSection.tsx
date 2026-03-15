"use client";

import { motion } from "framer-motion";

const craftsmen = [
  {
    name: "Horacio Pagani",
    title: "Founder & Chief Designer",
    quote: "Every detail is a testament to obsession. Not a single bolt is chosen by accident.",
    icon: "✦",
  },
  {
    name: "Carbon Fiber Artisans",
    title: "Modena, Italy",
    quote: "Layers of carbon are laid by hand, strand by strand, until the body breathes with strength.",
    icon: "◈",
  },
  {
    name: "AMG Engine Masters",
    title: "Stuttgart, Germany",
    quote: "Each V12 is assembled by a single engineer, who signs it before it leaves the bench.",
    icon: "⬡",
  },
  {
    name: "Interior Craftsmen",
    title: "Atelier Pagani",
    quote: "The cockpit is stitched in the finest leather and machined aluminum — a cabin worthy of the art outside.",
    icon: "◇",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const cardVariants: import("framer-motion").Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

export default function CraftsmenSection() {
  return (
    <section id="craftsmen" className="relative w-full py-36 px-6 bg-pagani-secondary overflow-hidden">
      {/* Decorative line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-transparent to-pagani-bronze/50" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-pagani-bronze uppercase tracking-[0.3em] text-sm mb-4">The Hands Behind the Legend</p>
          <h2 className="text-5xl md:text-6xl font-bold text-pagani-metallic tracking-tight">
            Masters of Their Craft
          </h2>
          <div className="mx-auto mt-6 w-24 h-px bg-gradient-to-r from-transparent via-pagani-bronze to-transparent" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {craftsmen.map((c) => (
            <motion.div
              key={c.name}
              variants={cardVariants}
              className="group relative flex flex-col p-8 border border-white/5 bg-pagani-bg/60 backdrop-blur-sm rounded-2xl hover:border-pagani-bronze/40 hover:bg-pagani-bg/80 transition-all duration-500 cursor-default"
            >
              {/* Top glow on hover */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-pagani-bronze/0 to-transparent group-hover:via-pagani-bronze/60 transition-all duration-500" />

              <span className="text-3xl text-pagani-gold mb-6 block">{c.icon}</span>
              <h3 className="text-lg font-bold text-pagani-metallic mb-1 tracking-wide">{c.name}</h3>
              <p className="text-xs uppercase tracking-widest text-pagani-bronze mb-6">{c.title}</p>
              <p className="text-pagani-metallic/60 text-sm leading-relaxed italic">"{c.quote}"</p>

              {/* Bottom accent line */}
              <div className="mt-auto pt-8">
                <div className="w-8 h-px bg-pagani-bronze/40 group-hover:w-full transition-all duration-700" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Decorative line bottom */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-t from-transparent to-pagani-bronze/50" />
    </section>
  );
}
