"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cookie, Truck, ShieldCheck, RefreshCcw } from "lucide-react";

interface FinalCTAProps {
  onOrderNow: () => void;
}

const FinalCTA: React.FC<FinalCTAProps> = ({ onOrderNow }) => {
  return (
    <section className="py-24 bg-brand-cream relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-gold/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 text-center space-y-12 relative z-10">
        <div className="space-y-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.5em] text-brand-gold">Your Last Step</p>
          <h2 
            className="text-5xl md:text-7xl font-black text-brand-brown leading-tight"
            style={{ fontFamily: 'Outfit, serif' }}
          >
            Your next favorite cookie <br /> <span className="text-brand-gold italic">is one order away.</span>
          </h2>
          <p className="text-brand-brown/50 text-lg max-w-xl mx-auto leading-relaxed">
            Join thousands of cookie lovers and experience the crunch that everyone is obsessed with. Baked fresh, just for you.
          </p>
        </div>

        {/* Action Button */}
        <motion.button
          whileHover={{ scale: 1.05, y: -4 }}
          whileTap={{ scale: 0.98 }}
          onClick={onOrderNow}
          className="group relative inline-flex items-center gap-4 bg-brand-brown text-white px-10 py-5 rounded-2xl shadow-2xl hover:shadow-brand-brown/20 transition-all duration-300 font-bold text-lg cursor-pointer"
        >
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-brand-gold transition-colors">
            <Cookie className="w-5 h-5" />
          </div>
          Create Your Box
        </motion.button>

        {/* Small Trust Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 pt-10 border-t border-brand-tan/10">
          {[
            { icon: <Truck className="w-4 h-4" />, label: "Express Delivery" },
            { icon: <ShieldCheck className="w-4 h-4" />, label: "Secure Payment" },
            { icon: <RefreshCcw className="w-4 h-4" />, label: "Fresh Guarantees" },
            { icon: <Cookie className="w-4 h-4" />, label: "Zero Additives" }
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition-opacity">
              <div className="w-8 h-8 rounded-full bg-brand-brown/5 flex items-center justify-center text-brand-brown">
                {item.icon}
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-brown">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
