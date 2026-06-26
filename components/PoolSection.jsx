"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Waves } from "lucide-react";
import { fadeUp } from "./animation";

export default function PoolSection() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0.25, 0.7], [-50, 55]);

  return (
    <section id="pool" className="relative min-h-[78vh] overflow-hidden bg-jungle">
      <motion.div style={{ y }} className="absolute inset-0 scale-110">
        <Image src="/images/hero.png" alt="Outdoor area for poolside relaxation" fill className="object-cover" sizes="100vw" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-jungle/90 via-jungle/60 to-pool/20" />
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }} variants={fadeUp} className="relative z-10 mx-auto flex min-h-[78vh] max-w-7xl items-center px-5 py-24 sm:px-8 lg:px-12">
        <div className="max-w-2xl text-white">
          <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-pool text-white shadow-lift">
            <Waves size={26} />
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/70">Poolside Moments</p>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-6xl">Relax by the Pool</h2>
          <p className="mt-6 text-lg leading-8 text-white/85">
            Enjoy refreshing poolside moments with your family and friends. Whether it is a fun group outing, a relaxing evening, or a celebration by the pool, our outdoor pool area adds a refreshing experience to your stay.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
