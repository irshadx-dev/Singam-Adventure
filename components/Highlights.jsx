"use client";

import { motion } from "framer-motion";
import { BedDouble, CalendarHeart, Droplets, MapPin, Palmtree, PartyPopper, ShipWheel, Users } from "lucide-react";
import { fadeUp, stagger } from "./animation";

const highlights = [
  ["Comfortable Rooms", BedDouble],
  ["Outdoor Swimming Pool", Droplets],
  ["Party Hall", PartyPopper],
  ["Water Adventure", ShipWheel],
  ["Family Friendly Stay", Users],
  ["Group Bookings", CalendarHeart],
  ["Peaceful Location", MapPin],
  ["Weekend Getaway", Palmtree]
];

export default function Highlights() {
  return (
    <section className="section-pad bg-mist">
      <div className="container-resort">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={fadeUp} className="max-w-3xl">
          <p className="eyebrow">Property Highlights</p>
          <h2 className="heading-lg mt-4">Everything You Need for a Memorable Stay</h2>
        </motion.div>
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(([title, Icon]) => (
            <motion.div key={title} variants={fadeUp} className="rounded-resort border border-jungle/8 bg-white p-6 shadow-lift transition duration-300 hover:-translate-y-1 hover:shadow-resort">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-pool/10 text-lagoon">
                <Icon size={23} />
              </div>
              <h3 className="mt-5 text-lg font-bold text-jungle">{title}</h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
