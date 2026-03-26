"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Menu } from "lucide-react";

export default function FloatingNavbar() {
  const [visible, setVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(true);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Book", href: "#book" },
  ];

  return (
    <>
      {/* Desktop Floating Navbar */}
      <AnimatePresence>
        {visible && (
          <motion.nav
            key="navbar"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 hidden md:flex items-center gap-8 px-8 py-3 rounded-full border border-white/10 bg-black/60 backdrop-blur-xl shadow-2xl"
          >
            {/* Left: Studio Name */}
            <a
              href="#"
              className="font-cormorant text-xl italic text-offwhite whitespace-nowrap tracking-wide"
            >
              L&apos;Image
            </a>

            {/* Center: Nav links */}
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-jost text-sm tracking-[0.15em] uppercase text-offwhite/70 hover:text-champagne transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Right: Book Now CTA */}
            <a
              href="#book"
              className="font-jost text-sm tracking-[0.15em] uppercase px-5 py-2 border border-champagne text-champagne rounded-full hover:bg-champagne hover:text-charcoal transition-all duration-300"
            >
              Book Now
            </a>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Mobile Floating Button */}
      <AnimatePresence>
        {visible && (
          <motion.button
            key="hamburger"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            onClick={() => setMenuOpen(true)}
            className="fixed top-4 right-4 z-50 md:hidden flex items-center justify-center w-11 h-11 rounded-full border border-white/10 bg-black/60 backdrop-blur-xl"
          >
            <Menu size={18} className="text-offwhite" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm md:hidden"
            />
            {/* Drawer */}
            <motion.div
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.35 }}
              className="fixed top-0 right-0 z-50 flex h-full w-72 flex-col border-l border-white/10 bg-[rgba(26,22,18,0.92)] p-8 backdrop-blur-md md:hidden"
            >
              <div className="flex justify-between items-center mb-12">
                <span className="font-cormorant text-2xl italic text-offwhite">
                  L&apos;Image
                </span>
                <button onClick={() => setMenuOpen(false)}>
                  <X size={20} className="text-offwhite/70" />
                </button>
              </div>

              <nav className="flex flex-col gap-8">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="font-jost text-lg tracking-[0.15em] uppercase text-offwhite/70 hover:text-champagne transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <a
                href="#book"
                onClick={() => setMenuOpen(false)}
                className="mt-auto font-jost text-sm tracking-[0.15em] uppercase px-6 py-3 border border-champagne text-champagne rounded-full text-center hover:bg-champagne hover:text-charcoal transition-all duration-300"
              >
                Book Now
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
