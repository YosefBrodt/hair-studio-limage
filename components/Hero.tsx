"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Image scales from ~60% to 100% as user scrolls through the hero
  const imageWidth = useTransform(scrollYProgress, [0, 0.6], ["65%", "100%"]);
  const imageHeight = useTransform(scrollYProgress, [0, 0.6], ["65vh", "100vh"]);
  const imageBorderRadius = useTransform(scrollYProgress, [0, 0.5], ["12px", "0px"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.4], [0, -60]);

  return (
    <>
      {/* Scrollable Hero Container */}
      <section
        ref={containerRef}
        className="relative"
        style={{ height: "250vh" }}
      >
        {/* Sticky image wrapper */}
        <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
          {/* Expanding Image */}
          <motion.div
            style={{
              width: imageWidth,
              height: imageHeight,
              borderRadius: imageBorderRadius,
              position: "relative",
              overflow: "hidden",
            }}
            className="shadow-2xl"
          >
            <Image
              src="https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1920&auto=format&fit=crop"
              alt="L'Image Hair Studio — luxury salon interior"
              fill
              priority
              className="object-cover object-center"
              sizes="100vw"
            />

            {/* Dark gradient overlay on image */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/60" />

            {/* Grain texture overlay */}
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.15] mix-blend-overlay"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
                backgroundRepeat: "repeat",
              }}
            />

            {/* Text overlay — fades as image expands */}
            <motion.div
              style={{ opacity: overlayOpacity, y: textY }}
              className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
            >
              {/* Label */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="font-jost text-xs tracking-[0.4em] uppercase text-champagne mb-6"
              >
                Ottawa · Est. 2009
              </motion.p>

              {/* Main headline */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.9, ease: "easeOut" }}
                className="font-cormorant italic text-offwhite leading-none mb-4"
                style={{ fontSize: "clamp(3rem, 8vw, 5.5rem)" }}
              >
                Where Craft
                <br />
                Meets Beauty
              </motion.h1>

              {/* Scroll hint */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ delay: 1.2, duration: 1 }}
                className="absolute bottom-10 font-jost text-xs tracking-[0.3em] uppercase text-offwhite/60"
              >
                Scroll to explore ↓
              </motion.p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
