"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import ProductCookieScroll from "@/components/ProductCookieScroll";
import ProductTextOverlays from "@/components/ProductTextOverlays";
import ProductDetails from "@/components/ProductDetails";
import BuyNowSection from "@/components/BuyNowSection";
import BrandStory from "@/components/BrandStory";
import ProductGrid from "@/components/ProductGrid";
import Testimonials from "@/components/Testimonials";
import FinalCTA from "@/components/FinalCTA";
import { products } from "@/data/products";
import Image from "next/image";

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const detailsRef = useRef<HTMLElement>(null);
  const currentProduct = products[currentIndex];

  const handleNext = () => {
    if (currentIndex < products.length - 1) {
      setCurrentIndex((prev: number) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev: number) => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const jumpToFlavor = (index: number) => {
    setCurrentIndex(index);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToDetails = () => {
    detailsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="relative min-h-screen bg-brand-cream">
      <Navbar />

      {/* ── Flavor pill ─────────────────────────── */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
        <div className="flex items-center gap-3 px-5 py-3 bg-white/90 backdrop-blur-xl border border-brand-tan/30 rounded-full shadow-2xl shadow-brand-brown/10">
          <button
            id="prev-flavor"
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="p-1.5 rounded-full cursor-pointer transition-all disabled:opacity-30 hover:bg-brand-cream"
            aria-label="Previous flavor"
          >
            <ChevronLeft className="w-4 h-4 text-brand-brown" />
          </button>

          <div className="flex items-center gap-2">
            {products.map((p, idx) => (
              <button
                key={p.id}
                id={`flavor-${idx}`}
                onClick={() => jumpToFlavor(idx)}
                className={[
                  "whitespace-nowrap px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer",
                  currentIndex === idx
                    ? "bg-brand-brown text-white shadow-md"
                    : "text-brand-brown/50 hover:text-brand-brown hover:bg-brand-cream",
                ].join(" ")}
              >
                {p.name}
              </button>
            ))}
          </div>

          <button
            id="next-flavor"
            onClick={handleNext}
            disabled={currentIndex === products.length - 1}
            className="p-1.5 rounded-full cursor-pointer transition-all disabled:opacity-30 hover:bg-brand-cream"
            aria-label="Next flavor"
          >
            <ChevronRight className="w-4 h-4 text-brand-brown" />
          </button>
        </div>
      </div>

      {/* ── Main content ─────────────────────────── */}
      {/* Restored Hero section with 3D Scroll */}
      <ProductCookieScroll folderPath={currentProduct.folderPath}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentProduct.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45 }}
            className="w-full h-full"
          >
            <ProductTextOverlays product={currentProduct} />
          </motion.div>
        </AnimatePresence>
      </ProductCookieScroll>

      {/* Details + Buy Section */}
      <section
        ref={detailsRef}
        className="relative z-30 bg-white scroll-mt-20 overflow-hidden"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentProduct.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45 }}
          >
            <ProductDetails product={currentProduct} />
            <div className="max-w-7xl mx-auto px-6 pb-20">
              <BuyNowSection product={currentProduct} />
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* New Storytelling / About Section */}
      <BrandStory />

      {/* New Shop Selection Grid */}
      <ProductGrid onSelectProduct={jumpToFlavor} />

      {/* New Testimonials Social Proof */}
      <Testimonials />

      {/* New Final CTA */}
      <FinalCTA onOrderNow={scrollToDetails} />

      {/* Stunning Editorial Next Up transition matching mockup */}
      {currentIndex < products.length - 1 && (
        <section className="py-32 px-6 bg-white border-t border-brand-tan/10 overflow-hidden text-center">
          <div className="max-w-4xl mx-auto space-y-12">
            <p className="text-brand-brown/40 font-bold tracking-[0.4em] uppercase text-[10px]">
              Discover More
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-12 pt-6">
              {/* Circular thumbnail with large glow shadow */}
              <div className="relative w-40 h-40 group cursor-pointer" onClick={handleNext}>
                  <div className="absolute inset-0 bg-brand-brown/10 rounded-full scale-110 blur-2xl group-hover:scale-125 transition-transform duration-700" />
                  <div className="relative w-full h-full rounded-full border-4 border-white shadow-2xl overflow-hidden ring-1 ring-brand-tan/20">
                    <Image
                      src={products[currentIndex + 1].image}
                      alt={products[currentIndex + 1].name}
                      fill
                      className="object-cover scale-110 group-hover:scale-125 transition-transform duration-700"
                    />
                  </div>
              </div>

              <div className="text-center md:text-left space-y-4 max-w-lg">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gold">
                  Next up
                </p>
                <h3
                  className="text-6xl md:text-8xl font-black text-brand-brown hover:text-brand-gold transition-colors duration-500 cursor-pointer"
                  style={{ fontFamily: "Outfit, serif", letterSpacing: "-0.04em" }}
                  onClick={handleNext}
                >
                  {products[currentIndex + 1].name}
                </h3>
              </div>

                <button 
                onClick={handleNext}
                className="w-20 h-20 rounded-full border-2 border-brand-brown/10 flex items-center justify-center hover:bg-brand-brown hover:text-white transition-all duration-500 hover:shadow-2xl hover:shadow-brand-brown/20"
              >
                <ChevronRight className="w-8 h-8" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="py-24 px-6 border-t border-brand-tan/10 text-center bg-white relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-brand-gold/5 blur-[100px] rounded-full" />
        
        <div className="max-w-4xl mx-auto space-y-8 relative z-10 transition-opacity">
          <h2
            className="text-4xl font-black text-brand-brown"
            style={{ fontFamily: "Outfit, serif", letterSpacing: "-0.02em" }}
          >
            Crumb <span className="text-brand-gold">&amp;</span> Canvas
          </h2>
          <p className="text-brand-brown/50 text-sm max-w-lg mx-auto leading-relaxed italic">
            "Handcrafted with love, baked with art. Each cookie is a canvas, and every bite is a stroke of perfection."
          </p>
          
          <div className="flex justify-center gap-12 text-brand-brown/40 text-xs font-bold uppercase tracking-[0.4em]">
            {["Instagram", "Twitter", "Admin", "Wholesale"].map((label, idx) => (
              <a 
                key={idx} 
                href={label === "Admin" ? "/admin" : "#"} 
                className="hover:text-brand-gold transition-colors duration-300"
              >
                {label}
              </a>
            ))}
          </div>
          
          <div className="pt-10 flex flex-col items-center gap-4">
            <div className="w-12 h-px bg-brand-tan/20" />
            <p className="text-brand-brown/20 text-[10px] font-bold uppercase tracking-[0.2em]">
              © 2026 Crumb &amp; Canvas Artisanal Bakery. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
