"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { imageReveal, fadeUp } from "./animation";

export default function About() {
  return (
    <section id="about" className="section-pad bg-shell">
      <div className="container-resort grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }} variants={fadeUp}>
          <p className="eyebrow">Boutique Coastal Homestay</p>
          <h2 className="heading-lg mt-4">A Peaceful Getaway Near Padubidri</h2>
          <div className="mt-6 space-y-5 body-copy">
            <p>
              Welcome to Singam Homestay Adventure, a relaxing destination near Blue Flag Beach Road, Padubidri. Designed for families, friends, groups, and weekend travelers, our property brings together comfort, celebration, poolside fun, and adventure in one beautiful location.
            </p>
            <p>
              Whether you are planning a short stay, birthday celebration, family gathering, or a fun weekend with friends, Singam Homestay Adventure offers the perfect space to relax and create memories.
            </p>
          </div>
        </motion.div>
        <div className="grid grid-cols-5 gap-4">
          <motion.div variants={imageReveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }} className="relative col-span-3 h-[430px] overflow-hidden rounded-resort shadow-resort">
            <Image src="/images/room-1.png" alt="Comfortable bedroom at Singam Homestay" fill className="object-cover" sizes="(max-width: 1024px) 60vw, 32vw" />
          </motion.div>
          <div className="col-span-2 grid gap-4 pt-10">
            <motion.div variants={imageReveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }} className="relative h-48 overflow-hidden rounded-resort shadow-lift">
              <Image src="/images/lounge.png" alt="Indoor lounge seating" fill className="object-cover" sizes="(max-width: 1024px) 40vw, 20vw" />
            </motion.div>
            <motion.div variants={imageReveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }} className="relative h-56 overflow-hidden rounded-resort shadow-lift">
              <Image src="/images/bathroom.png" alt="Clean attached bathroom" fill className="object-cover" sizes="(max-width: 1024px) 40vw, 20vw" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
