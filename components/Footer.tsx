"use client";

import { Instagram, Facebook, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="border-t border-white/[0.07] px-6 pt-16 pb-8 md:px-20 md:pt-20 lg:px-32"
      style={{ backgroundColor: "rgba(15, 15, 15, 0.55)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Main footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-16">
          {/* Left: Studio Name + Tagline */}
          <div>
            <h2 className="font-cormorant italic text-offwhite text-3xl mb-3">
              L&apos;Image<br />Hair Studio
            </h2>
            <p className="font-jost text-xs tracking-[0.2em] uppercase text-champagne">
              Ottawa&apos;s Premier Hair Atelier
            </p>
          </div>

          {/* Center: Address */}
          <div className="flex flex-col gap-3 md:items-center">
            <div className="flex items-start gap-2 text-offwhite/60">
              <MapPin size={14} className="mt-0.5 text-champagne shrink-0" />
              <span className="font-jost text-sm leading-relaxed">
                123 Sparks Street<br />
                Ottawa, ON
              </span>
            </div>
            <div className="flex items-center gap-2 text-offwhite/60">
              <Phone size={14} className="text-champagne shrink-0" />
              <span className="font-jost text-sm">(613) 555-0192</span>
            </div>
          </div>

          {/* Right: Social Links */}
          <div className="flex flex-col gap-4 md:items-end">
            <p className="font-jost text-xs tracking-[0.2em] uppercase text-offwhite/40 mb-1">
              Follow Along
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex items-center gap-2 text-offwhite/50 hover:text-champagne transition-colors duration-300 group"
              >
                <Instagram size={18} />
                <span className="font-jost text-xs tracking-widest uppercase">Instagram</span>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex items-center gap-2 text-offwhite/50 hover:text-champagne transition-colors duration-300 group"
              >
                <Facebook size={18} />
                <span className="font-jost text-xs tracking-widest uppercase">Facebook</span>
              </a>
            </div>
          </div>
        </div>

        {/* Thin gold divider */}
        <div className="w-full h-px bg-white/[0.07] mb-8" />

        {/* Bottom bar */}
        <p className="font-jost text-xs text-offwhite/30 text-center tracking-wide">
          © 2025 L&apos;Image Hair Studio. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
