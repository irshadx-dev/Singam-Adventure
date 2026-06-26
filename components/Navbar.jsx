"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { ease } from "./animation";

const navItems = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Rooms", "#rooms"],
  ["Pool", "#pool"],
  ["Party Hall", "#party-hall"],
  ["Adventure", "#adventure"],
  ["Gallery", "#gallery"],
  ["Contact", "#contact"]
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-white/85 shadow-lg shadow-jungle/10 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        <a href="#home" className={`font-display text-xl font-bold ${scrolled ? "text-jungle" : "text-white"}`}>
          Singam Homestay
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className={`text-sm font-semibold transition hover:text-terracotta ${
                scrolled ? "text-jungle/75" : "text-white/90"
              }`}
            >
              {label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a href="tel:9980377951" className={scrolled ? "btn-light py-2.5" : "btn-secondary py-2.5"}>
            <Phone size={16} />
            Book Now
          </a>
        </div>

        <button
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          className={`grid h-11 w-11 place-items-center rounded-full border lg:hidden ${
            scrolled ? "border-jungle/10 bg-white text-jungle" : "border-white/30 bg-white/10 text-white"
          }`}
        >
          <Menu size={22} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 bg-jungle/35 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              className="ml-auto flex h-full w-[86%] max-w-sm flex-col bg-shell p-6 shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.75, ease }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-xl font-bold text-jungle">Singam Homestay</span>
                <button aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-full bg-white" onClick={() => setOpen(false)}>
                  <X size={20} />
                </button>
              </div>
              <div className="mt-10 grid gap-2">
                {navItems.map(([label, href]) => (
                  <a key={label} href={href} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-base font-semibold text-jungle hover:bg-white">
                    {label}
                  </a>
                ))}
              </div>
              <a href="https://wa.me/919980377951" className="btn-primary mt-auto">WhatsApp Booking</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
