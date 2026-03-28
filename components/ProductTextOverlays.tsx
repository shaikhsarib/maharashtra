"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Product } from "@/data/products";
import BuyNowSection from "./BuyNowSection";

interface ProductTextOverlaysProps {
  product: Product;
}

const overlayBase: React.CSSProperties = {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  pointerEvents: "none",
  zIndex: 20,
};

const sectionStyle: React.CSSProperties = {
  height: "100vh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  padding: "24px",
};

const ProductTextOverlays: React.FC<ProductTextOverlaysProps> = ({ product }) => {
  const { scrollYProgress } = useScroll();

  // Each text block fades in/out at specific scroll milestones
  // Container is 500vh → page scroll 0–1 maps to those 5 viewports
  const opacity1 = useTransform(scrollYProgress, [0, 0.08, 0.18], [1, 1, 0]);
  const opacity2 = useTransform(scrollYProgress, [0.18, 0.28, 0.42], [0, 1, 0]);
  const opacity3 = useTransform(scrollYProgress, [0.42, 0.52, 0.66], [0, 1, 0]);
  const opacity4 = useTransform(scrollYProgress, [0.66, 0.76, 1.0], [0, 1, 1]);

  const y1 = useTransform(scrollYProgress, [0, 0.18], ["0px", "-20px"]);
  const y2 = useTransform(scrollYProgress, [0.18, 0.42], ["20px", "-20px"]);
  const y3 = useTransform(scrollYProgress, [0.42, 0.66], ["20px", "-20px"]);
  const y4 = useTransform(scrollYProgress, [0.66, 1.0], ["20px", "0px"]);

  return (
    <div style={overlayBase}>

      {/* ── Section 1 : Hero title ─────────────────── */}
      <motion.div
        style={{ opacity: opacity1, y: y1, ...sectionStyle,
          background: "linear-gradient(to bottom, rgba(255,249,243,0.15), transparent)" }}
      >
        <span style={{
          fontFamily: "DM Sans, sans-serif",
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: "0.4em",
          textTransform: "uppercase",
          color: "rgba(61,43,31,0.5)",
          marginBottom: 16,
          display: "block",
        }}>
          A Collection by Crumb &amp; Canvas
        </span>
        <h1 style={{
          fontFamily: "Outfit, serif",
          fontSize: "clamp(56px, 11vw, 120px)",
          fontWeight: 900,
          color: "#1A0F08",
          lineHeight: 0.9,
          letterSpacing: "-0.04em",
          textAlign: "center",
          margin: 0,
        }}>
          {product.section1.title}
        </h1>
        <p style={{
          fontFamily: "DM Sans, sans-serif",
          fontSize: 20,
          color: "rgba(61,43,31,0.65)",
          fontStyle: "italic",
          marginTop: 20,
        }}>
          {product.section1.subtitle}
        </p>
      </motion.div>

      {/* ── Section 2 : Right-aligned detail ──────── */}
      <motion.div
        style={{ opacity: opacity2, y: y2,
          height: "100vh", display: "flex", flexDirection: "column",
          justifyContent: "center", alignItems: "flex-end", padding: "24px 80px" }}
      >
        <div style={{ maxWidth: 520, textAlign: "right" }}>
          <h2 style={{
            fontFamily: "Outfit, serif",
            fontSize: "clamp(36px, 5vw, 56px)",
            fontWeight: 800,
            color: "#1A0F08",
            lineHeight: 1.1,
            marginBottom: 20,
          }}>
            {product.section2.title}
          </h2>
          <p style={{
            fontFamily: "DM Sans, sans-serif",
            fontSize: 17,
            color: "rgba(26,15,8,0.75)",
            lineHeight: 1.7,
            background: "rgba(255,249,243,0.8)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            padding: "24px 32px",
            borderRadius: 24,
            boxShadow: '0 20px 50px rgba(61,43,31,0.05)',
            border: '1px solid rgba(197,160,89,0.1)'
          }}>
            {product.section2.subtitle}
          </p>
        </div>
      </motion.div>

      {/* ── Section 3 : Left-aligned detail ───────── */}
      <motion.div
        style={{ opacity: opacity3, y: y3,
          height: "100vh", display: "flex", flexDirection: "column",
          justifyContent: "center", alignItems: "flex-start", padding: "24px 80px" }}
      >
        <div style={{ maxWidth: 520 }}>
          <h2 style={{
            fontFamily: "Outfit, serif",
            fontSize: "clamp(36px, 5vw, 56px)",
            fontWeight: 800,
            color: "#1A0F08",
            lineHeight: 1.1,
            marginBottom: 20,
          }}>
            {product.section3.title}
          </h2>
          <p style={{
            fontFamily: "DM Sans, sans-serif",
            fontSize: 17,
            color: "rgba(26,15,8,0.75)",
            lineHeight: 1.7,
            background: "rgba(255,249,243,0.8)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            padding: "24px 32px",
            borderRadius: 24,
            boxShadow: '0 20px 50px rgba(61,43,31,0.05)',
            border: '1px solid rgba(197,160,89,0.1)'
          }}>
            {product.section3.subtitle}
          </p>
        </div>
      </motion.div>

      {/* ── Section 4 : CTA ────────────────────────── */}
      <motion.div
        style={{ opacity: opacity4, y: y4,
          height: "100vh", display: "flex", flexDirection: "column",
          justifyContent: "center", alignItems: "center", padding: 24,
          pointerEvents: "auto" }}
      >
        <div style={{ width: "100%", maxWidth: 720, textAlign: "center" }}>
          <h2 style={{
            fontFamily: "Outfit, serif",
            fontSize: "clamp(36px, 5vw, 64px)",
            fontWeight: 900,
            color: "#1A0F08",
            letterSpacing: "-0.03em",
            marginBottom: 12,
          }}>
            Indulge in {product.name}
          </h2>
          <p style={{
            fontFamily: "DM Sans, sans-serif",
            fontSize: 17,
            color: "rgba(61,43,31,0.6)",
            marginBottom: 40,
          }}>
            {product.description}
          </p>
          <BuyNowSection product={product} />
        </div>
      </motion.div>

    </div>
  );
};

export default ProductTextOverlays;
