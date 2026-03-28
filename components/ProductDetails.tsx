"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Product } from '@/data/products';
import { CheckCircle2, Star, Zap, Info } from 'lucide-react';

interface ProductDetailsProps {
  product: Product;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ product }) => {
  return (
    <div className="py-20 px-6 max-w-7xl mx-auto space-y-24">
      {/* Description Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-gold/10 border border-brand-gold/30 rounded-full text-brand-brown text-xs font-bold uppercase tracking-widest">
            <Star className="w-3 h-3 fill-brand-gold text-brand-gold" />
            Artisanal Excellence
          </div>
          <h2 className="text-4xl md:text-5xl font-outfit font-bold text-brand-brown-dark leading-tight">
            {product.detailsSection.title}
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed font-inter">
            {product.detailsSection.description}
          </p>
          
          <div className="grid grid-cols-2 gap-4 pt-4">
            {product.features.map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-brand-cream/20 border border-brand-cream hover:bg-brand-cream/40 transition-colors">
                <CheckCircle2 className="w-5 h-5 text-brand-brown" />
                <span className="text-sm font-bold text-brand-brown-dark whitespace-nowrap">{feature}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl bg-brand-cream group"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-brown/10 to-transparent group-hover:scale-110 transition-transform duration-700" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="p-8 bg-white/30 backdrop-blur-md rounded-2xl border border-white/40 text-center space-y-2 max-w-[250px] shadow-lg">
              <Zap className="w-8 h-8 text-brand-gold mx-auto fill-brand-gold" />
              <p className="text-xs font-bold uppercase tracking-widest text-brand-brown-dark">Batch Processed</p>
              <p className="text-lg font-outfit font-bold text-brand-brown-dark italic">Small Batches. Infinite Love.</p>
            </div>
          </div>
          <div className="absolute bottom-6 left-6 right-6 p-4 bg-brand-brown-dark/80 backdrop-blur-sm rounded-xl text-white text-xs font-medium flex items-center gap-3 border border-white/10">
            <Info className="w-4 h-4 text-brand-gold" />
            Real Ingredients, No Artificial Preservatives
          </div>
        </motion.div>
      </section>

      {/* Stats Grid */}
      <section>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {product.stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="p-8 rounded-2xl bg-white border border-brand-cream shadow-sm hover:shadow-xl transition-all hover:-translate-y-2 group text-center space-y-3"
            >
              <p className="text-sm font-bold text-brand-brown uppercase tracking-widest group-hover:text-brand-gold transition-colors">{stat.label}</p>
              <p className="text-5xl font-outfit font-black text-brand-brown-dark group-hover:scale-110 transition-transform">{stat.val}</p>
              <div className="w-12 h-1 bg-brand-cream mx-auto group-hover:w-24 transition-all duration-500 rounded-full" />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProductDetails;
