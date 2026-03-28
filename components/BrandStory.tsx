"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star, ShieldCheck, Heart } from "lucide-react";

const BrandStory: React.FC = () => {
  return (
    <section className="py-24 bg-brand-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left: Circular Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center lg:justify-start"
          >
            {/* The circular image layout from reference */}
            <div className="relative w-[320px] h-[320px] md:w-[460px] md:h-[460px] rounded-full overflow-hidden border-8 border-white shadow-2xl">
              <Image
                src="/images/artisan-baker.jpg"
                alt="Artisan baker at work"
                fill
                className="object-cover"
              />
            </div>
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, x: 20, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute -bottom-6 -right-6 md:bottom-10 md:right-0 bg-white p-5 rounded-2xl shadow-xl space-y-2 border border-brand-tan/10"
            >
              <div className="w-10 h-10 bg-brand-gold/10 rounded-full flex items-center justify-center">
                <Star className="w-5 h-5 text-brand-gold fill-brand-gold" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-brand-brown/40">Established</p>
                <p className="text-sm font-bold text-brand-brown">Since 2012</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Text Story */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-8"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.4em] text-brand-brown/40">Our Philosophy</p>
            <h2 
              className="text-4xl md:text-6xl font-black text-brand-brown leading-[1.05]"
              style={{ fontFamily: 'Outfit, serif' }}
            >
              Baked with <span className="text-brand-gold">obsession</span>, not a factory.
            </h2>
            <div className="space-y-6 max-w-lg">
              <p className="text-brand-brown/70 leading-relaxed text-lg italic">
                "We believe every cookie is a canvas for art. No mass production. No compromises. Just artisanal passion in every crumb."
              </p>
              <p className="text-brand-brown/60 leading-relaxed">
                Starting from a small artisan kitchen, Crumb & Canvas was born out of a desire for authentic, rich, and high-quality cookies that tell a story. Each batch is baked to order, ensuring the freshest, most flavorful experience possible.
              </p>
            </div>
            <button className="text-[11px] font-bold uppercase tracking-widest text-brand-brown border-b-2 border-brand-gold pb-1 hover:text-brand-gold transition-colors">
              Explore Our Heritage →
            </button>
          </motion.div>
        </div>

        {/* Bottom Feature Grid (01, 02, 03) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { 
              num: "01", 
              title: "Indulgent Recipes", 
              desc: "Carefully curated ingredients blended using heritage baking techniques.",
              icon: <Star className="w-5 h-5" />
            },
            { 
              num: "02", 
              title: "Ethically Sourced", 
              desc: "From Belgian cocoa to local farm butter, we prioritize quality and ethics.",
              icon: <ShieldCheck className="w-5 h-5" />
            },
            { 
              num: "03", 
              title: "Crafted with Love", 
              desc: "Every cookie is hand-stamped and hand-packed with individual care.",
              icon: <Heart className="w-5 h-5" />
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i, duration: 0.6 }}
              className="group p-8 rounded-3xl bg-white/40 border border-brand-tan/10 hover:bg-white hover:shadow-2xl hover:shadow-brand-brown/5 transition-all duration-500"
            >
              <span className="block text-4xl font-black text-brand-gold/20 group-hover:text-brand-gold/40 transition-colors mb-4">{item.num}</span>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-brand-brown/5 flex items-center justify-center text-brand-brown group-hover:bg-brand-brown group-hover:text-white transition-colors">
                  {item.icon}
                </div>
                <h3 className="font-bold text-brand-brown uppercase tracking-widest text-[13px]">{item.title}</h3>
              </div>
              <p className="text-sm text-brand-brown/50 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandStory;
