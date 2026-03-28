"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
import { motion, useScroll } from "framer-motion";

interface ProductCookieScrollProps {
  folderPath: string;
  children?: React.ReactNode;
}

const FRAME_COUNT = 240;

const ProductCookieScroll: React.FC<ProductCookieScrollProps> = ({ folderPath, children }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const rafRef = useRef<number>(0);
  const lastFrameRef = useRef<number>(-1);

  const [loadedCount, setLoadedCount] = useState(0);
  const [isMilestoneReady, setIsMilestoneReady] = useState(false);
  const [canvasSize, setCanvasSize] = useState({ w: 1, h: 1 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // ── 1. Handle canvas resize ──────────────────────────────────────
  useEffect(() => {
    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setCanvasSize({ w, h });
      if (canvasRef.current) {
        canvasRef.current.width = w;
        canvasRef.current.height = h;
      }
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });
    return () => window.removeEventListener("resize", resize);
  }, []);

  // ── 2. Pre-load all frames with Prioritization ───────────────────────────
  useEffect(() => {
    // Reset on folder change
    imagesRef.current = [];
    lastFrameRef.current = -1;
    setLoadedCount(0);
    setIsMilestoneReady(false);

    const imgs: HTMLImageElement[] = new Array(FRAME_COUNT);
    let done = 0;

    // Helper to load a single frame
    const loadFrame = (index: number): Promise<void> => {
      return new Promise((resolve) => {
        const i = index + 1;
        const img = new Image();
        const num = String(i).padStart(3, "0");
        img.src = `${folderPath}/ffout${num}.gif`;
        img.onload = img.onerror = () => {
          done++;
          setLoadedCount(done);
          imgs[index] = img;
          resolve();
        };
      });
    };

    const runLoading = async () => {
      // Stage 1: Critical milestones (Quick interaction start)
      const milestones = [0, 59, 119, 179, 239, ...Array.from({ length: 30 }, (_, j) => j)];
      const uniqueMilestones = Array.from(new Set(milestones));
      
      await Promise.all(uniqueMilestones.map(idx => loadFrame(idx)));
      setIsMilestoneReady(true); // Allow interaction to start

      // Stage 2: Intermediate frames in controlled chunks (Batching to avoid blocking)
      const intermediate = Array.from({ length: FRAME_COUNT }, (_, i) => i)
                             .filter(i => !uniqueMilestones.includes(i));
      
      const CHUNK_SIZE = 6;
      for (let i = 0; i < intermediate.length; i += CHUNK_SIZE) {
        const chunk = intermediate.slice(i, i + CHUNK_SIZE);
        await Promise.all(chunk.map(idx => loadFrame(idx)));
      }

      imagesRef.current = imgs;
    };

    runLoading();
  }, [folderPath]);

  // ── 3. Draw current frame ────────────────────────────────────────
  const drawFrame = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || imagesRef.current.length === 0) return;

    const progress = scrollYProgress.get();
    const frameIndex = Math.min(FRAME_COUNT - 1, Math.floor(progress * FRAME_COUNT));

    // Skip redraw if same frame
    if (frameIndex === lastFrameRef.current) return;
    lastFrameRef.current = frameIndex;

    const img = imagesRef.current[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const { width: cw, height: ch } = canvas;
    ctx.clearRect(0, 0, cw, ch);

    // Cover-fit: fills canvas without letterboxing
    const imgAspect = img.naturalWidth / img.naturalHeight;
    const canvasAspect = cw / ch;

    let drawW: number, drawH: number, drawX: number, drawY: number;
    if (imgAspect > canvasAspect) {
      drawH = ch;
      drawW = ch * imgAspect;
    } else {
      drawW = cw;
      drawH = cw / imgAspect;
    }
    drawX = (cw - drawW) / 2;
    drawY = (ch - drawH) / 2;

    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  }, [scrollYProgress]);

  // ── 4. rAF loop tied to scroll ──────────────────────────────────
  useEffect(() => {
    const loop = () => {
      drawFrame();
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [drawFrame]);

  const isLoaded = loadedCount >= FRAME_COUNT;
  const loadPercent = Math.round((loadedCount / FRAME_COUNT) * 100);

  return (
    /* scrolly-container: 500vh tall so scrolling covers 5 viewports */
    <div
      ref={containerRef}
      style={{ position: "relative", height: "500vh" }}
    >
      {/* sticky viewport — stays pinned while you scroll through 500vh */}
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          width: "100%",
          overflow: "hidden",
          backgroundColor: "#FFF9F3",
        }}
      >
        <canvas
          ref={canvasRef}
          width={canvasSize.w}
          height={canvasSize.h}
          style={{ display: "block", width: "100%", height: "100%" }}
        />

        {/* Render overlays/children inside the sticky viewport */}
        {children}

        {/* Loading overlay - Hide as soon as Milestones are ready */}
        {!isMilestoneReady && (
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex flex-col items-center justify-center gap-12 bg-brand-cream"
          >
            <div className="relative">
              <div 
                className="w-48 h-48 rounded-full border border-brand-brown/5 flex items-center justify-center p-8 bg-white/50 backdrop-blur-sm"
                style={{ boxShadow: '0 32px 80px rgba(61,43,31,0.08)' }}
              >
                <div 
                  className="w-full h-full rounded-full border-2 border-brand-tan/20 flex items-center justify-center relative overflow-hidden"
                >
                   {/* Animated progress ring */}
                  <svg className="absolute inset-0 w-full h-full -rotate-90">
                    <circle
                      cx="50%"
                      cy="50%"
                      r="48%"
                      fill="none"
                      stroke="#C5A059"
                      strokeWidth="2"
                      strokeDasharray="283"
                      strokeDashoffset={283 - (283 * loadedCount) / FRAME_COUNT}
                      className="transition-all duration-300 ease-out"
                    />
                  </svg>
                  <p className="text-[10px] font-bold text-brand-brown/40 uppercase tracking-[0.3em]">
                    {loadPercent}%
                  </p>
                </div>
              </div>
              
              {/* Spinning dots */}
              <div className="absolute -inset-4 border border-brand-gold/10 rounded-full animate-[spin_8s_linear_infinite]" />
            </div>

            <div className="text-center space-y-3">
              <h3 
                className="text-2xl font-black text-brand-brown tracking-tight"
                style={{ fontFamily: 'Outfit, serif' }}
              >
                Warming up the oven...
              </h3>
              <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-brown/30">
                Loading Artisanal Assets
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ProductCookieScroll;
