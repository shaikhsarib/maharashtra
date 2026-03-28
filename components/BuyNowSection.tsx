"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, CheckCircle, ShoppingCart } from 'lucide-react';
import { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/utils/formatPrice';

interface BuyNowSectionProps {
  product: Product;
}

const BuyNowSection: React.FC<BuyNowSectionProps> = ({ product }) => {
  const { addToCart, setCartOpen } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [showToast, setShowToast] = useState(false);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setShowToast(true);
    setCartOpen(true); // Open the drawer immediately
    setTimeout(() => setShowToast(false), 3000);
  };

  const increment = () => setQuantity(prev => Math.min(prev + 10, 50));
  const decrement = () => setQuantity(prev => Math.max(prev - 1, 1));

  return (
    <div className="relative bg-white/50 backdrop-blur-md rounded-2xl p-6 border border-brand-cream shadow-sm hover:shadow-md transition-shadow">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        {/* Price & Unit */}
        <div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-outfit font-bold text-brand-brown-dark">{formatPrice(product.price)}</span>
            <span className="text-sm text-gray-500">{product.buyNowSection.unit}</span>
          </div>
          <p className="text-xs text-brand-brown font-medium mt-1 uppercase tracking-wider">
            {product.buyNowSection.deliveryPromise}
          </p>
        </div>

        {/* Quantity Selector */}
        <div className="flex items-center gap-4">
          <div className="flex items-center border-2 border-brand-cream rounded-xl bg-white overflow-hidden p-1 shadow-inner">
            <button 
              onClick={decrement}
              className="p-2 hover:bg-brand-cream transition-colors text-brand-brown-dark rounded-lg active:scale-95"
            >
              <Minus className="w-5 h-5" />
            </button>
            <span className="px-5 font-bold text-lg min-w-[50px] text-center text-brand-brown-dark">
              {quantity}
            </span>
            <button 
              onClick={increment}
              className="p-2 hover:bg-brand-cream transition-colors text-brand-brown-dark rounded-lg active:scale-95"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <button 
            onClick={handleAddToCart}
            className="w-full sm:w-auto px-8 py-3.5 bg-brand-cream text-brand-brown-dark font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-brand-gold/20 transition-all duration-300 active:scale-95 shadow-sm"
          >
            <ShoppingCart className="w-5 h-5" />
            Add to Cart
          </button>
          <button 
            onClick={handleAddToCart} // In this demo, Buy Now also adds to cart then opens drawer (drawer logic handled by toast/badge)
            className="w-full sm:w-auto px-10 py-3.5 bg-brand-brown text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:bg-brand-brown-dark transition-all duration-300 active:scale-95"
          >
            Buy Now
          </button>
        </div>
      </div>

      {/* Policy Snippet */}
      <div className="mt-4 pt-4 border-t border-brand-cream/50 text-[10px] text-gray-400 italic text-center uppercase tracking-[2px]">
        {product.buyNowSection.returnPolicy}
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="absolute -top-16 left-1/2 -translate-x-1/2 bg-brand-brown-dark text-white px-4 py-2 rounded-full flex items-center gap-3 shadow-2xl z-[100] whitespace-nowrap"
          >
            <CheckCircle className="w-4 h-4 text-brand-gold" />
            <span className="text-sm font-bold">Added {quantity} {product.name} to cart!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BuyNowSection;
