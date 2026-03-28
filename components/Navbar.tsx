"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import CartDrawer from "./CartDrawer";

const Navbar: React.FC = () => {
  const { cartCount, isCartOpen, setCartOpen } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={[
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-white/80 backdrop-blur-xl border-b border-brand-tan/20 shadow-sm shadow-brand-brown/5"
            : "bg-transparent",
        ].join(" ")}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group" id="nav-logo">
            <h1 className="text-2xl font-display font-bold tracking-tight">
              <span className="text-brand-brown group-hover:text-brand-gold transition-colors duration-300">
                Crumb{" "}
              </span>
              <span className="text-brand-gold group-hover:text-brand-brown transition-colors duration-300">
                &amp; Canvas
              </span>
            </h1>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-brand-brown/70 hover:text-brand-brown text-sm font-medium transition-colors"
            >
              Home
            </Link>
            <Link
              href="/admin"
              className="text-brand-brown/70 hover:text-brand-brown text-sm font-medium transition-colors"
            >
              Dashboard
            </Link>

            {/* Cart icon */}
            <button
              id="cart-icon-btn"
              onClick={() => setCartOpen(true)}
              className="relative p-2 text-brand-brown/70 hover:text-brand-brown transition-colors cursor-pointer"
              aria-label="Open cart"
            >
              <ShoppingCart className="w-5 h-5" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    key="badge"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 bg-brand-brown text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* CTA */}
            <button
              id="order-now-btn"
              onClick={() => setCartOpen(true)}
              className="bg-brand-brown text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-brand-dark hover:shadow-lg hover:shadow-brand-brown/20 transition-all duration-300 cursor-pointer"
            >
              Order Now
            </button>
          </div>

          {/* Mobile */}
          <div className="md:hidden flex items-center gap-3">
            <button
              id="mobile-cart-btn"
              onClick={() => setCartOpen(true)}
              className="relative p-2 text-brand-brown cursor-pointer"
              aria-label="Open cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-brown text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              id="mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-brand-brown cursor-pointer"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white/95 backdrop-blur-xl border-b border-brand-tan/20 overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-4">
                <Link
                  href="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-brand-brown font-medium py-2"
                >
                  Home
                </Link>
                <Link
                  href="/admin"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-brand-brown font-medium py-2"
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setCartOpen(true);
                  }}
                  className="bg-brand-brown text-white py-3 rounded-xl font-bold cursor-pointer"
                >
                  Order Now
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <CartDrawer isOpen={isCartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
};

export default Navbar;
