"use client";

import { motion } from "motion/react";

export type Testimonial = {
  text: string;
  name: string;
  role: string;
};

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div
      className="mb-4 rounded-xl border border-[rgba(201,169,110,0.2)] p-5 md:p-6"
      style={{ backgroundColor: "rgba(26, 18, 8, 0.7)" }}
    >
      <p className="font-cormorant text-base italic leading-relaxed text-offwhite/90 md:text-lg">
        &ldquo;{testimonial.text}&rdquo;
      </p>
      <p className="font-jost mt-4 text-xs tracking-[0.2em] text-[#c9a96e] uppercase">
        {testimonial.name}
      </p>
      <p className="font-jost mt-1 text-sm font-light text-offwhite/45">
        {testimonial.role}
      </p>
    </div>
  );
}

export function TestimonialsColumn({
  testimonials,
  duration,
  className = "",
}: {
  testimonials: Testimonial[];
  duration: number;
  className?: string;
}) {
  const loop = [...testimonials, ...testimonials];

  return (
    <div
      className={`overflow-hidden ${className}`}
      style={{
        maxHeight: "740px",
        maskImage:
          "linear-gradient(to bottom, transparent, black 25%, black 75%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent, black 25%, black 75%, transparent)",
      }}
    >
      <div
        className="animate-testimonials-scroll"
        style={{
          animationDuration: `${duration}s`,
        }}
      >
        {loop.map((t, i) => (
          <TestimonialCard key={`${t.name}-${i}`} testimonial={t} />
        ))}
      </div>
    </div>
  );
}

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    text: "I've been coming to L'Image for six years. I've never once left without feeling like the best version of myself.",
    name: "Camille R.",
    role: "Ottawa",
  },
  {
    text: "The most luxurious salon experience I've had outside of Paris. The attention to detail is simply unmatched.",
    name: "Sophie T.",
    role: "Gatineau",
  },
  {
    text: "My stylist remembered exactly how I like my colour done from over a year ago. That kind of care is rare.",
    name: "Natalie B.",
    role: "Kanata",
  },
  {
    text: "I came in for a trim and left with a whole new confidence. The consultation alone was worth the visit.",
    name: "Marie-Ève L.",
    role: "Ottawa",
  },
  {
    text: "Every single person on staff makes you feel like a priority. The atmosphere is serene and the results are stunning.",
    name: "Priya S.",
    role: "Nepean",
  },
  {
    text: "L'Image did my bridal hair and I've never felt more beautiful. They truly understood my vision perfectly.",
    name: "Claire M.",
    role: "Ottawa",
  },
  {
    text: "The keratin treatment here changed my life. My hair has never been this smooth or healthy-looking.",
    name: "Diane F.",
    role: "Barrhaven",
  },
  {
    text: "I drive 45 minutes from Carleton Place just to come here. Worth every single kilometre.",
    name: "Jess W.",
    role: "Carleton Place",
  },
  {
    text: "An oasis in the city. The moment you walk in, everything slows down. That's rare and precious.",
    name: "Amira H.",
    role: "Ottawa",
  },
];

export function TestimonialsSection({
  testimonials = DEFAULT_TESTIMONIALS,
}: {
  testimonials?: Testimonial[];
}) {
  const col1 = testimonials.slice(0, 3);
  const col2 = testimonials.slice(3, 6);
  const col3 = testimonials.slice(6, 9);

  return (
    <section
      id="testimonials"
      className="px-6 py-24 md:px-20 md:py-36 lg:px-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-14 text-center md:mb-20"
        >
          <p className="font-jost mb-4 text-xs tracking-[0.4em] text-champagne uppercase">
            What Our Clients Say
          </p>
          <h2
            className="font-cormorant text-offwhite leading-none"
            style={{ fontSize: "clamp(2.25rem, 5vw, 3.75rem)" }}
          >
            Loved by Ottawa
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          <TestimonialsColumn testimonials={col1} duration={15} />
          <TestimonialsColumn
            testimonials={col2}
            duration={19}
            className="hidden md:block"
          />
          <TestimonialsColumn
            testimonials={col3}
            duration={17}
            className="hidden lg:block"
          />
        </div>
      </div>
    </section>
  );
}
