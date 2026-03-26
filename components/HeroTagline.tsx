"use client";

import { motion } from "framer-motion";

export default function HeroTagline() {
  return (
    <section className="px-6 py-24 md:px-20 lg:px-40 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="mx-auto max-w-3xl text-center"
      >
        <p
          className="font-cormorant italic leading-relaxed text-offwhite/90"
          style={{ fontSize: "clamp(1.3rem, 3vw, 2rem)" }}
        >
          At L&apos;Image, every visit is a ritual. Our master stylists craft looks
          that move with you — precise, expressive, and unmistakably yours.
        </p>
      </motion.div>
    </section>
  );
}
