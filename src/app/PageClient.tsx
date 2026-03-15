"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import CanvasSequence from "@/components/CanvasSequence";
import ScrollSection from "@/components/ScrollSection";
import SmoothScroller from "@/components/SmoothScroller";
import CraftsmenSection from "@/components/CraftsmenSection";
import SpecsSection from "@/components/SpecsSection";
import LeadForm from "@/components/LeadForm";
import Footer from "@/components/Footer";

export default function PageClient() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <SmoothScroller>
      <main className="relative bg-pagani-bg w-full">
        <Navbar onDiscoverClick={() => setIsFormOpen(true)} />

        {/* Lead Form Modal */}
        <LeadForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />

        {/* ── SCROLLYTELLING SECTION ── */}
        <div className="relative">
          {/* The canvas sits behind the scroll context */}
          <div className="absolute top-0 left-0 w-full h-[500vh] z-0 pointer-events-none">
            <CanvasSequence />
          </div>

          {/* Scroll Content overlays */}
          <div className="relative z-10 w-full flex flex-col h-[500vh]">
            {/* Section 1: Hero (0-15%) */}
            <section id="hero" className="flex-1">
              <ScrollSection align="center">
                <h1 className="text-6xl md:text-8xl font-bold tracking-tighter uppercase text-pagani-metallic mb-4">
                  Pagani Zonda
                </h1>
                <h2 className="text-xl md:text-3xl text-pagani-bronze tracking-wide mb-6">
                  Engineering, sculpted into art.
                </h2>
                <p className="text-pagani-metallic/60 text-lg">
                  The hypercar that redefined automotive craftsmanship.
                </p>
              </ScrollSection>
            </section>

            {/* Section 2: Engineering / Body (15-40%) */}
            <section id="engineering" className="flex-1">
              <ScrollSection align="left">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-bronze">
                  Handcrafted carbon fiber perfection
                </h2>
                <div className="space-y-4 text-pagani-metallic/70 text-lg">
                  <p>Every Zonda begins as raw carbon fiber.</p>
                  <p>Each component is sculpted, layered, and engineered by hand in Modena.</p>
                  <p>Lightweight strength meets obsessive craftsmanship.</p>
                </div>
              </ScrollSection>
            </section>

            {/* Section 3: Engine (40-65%) */}
            <section id="engine" className="flex-1">
              <ScrollSection align="right">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-bronze">
                  The heart of the Zonda
                </h2>
                <div className="space-y-4 text-pagani-metallic/70 text-lg">
                  <p>Hand-built naturally aspirated AMG V12.</p>
                  <p>Explosive power, delivered with mechanical purity.</p>
                  <p>Every throttle input becomes symphonic.</p>
                </div>
              </ScrollSection>
            </section>

            {/* Section 4: Performance / Aero (65-85%) */}
            <section id="performance" className="flex-1">
              <ScrollSection align="left">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-bronze">
                  Aerodynamics engineered for emotion
                </h2>
                <div className="space-y-4 text-pagani-metallic/70 text-lg">
                  <p>Active aerodynamics shape airflow with precision.</p>
                  <p>Carbon-ceramic braking delivers relentless stopping power.</p>
                  <p>Every detail exists for speed, balance, and control.</p>
                </div>
              </ScrollSection>
            </section>

            {/* Section 5: CTA (85-100%) */}
            <section id="discover" className="flex-1 flex flex-col justify-end pb-32">
              <ScrollSection align="center">
                <h2 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase text-white mb-2">
                  A machine.
                </h2>
                <h2 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase text-pagani-bronze mb-12">
                  A masterpiece.
                </h2>
                <p className="text-2xl text-pagani-metallic/80 uppercase tracking-widest mb-12">
                  Pagani Zonda
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                  <button
                    id="btn-explore-zonda"
                    onClick={() => setIsFormOpen(true)}
                    className="px-10 py-4 bg-pagani-bronze text-white uppercase tracking-widest font-semibold text-sm hover:bg-pagani-gold transition-colors duration-300"
                  >
                    Explore the Zonda
                  </button>
                  <a
                    href="#specifications"
                    className="px-10 py-4 border border-pagani-bronze/50 text-pagani-metallic uppercase tracking-widest font-semibold text-sm hover:bg-pagani-bronze/10 transition-colors duration-300 text-center"
                  >
                    View Specifications
                  </a>
                </div>
              </ScrollSection>
            </section>
          </div>
        </div>

        {/* ── STATIC SECTIONS BELOW SCROLL ── */}
        <CraftsmenSection />
        <SpecsSection />
        <Footer />
      </main>
    </SmoothScroller>
  );
}
