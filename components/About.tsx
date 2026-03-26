"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="px-6 py-24 md:px-20 lg:px-32 md:py-32"
    >
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center md:gap-16 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.85, ease: "easeOut" }}
        >
          <h2
            className="font-cormorant mb-8 text-offwhite leading-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
          >
            A Sanctuary for the Artistry of Hair
          </h2>
          <div className="space-y-6 font-jost text-base font-light leading-relaxed text-offwhite/80 md:text-lg">
            <p>
              Founded in 2009 in the heart of Ottawa, L&apos;Image was built on a
              singular belief: that a great haircut is more than a service — it is
              an experience. Our studio was designed as a refuge from the rush of
              daily life, a place where skilled hands and quiet attention transform
              the ordinary into the exceptional.
            </p>
            <p>
              We work with a curated selection of sustainable, professional-grade
              products and take time with every consultation to understand not just
              your style, but your life. Whether you&apos;re stepping in for a quiet
              trim or a full colour transformation, you leave feeling seen.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.85, delay: 0.1, ease: "easeOut" }}
          className="relative aspect-[4/5] w-full overflow-hidden rounded-lg shadow-2xl"
        >
          <Image
            src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=900&auto=format&fit=crop"
            alt="L'Image Hair Studio — salon atmosphere"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </motion.div>
      </div>
    </section>
  );
}
