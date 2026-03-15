"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import Link from "next/link";

interface NavbarProps {
  onDiscoverClick?: () => void;
}

export default function Navbar({ onDiscoverClick }: NavbarProps) {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const navLinks = [
    { label: "Overview", href: "#hero" },
    { label: "Engineering", href: "#engineering" },
    { label: "Performance", href: "#performance" },
    { label: "Craftsmanship", href: "#craftsmen" },
    { label: "Specifications", href: "#specifications" },
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 transition-all duration-500 ${isScrolled
        ? "bg-pagani-bg/90 backdrop-blur-md border-b border-white/10"
        : "bg-gradient-to-b from-black/80 via-black/40 to-transparent pb-8"
        }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Left: Logo */}
      <div className="flex-1">
        <Link
          href="/"
          className="text-white font-bold text-xl tracking-widest uppercase transition-opacity hover:opacity-80"
        >
          PAGANI
        </Link>
      </div>

      {/* Center: Navigation Links */}
      <nav className="hidden md:flex flex-1 justify-center space-x-8">
        {navLinks.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="text-sm text-pagani-metallic/70 hover:text-white transition-colors uppercase tracking-wider relative group"
          >
            {item.label}
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-pagani-bronze transition-all duration-300 group-hover:w-full" />
          </a>
        ))}
      </nav>

      {/* Right: CTA */}
      <div className="flex-1 flex justify-end">
        <button
          id="navbar-discover-btn"
          onClick={onDiscoverClick}
          className="text-sm font-medium uppercase tracking-widest text-white px-6 py-2 rounded-full border border-pagani-bronze/30 bg-pagani-bronze/10 hover:bg-pagani-bronze/20 transition-colors"
        >
          Discover Zonda
        </button>
      </div>
    </motion.header>
  );
}
