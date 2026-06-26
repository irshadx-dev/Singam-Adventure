"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Anchor, ShipWheel, Waves } from "lucide-react";
import { ease, fadeUp, stagger } from "./animation";

const cards = [
  ["Water Fun", "/images/hero.png", Waves],
  ["Group Adventures", "/images/shower.png", ShipWheel],
  ["Coastal Escape", "/images/room-2.png", Anchor]
];

export default function Adventure() {
  return (
    <section id="adventure" className="section-pad bg-mist">
      <div className="container-resort">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Adventure</p>
          <h2 className="heading-lg mt-4">Add Adventure to Your Stay</h2>
          <p className="body-copy mt-5">
            Make your trip more exciting with water adventure experiences. Perfect for friends, groups, and thrill lovers, Singam Homestay Adventure brings fun and relaxation together in one destination.
          </p>
        </motion.div>
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="mt-12 grid gap-6 lg:grid-cols-3">
          {cards.map(([title, image, Icon], index) => (
            <motion.article key={title} variants={fadeUp} className="group relative h-96 overflow-hidden rounded-resort shadow-lift">
              <Image src={image} alt={title} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(max-width: 1024px) 100vw, 33vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-jungle/80 via-jungle/15 to-transparent" />
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3.6 + index * 0.45, repeat: Infinity, ease }} className="absolute right-5 top-5 grid h-14 w-14 place-items-center rounded-2xl bg-white/90 text-lagoon shadow-lift backdrop-blur">
                <Icon size={25} />
              </motion.div>
              <h3 className="absolute bottom-6 left-6 text-2xl font-bold text-white">{title}</h3>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
