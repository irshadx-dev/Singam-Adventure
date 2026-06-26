"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PartyPopper } from "lucide-react";
import { fadeUp, imageReveal, stagger } from "./animation";

const bestFor = ["Birthday parties", "Family gatherings", "Friends' reunions", "Private events", "Weekend celebrations", "Small functions"];

export default function PartyHall() {
  return (
    <section id="party-hall" className="section-pad bg-white">
      <div className="container-resort grid gap-12 lg:grid-cols-2 lg:items-center">
        <motion.div variants={imageReveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }} className="relative h-[520px] overflow-hidden rounded-resort shadow-resort">
          <Image src="/images/lounge.png" alt="Party hall and indoor gathering lounge" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
        </motion.div>
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
          <motion.p variants={fadeUp} className="eyebrow">Events</motion.p>
          <motion.h2 variants={fadeUp} className="heading-lg mt-4">Celebrate Your Special Moments</motion.h2>
          <motion.p variants={fadeUp} className="body-copy mt-6">
            From birthdays to family functions and private gatherings, our party hall gives you the perfect space to celebrate with comfort. Singam Homestay Adventure is ideal for small events, weekend parties, and group celebrations.
          </motion.p>
          <motion.div variants={stagger} className="mt-8 grid gap-3 sm:grid-cols-2">
            {bestFor.map((item) => (
              <motion.div key={item} variants={fadeUp} className="flex items-center gap-3 rounded-2xl bg-shell px-4 py-3 font-semibold text-jungle">
                <PartyPopper size={18} className="text-terracotta" />
                {item}
              </motion.div>
            ))}
          </motion.div>
          <motion.a variants={fadeUp} href="tel:9980377951" className="btn-primary mt-9">Book Party Hall</motion.a>
        </motion.div>
      </div>
    </section>
  );
}
