"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "./animation";

const gallery = [
  { label: "Exterior", src: "/images/hero.png", span: "lg:col-span-2 lg:row-span-2" },
  { label: "Rooms", src: "/images/room-1.png", span: "" },
  { label: "Bathroom", src: "/images/bathroom.png", span: "" },
  { label: "Party Hall", src: "/images/lounge.png", span: "lg:col-span-2" },
  { label: "Comfort", src: "/images/room-2.png", span: "" },
  { label: "Shower", src: "/images/shower.png", span: "" }
];

export default function Gallery() {
  return (
    <section id="gallery" className="section-pad bg-shell">
      <div className="container-resort">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
          <p className="eyebrow">Gallery</p>
          <h2 className="heading-lg mt-4">Explore the Property</h2>
        </motion.div>
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.12 }} className="mt-12 grid auto-rows-[260px] gap-5 md:grid-cols-2 lg:grid-cols-4">
          {gallery.map((item) => (
            <motion.figure key={`${item.label}-${item.src}`} variants={fadeUp} className={`group relative overflow-hidden rounded-resort bg-white shadow-lift ${item.span}`}>
              <Image src={item.src} alt={`${item.label} at Singam Homestay Adventure`} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 50vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-jungle/70 via-transparent to-transparent opacity-90" />
              <figcaption className="absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-2 text-sm font-bold text-jungle backdrop-blur">
                {item.label}
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
