"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/utils/formatPrice';
import Image from 'next/image';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  
  // Checkout form state
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
  });

  const shipping = cartTotal > 500 ? 0 : 50;
  const tax = cartTotal * 0.18;
  const grandTotal = cartTotal + shipping + tax;

  const handleCheckout = () => {
    if (!formData.name || !formData.address || !formData.phone) return;
    setIsCheckingOut(true);
    setTimeout(() => {
      setStep('success');
      setIsCheckingOut(false);
    }, 2000);
  };

  const resetAndClose = () => {
    if (step === 'success') clearCart();
    setStep('cart');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-[100] backdrop-blur-sm"
          />

          {/* Drawer Content */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full md:w-[450px] bg-white z-[101] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-brand-cream">
              <div className="flex items-center gap-3">
                {step === 'checkout' && (
                   <button 
                    onClick={() => setStep('cart')}
                    className="p-1 -ml-2 hover:bg-brand-cream rounded-full transition-colors mr-2 text-brand-brown-dark"
                  >
                    <ArrowRight className="w-5 h-5 rotate-180" />
                  </button>
                )}
                <ShoppingBag className="w-6 h-6 text-brand-brown" />
                <h2 className="text-xl font-outfit font-bold text-brand-brown-dark">
                  {step === 'cart' && "Your Cookie Cart"}
                  {step === 'checkout' && "Delivery Information"}
                  {step === 'success' && "Order Confirmed!"}
                </h2>
              </div>
              <button 
                onClick={resetAndClose}
                className="p-2 hover:bg-brand-cream rounded-full transition-colors transition-transform active:scale-95"
              >
                <X className="w-6 h-6 text-brand-brown-dark" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <AnimatePresence mode="wait">
                {step === 'cart' && (
                  <motion.div 
                    key="cart-items"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-6"
                  >
                    {cartItems.length > 0 ? (
                      cartItems.map((item) => (
                        <div key={item.id} className="flex gap-4 group">
                          <div className="relative w-24 h-24 bg-brand-cream rounded-xl overflow-hidden shadow-inner flex-shrink-0">
                            <Image src={item.image} alt={item.name} fill className="object-cover" />
                          </div>
                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <div className="flex justify-between">
                                <h3 className="font-bold text-brand-brown-dark">{item.name}</h3>
                                <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                              <p className="text-sm text-gray-500">{item.subName}</p>
                            </div>
                            <div className="flex items-center justify-between mt-2">
                              <div className="flex items-center border border-brand-cream rounded-lg overflow-hidden">
                                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 px-2 hover:bg-brand-cream text-brand-brown-dark"><Minus className="w-4 h-4" /></button>
                                <span className="px-3 py-1 font-bold text-sm min-w-[30px] text-center text-brand-brown-dark">{item.quantity}</span>
                                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 px-2 hover:bg-brand-cream text-brand-brown-dark"><Plus className="w-4 h-4" /></button>
                              </div>
                              <p className="font-bold text-brand-brown-dark">{formatPrice(item.price * item.quantity)}</p>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="h-[400px] flex flex-col items-center justify-center text-center space-y-4 opacity-50">
                        <div className="w-20 h-20 bg-brand-cream rounded-full flex items-center justify-center">
                          <ShoppingBag className="w-10 h-10 text-brand-brown/50" />
                        </div>
                        <p className="font-bold text-xl text-brand-brown-dark">Your cart is empty</p>
                        <button onClick={onClose} className="text-brand-brown font-bold hover:underline">Start Shopping</button>
                      </div>
                    )}
                  </motion.div>
                )}

                {step === 'checkout' && (
                  <motion.div 
                    key="checkout-form"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-brown/50">Full Name</label>
                        <input 
                          type="text" 
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          className="w-full bg-brand-cream/30 border border-brand-tan/10 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-brand-gold/20 focus:bg-white transition-all font-medium text-brand-brown-dark"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-brown/50">Delivery Address</label>
                        <textarea 
                          placeholder="Your street address, city, and zip code"
                          value={formData.address}
                          rows={3}
                          onChange={(e) => setFormData({...formData, address: e.target.value})}
                          className="w-full bg-brand-cream/30 border border-brand-tan/10 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-brand-gold/20 focus:bg-white transition-all font-medium text-brand-brown-dark resize-none"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-brown/50">Phone Number</label>
                        <input 
                          type="tel" 
                          placeholder="+91 98765 43210"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          className="w-full bg-brand-cream/30 border border-brand-tan/10 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-brand-gold/20 focus:bg-white transition-all font-medium text-brand-brown-dark"
                        />
                      </div>
                    </div>

                    <div className="p-5 bg-brand-gold/5 border border-brand-gold/10 rounded-2xl flex items-center gap-4">
                      <div className="p-3 bg-white rounded-xl shadow-sm">
                        <ShoppingBag className="w-5 h-5 text-brand-gold" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-brand-brown-dark">{cartItems.length} Items ready for delivery</p>
                        <p className="text-[10px] text-brand-brown/40 uppercase font-bold tracking-widest">Estimated: 35-45 mins</p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 'success' && (
                  <motion.div 
                    key="success-message"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center space-y-8"
                  >
                    <div className="relative">
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', delay: 0.2 }}
                        className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/20"
                      >
                        <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                          <motion.path 
                            initial={{ pathLength: 0 }} 
                            animate={{ pathLength: 1 }} 
                            transition={{ duration: 0.5, delay: 0.5 }}
                            strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" 
                          />
                        </svg>
                      </motion.div>
                      <motion.div 
                        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="absolute inset-0 bg-green-500 rounded-full -z-10 blur-xl opacity-20"
                      />
                    </div>
                    
                    <div className="space-y-3">
                      <h2 className="text-3xl font-black text-brand-brown-dark font-outfit">Cookie Craft Success!</h2>
                      <p className="text-brand-brown/60 text-sm max-w-[280px] mx-auto">
                        Your artisanal cookie order has been placed. Sit back and relax while we bake your perfection.
                      </p>
                    </div>

                    <div className="w-full p-6 bg-brand-cream/20 rounded-2xl border border-brand-tan/10 space-y-4">
                      <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-brand-brown/40">
                        <span>Receipt</span>
                        <span>#{Math.floor(Math.random() * 90000) + 10000}</span>
                      </div>
                      <div className="space-y-2">
                         {cartItems.map((item) => (
                           <div key={item.id} className="flex justify-between text-sm font-medium text-brand-brown-dark">
                             <span>{item.quantity}x {item.name}</span>
                             <span>{formatPrice(item.price * item.quantity)}</span>
                           </div>
                         ))}
                      </div>
                      <div className="pt-4 border-t border-brand-tan/20 flex justify-between font-bold text-brand-brown-dark">
                        <span>Total Paid</span>
                        <span>{formatPrice(grandTotal)}</span>
                      </div>
                    </div>

                    <button 
                      onClick={resetAndClose}
                      className="px-8 py-4 bg-brand-brown text-white rounded-xl font-bold hover:bg-brand-brown-dark transition-all active:scale-95 shadow-lg shadow-brand-brown/20"
                    >
                      Bake More Cookies
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer Summary - Only show during cart and checkout steps */}
            {cartItems.length > 0 && step !== 'success' && (
              <div className="p-6 bg-brand-cream/30 border-t border-brand-cream space-y-4">
                {step === 'cart' && (
                  <div className="space-y-2 text-sm text-brand-brown-dark">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-bold">{formatPrice(cartTotal)}</span>
                    </div>
                    <div className="flex justify-between text-[10px] text-brand-brown/50 uppercase font-bold tracking-widest">
                      <span>GST (18%) + Shipping</span>
                      <span>Included in total</span>
                    </div>
                  </div>
                )}

                <div className="pt-2 flex justify-between items-center text-xl font-outfit">
                  <span className="font-bold text-brand-brown-dark">Total</span>
                  <span className="font-bold text-brand-brown-dark">{formatPrice(grandTotal)}</span>
                </div>

                <button 
                  onClick={() => step === 'cart' ? setStep('checkout') : handleCheckout()}
                  disabled={isCheckingOut || (step === 'checkout' && (!formData.name || !formData.address || !formData.phone))}
                  className={`w-full bg-brand-brown text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-brand-brown-dark hover:shadow-xl transition-all duration-300 active:scale-95 group ${(isCheckingOut || (step === 'checkout' && (!formData.name || !formData.address || !formData.phone))) ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {isCheckingOut ? (
                    <span className="flex items-center gap-3">
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      We are baking your order...
                    </span>
                  ) : (
                    <>
                      {step === 'cart' ? 'Proceed to Delivery' : 'Place Artisanal Order'}
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
