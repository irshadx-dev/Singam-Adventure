"use client";

import { motion } from "framer-motion";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { fadeUp } from "./animation";

const directions = "https://www.google.com/maps/search/?api=1&query=Singam%20Homestay%20Adventure%20Padubidri";

export default function BookingCTA() {
  return (
    <section className="px-5 py-10 sm:px-8 lg:px-12">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.35 }}
        variants={fadeUp}
        className="container-resort relative overflow-hidden rounded-[2rem] bg-jungle px-6 py-14 text-white shadow-resort sm:px-10 lg:px-16"
      >
        <motion.div
          className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-pool/25 blur-3xl"
          animate={{ opacity: [0.45, 0.9, 0.45], scale: [1, 1.14, 1] }}
          transition={{ duration: 4.5, repeat: Infinity }}
        />
        <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/60">Book Direct</p>
            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">Ready for Your Next Getaway?</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/75">
              Book your stay at Singam Homestay Adventure and enjoy comfort, celebration, poolside relaxation, and adventure in Padubidri.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a href="tel:9980377951" className="btn-primary"><Phone size={18} /> Call Now</a>
            <a href="https://wa.me/919980377951" className="btn-secondary"><MessageCircle size={18} /> WhatsApp Us</a>
            <a href={directions} target="_blank" rel="noreferrer" className="btn-secondary"><MapPin size={18} /> Get Directions</a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
