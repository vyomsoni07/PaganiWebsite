"use client";

import { motion } from "framer-motion";

const specs = [
  { label: "Engine", value: "7.3L AMG V12", sub: "Naturally Aspirated" },
  { label: "Power", value: "760 HP", sub: "at 7,200 RPM" },
  { label: "Torque", value: "780 Nm", sub: "at 5,500 RPM" },
  { label: "0 – 100 km/h", value: "3.3 s", sub: "Launch Control" },
  { label: "Top Speed", value: "350 km/h", sub: "Electronically Limited" },
  { label: "Weight", value: "1,070 kg", sub: "Carbon Monocoque" },
  { label: "Transmission", value: "6-Speed", sub: "Sequential Gearbox" },
  { label: "Downforce", value: "750 kg", sub: "at 300 km/h" },
  { label: "Production", value: "140 Units", sub: "All Hand-Built" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const rowVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, easing: "easeOut" } },
};

export default function SpecsSection() {
  return (
    <section id="specifications" className="relative w-full py-36 px-6 bg-pagani-bg overflow-hidden">
      {/* Background decorative text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="text-[20vw] font-black text-white/[0.015] uppercase tracking-tighter whitespace-nowrap">
          ZONDA
        </span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-pagani-bronze uppercase tracking-[0.3em] text-sm mb-4">Technical Excellence</p>
          <h2 className="text-5xl md:text-6xl font-bold text-pagani-metallic tracking-tight">
            Specifications
          </h2>
          <div className="mx-auto mt-6 w-24 h-px bg-gradient-to-r from-transparent via-pagani-bronze to-transparent" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Specs grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="space-y-0 border border-white/5 rounded-2xl overflow-hidden"
          >
            {specs.map((s, i) => (
              <motion.div
                key={s.label}
                variants={rowVariants}
                className={`group flex items-center justify-between px-8 py-5 border-b border-white/5 last:border-b-0 hover:bg-pagani-secondary/60 transition-colors duration-300 ${i % 2 === 0 ? "bg-pagani-bg/80" : "bg-pagani-secondary/30"}`}
              >
                <div>
                  <p className="text-xs uppercase tracking-widest text-pagani-bronze mb-0.5">{s.label}</p>
                  <p className="text-pagani-metallic/50 text-xs">{s.sub}</p>
                </div>
                <span className="text-2xl font-bold text-pagani-metallic tracking-tight group-hover:text-pagani-gold transition-colors duration-300">
                  {s.value}
                </span>
              </motion.div>
            ))}
          </motion.div>

          {/* Highlight stat */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col gap-8"
          >
            {/* Big stat */}
            <div className="relative p-10 border border-pagani-bronze/20 rounded-2xl bg-pagani-secondary/40 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-pagani-bronze/5 to-transparent" />
              <p className="text-pagani-bronze uppercase tracking-widest text-xs mb-2">Maximum Power</p>
              <p className="text-8xl font-black text-pagani-metallic tracking-tighter leading-none">760</p>
              <p className="text-4xl text-pagani-gold font-light tracking-widest mt-1">HP</p>
              <p className="mt-6 text-pagani-metallic/50 text-sm leading-relaxed">
                Produced by a hand-assembled 7.3-litre AMG V12 engine that screams to 7,800 RPM with zero compromise on mechanical purity.
              </p>
            </div>

            {/* Secondary stat */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-8 border border-white/5 rounded-2xl bg-pagani-secondary/40 text-center hover:border-pagani-bronze/30 transition-colors duration-300">
                <p className="text-5xl font-black text-pagani-metallic">3.3<span className="text-pagani-bronze text-2xl">s</span></p>
                <p className="text-xs uppercase tracking-widest text-pagani-metallic/40 mt-2">0–100 km/h</p>
              </div>
              <div className="p-8 border border-white/5 rounded-2xl bg-pagani-secondary/40 text-center hover:border-pagani-bronze/30 transition-colors duration-300">
                <p className="text-5xl font-black text-pagani-metallic">350<span className="text-pagani-bronze text-2xl">+</span></p>
                <p className="text-xs uppercase tracking-widest text-pagani-metallic/40 mt-2">Top Speed km/h</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
