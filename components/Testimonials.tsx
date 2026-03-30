"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Aisha Sharma",
    role: "Verified Health Coach",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aisha",
    content: "I ordered a box for my sister's birthday thinking it'd be a nice gift. She called me crying—in a good way. The Almond Sticks are the single best thing I have ever tasted.",
    metric: "4th reorder",
    product: "Almond Stick"
  },
  {
    name: "James Tan",
    role: "Culinary Enthusiast",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
    content: "The texture is what sets them apart. That perfect balance between a crisp edge and a soft, chewy center. You can taste the quality of the butter immediately in the Choco Chips.",
    metric: "Regular Subscriber",
    product: "Choco Chips"
  },
  {
    name: "Elena Rossi",
    role: "Food Photographer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena",
    content: "Not only do they taste incredible, but they are visually stunning. The craftsmanship is evident in every single cookie. A true artisan experience.",
    metric: "Top Reviewer",
    product: "Shrewsbury"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-[#1A0F08] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-10 mb-16">
          <div className="space-y-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-gold/60">Real Opinions</p>
            <h2 
              className="text-4xl md:text-5xl font-black leading-tight"
              style={{ fontFamily: 'Outfit, serif' }}
            >
              People who tried one box <br /> <span className="text-brand-gold">and ordered three more.</span>
            </h2>
          </div>
          
          {/* Main Metric Highlight */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[2rem] flex items-center gap-6 shadow-2xl">
            <div className="text-right">
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">Average Rating</p>
              <p className="text-4xl font-black text-brand-gold" style={{ fontFamily: 'Outfit, serif' }}>4.9 / 5</p>
            </div>
            <div className="h-12 w-px bg-white/10" />
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-[#1A0F08] bg-brand-tan overflow-hidden">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`} alt="User" />
                </div>
              ))}
              <div className="w-10 h-10 rounded-full border-2 border-[#1A0F08] bg-brand-gold flex items-center justify-center text-[10px] font-bold">+12k</div>
            </div>
          </div>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="relative p-10 rounded-[2.5rem] bg-white/5 border border-white/5 hover:bg-white/10 hover:border-brand-gold/20 transition-all duration-500 group overflow-hidden"
            >
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 blur-[60px] group-hover:bg-brand-gold/20 transition-all duration-700" />
              
              {/* Quote Mark */}
              <Quote className="absolute top-8 right-8 w-12 h-12 text-white/5 group-hover:text-brand-gold/10 transition-colors" />

              <div className="space-y-6 relative z-10">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map(i => (
                    <Star key={i} className="w-3 h-3 text-brand-gold fill-brand-gold" />
                  ))}
                </div>

                <p className="text-lg leading-relaxed text-white/80 font-medium italic">
                  "{t.content}"
                </p>

                <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-white/20">
                    <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">{t.name}</h4>
                    <p className="text-[10px] uppercase tracking-widest text-white/40">{t.role}</p>
                  </div>
                </div>

                {/* Metric Footer */}
                <div className="flex justify-between items-center pt-2">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">{t.metric}</span>
                  </div>
                  <span className="text-[10px] text-white/30 uppercase tracking-[2px]">{t.product}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Brand Summary Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 pt-20 border-t border-white/5 mt-20 text-center">
          {[
            { tag: "Shipments", val: "4,000+" },
            { tag: "Avg Rating", val: "4.9 / 5" },
            { tag: "Repeat Users", val: "68%" },
            { tag: "Bad Batches", val: "0" }
          ].map((stat, i) => (
            <div key={i} className="space-y-2">
              <p className="text-4xl font-black text-white" style={{ fontFamily: 'Outfit, serif' }}>{stat.val}</p>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30">{stat.tag}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
