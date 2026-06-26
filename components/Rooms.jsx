"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Bath, Snowflake, Sparkles } from "lucide-react";
import { fadeUp, stagger } from "./animation";

const rooms = [
  { title: "Premium AC Bedroom", image: "/images/room-1.png", text: "Cozy bedding, clean finishes, air-conditioned comfort, and a calm setup for couples or families." },
  { title: "Homely Stay Suite", image: "/images/room-2.png", text: "Practical storage, fresh interiors, and a quiet room feel for short and long weekend stays." },
  { title: "Attached Bath Comfort", image: "/images/shower.png", text: "Modern bathroom fixtures, clean tiling, and refreshing shower facilities after a beach or adventure day." }
];

const features = ["Spacious bedrooms", "Air-conditioned rooms", "Clean bedding", "Attached bathroom", "Family-friendly comfort", "Ideal for short and long stays"];

export default function Rooms() {
  return (
    <section id="rooms" className="section-pad bg-shell">
      <div className="container-resort">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} variants={fadeUp} className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="eyebrow">Rooms</p>
            <h2 className="heading-lg mt-4">Comfortable Rooms for a Relaxing Stay</h2>
          </div>
          <p className="body-copy">
            Our rooms are made for guests who want a clean, peaceful, and comfortable stay. With cozy bedding, air-conditioned comfort, and a homely atmosphere, every room is designed to help you relax after a day of travel, celebration, or adventure.
          </p>
        </motion.div>

        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.18 }} className="mt-12 grid gap-6 lg:grid-cols-3">
          {rooms.map((room) => (
            <motion.article key={room.title} variants={fadeUp} className="group overflow-hidden rounded-resort bg-white shadow-lift">
              <div className="relative h-80 overflow-hidden">
                <Image src={room.image} alt={room.title} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(max-width: 1024px) 100vw, 33vw" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-jungle">{room.title}</h3>
                <p className="mt-3 leading-7 text-ink/70">{room.text}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = index % 3 === 0 ? Sparkles : index % 3 === 1 ? Snowflake : Bath;
            return (
              <div key={feature} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-sm font-bold text-jungle shadow-sm">
                <Icon size={18} className="text-terracotta" />
                {feature}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
