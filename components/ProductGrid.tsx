"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight, Star, ShoppingCart } from "lucide-react";
import { products, Product } from "@/data/products";

interface ProductGridProps {
  onSelectProduct: (index: number) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ onSelectProduct }) => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.4em] text-brand-brown/40">The Selection</p>
            <h2 
              className="text-4xl md:text-5xl font-black text-brand-brown leading-tight"
              style={{ fontFamily: 'Outfit, serif' }}
            >
              Cookies worth <br /> <span className="text-brand-gold">obsessing</span> over
            </h2>
          </div>
          <p className="max-w-xs text-brand-brown/50 text-sm leading-relaxed pb-2 border-b border-brand-tan/10">
            Handpicked seasonal flavors crafted for the ultimate cookie connoisseur.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((p, idx) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * idx, duration: 0.6 }}
              className="group cursor-pointer"
              onClick={() => onSelectProduct(idx)}
            >
              {/* Image Card */}
              <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-brand-cream/30 mb-6 group-hover:shadow-2xl group-hover:shadow-brand-brown/10 transition-all duration-700">
                {/* Badge */}
                <div className="absolute top-6 left-6 z-10">
                  <span className="bg-brand-brown text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
                    {idx === 0 ? "Best Seller" : "Seasonal"}
                  </span>
                </div>

                {/* Rating */}
                <div className="absolute top-6 right-6 z-10 flex items-center gap-1 bg-white/80 backdrop-blur-md px-2 py-1 rounded-full border border-white/20">
                  <Star className="w-3 h-3 text-brand-gold fill-brand-gold" />
                  <span className="text-[10px] font-bold text-brand-brown">4.9</span>
                </div>

                {/* Product Image */}
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />

                {/* Overlay on hover */}
                <div className="absolute inset-x-0 bottom-0 p-8 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <div className="bg-white/95 backdrop-blur-xl p-6 rounded-3xl shadow-2xl border border-white/20 flex items-center justify-between">
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-widest text-brand-gold mb-1">Price</p>
                      <p className="text-xl font-black text-brand-brown">₹{p.price}</p>
                    </div>
                    <button className="w-12 h-12 rounded-full bg-brand-brown text-white flex items-center justify-center hover:bg-brand-gold transition-colors">
                      <ShoppingCart className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Text Meta */}
              <div className="space-y-2 px-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-black text-brand-brown" style={{ fontFamily: 'Outfit, serif' }}>{p.name}</h3>
                  <div className="w-8 h-8 rounded-full border border-brand-tan/20 flex items-center justify-center group-hover:bg-brand-brown group-hover:border-brand-brown group-hover:text-white transition-all duration-300">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-sm text-brand-brown/50 leading-relaxed line-clamp-2">
                  {p.description}
                </p>
                <div className="flex gap-4 pt-1">
                  {p.stats.slice(0, 2).map((s, i) => (
                    <div key={i} className="flex gap-1.5 items-center">
                      <div className="w-1 h-1 rounded-full bg-brand-gold" />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-brand-brown/30">{s.label}: {s.val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
