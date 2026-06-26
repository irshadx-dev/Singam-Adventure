"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, CalendarCheck, Waves } from "lucide-react";
import { ease, fadeUp, stagger } from "./animation";

const pills = ["Homestay", "Swimming Pool", "Party Hall", "Water Adventure"];

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 110]);

  return (
    <section id="home" className="relative min-h-[82vh] overflow-hidden bg-jungle text-white">
      <motion.div style={{ y }} className="absolute inset-0 scale-105">
        <Image src="/images/hero.png" alt="Singam Homestay Adventure exterior surrounded by palms" fill priority className="object-cover" sizes="100vw" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-jungle/85 via-jungle/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-shell to-transparent" />

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex min-h-[82vh] max-w-7xl flex-col justify-center px-5 pb-16 pt-28 sm:px-8 lg:px-12"
      >
        <motion.div variants={fadeUp} className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-bold backdrop-blur">
          <Waves size={16} />
          Padubidri, Karnataka
        </motion.div>
        <motion.h1 variants={fadeUp} className="max-w-4xl font-display text-5xl leading-[1.02] sm:text-7xl lg:text-8xl">
          Stay. Celebrate. Explore.
        </motion.h1>
        <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-lg leading-8 text-white/85 sm:text-xl">
          Experience a peaceful homestay in Padubidri with comfortable rooms, poolside relaxation, party hall space, and exciting water adventure activities.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a href="tel:9980377951" className="btn-primary">
            <CalendarCheck size={18} />
            Book Your Stay
          </a>
          <a href="#about" className="btn-secondary">
            Explore Property
            <ArrowDown size={18} />
          </a>
        </motion.div>
        <motion.div variants={fadeUp} className="mt-12 flex flex-wrap gap-3">
          {pills.map((pill, index) => (
            <motion.span
              key={pill}
              animate={{ y: [0, index % 2 ? -8 : 8, 0] }}
              transition={{ duration: 4 + index * 0.4, repeat: Infinity, ease }}
              className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold text-white shadow-lg backdrop-blur"
            >
              {pill}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
