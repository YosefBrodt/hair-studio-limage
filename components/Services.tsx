"use client";

import { motion } from "framer-motion";

const services = [
  {
    name: "Cut & Style",
    price: "$85+",
    description:
      "Precision cut tailored to your face shape and lifestyle.",
  },
  {
    name: "Colour & Highlights",
    price: "$150+",
    description: "Balayage, full colour, and everything in between.",
  },
  {
    name: "Keratin Treatment",
    price: "$220+",
    description:
      "Smoothing, frizz-eliminating — lasts up to five months.",
  },
  {
    name: "Bridal Package",
    price: "$380+",
    description: "Full bridal glam including a complimentary trial session.",
  },
  {
    name: "Scalp Treatment",
    price: "$95+",
    description: "Nourishing ritual for scalp health and hair vitality.",
  },
  {
    name: "Extensions Consultation",
    price: "$60",
    description: "Personalized plan for seamless length and volume.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const rowVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function Services() {
  return (
    <section
      id="services"
      className="px-6 py-24 md:px-20 md:py-36 lg:px-32"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24"
        >
          <p className="font-jost text-xs tracking-[0.4em] uppercase text-champagne mb-4">
            What We Offer
          </p>
          <h2
            className="font-cormorant text-offwhite mb-6 leading-none"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
          >
            Our Services
          </h2>
          {/* Decorative gold line */}
          <div className="w-16 h-px bg-champagne" />
        </motion.div>

        {/* Services List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="divide-y divide-white/[0.07]"
        >
          {services.map((service) => (
            <motion.div
              key={service.name}
              variants={rowVariants}
              className="group flex flex-col gap-3 py-7 cursor-default sm:flex-row sm:items-start sm:justify-between md:gap-0 md:py-9"
            >
              <div className="min-w-0 flex-1">
                <h3
                  className="font-cormorant text-offwhite/90 transition-colors duration-300 group-hover:text-offwhite leading-none"
                  style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.6rem)" }}
                >
                  {service.name}
                </h3>
                <p className="font-jost mt-2 max-w-xl text-sm font-light italic text-offwhite/50">
                  {service.description}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-6 sm:pt-1 md:gap-10">
                {/* Ruled line */}
                <div className="hidden md:block flex-1 h-px w-16 lg:w-32 bg-champagne/30 group-hover:bg-champagne/60 transition-colors duration-300" />
                {/* Price */}
                <span className="font-jost text-champagne text-base md:text-lg tracking-wider font-light whitespace-nowrap">
                  {service.price}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Footnote */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="font-jost text-xs text-offwhite/40 tracking-wide mt-12 italic"
        >
          All prices are starting rates. Book a consultation for a personalized quote.
        </motion.p>
      </div>
    </section>
  );
}
