"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone } from "lucide-react";
import { fadeUp } from "./animation";

const directions = "https://www.google.com/maps/search/?api=1&query=Singam%20Homestay%20Adventure%20Blue%20Flag%20Beach%20Road%20Nadipatna%20Padubidri";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const submit = (event) => {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  };

  return (
    <section id="contact" className="section-pad bg-white">
      <div className="container-resort grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.28 }} variants={fadeUp}>
          <p className="eyebrow">Contact</p>
          <h2 className="heading-lg mt-4">Visit Singam Homestay Adventure</h2>
          <div className="mt-8 space-y-5">
            <div className="flex gap-4">
              <MapPin className="mt-1 shrink-0 text-terracotta" />
              <p className="body-copy">Blue Flag Beach Road, Nadipatna, Padubidri, India 574111</p>
            </div>
            <div className="flex gap-4">
              <Phone className="mt-1 shrink-0 text-terracotta" />
              <a href="tel:9980377951" className="body-copy font-bold hover:text-terracotta">9980377951</a>
            </div>
          </div>
          <div className="mt-10 overflow-hidden rounded-resort bg-mist shadow-lift">
            <div className="grid min-h-72 place-items-center bg-[linear-gradient(135deg,#eef7f5,#fbf7ef_52%,#d9eef2)] p-8 text-center">
              <div>
                <MapPin className="mx-auto text-lagoon" size={34} />
                <p className="mt-4 text-lg font-bold text-jungle">Blue Flag Beach Road, Padubidri</p>
                <a href={directions} target="_blank" rel="noreferrer" className="btn-light mt-6">Open Google Maps</a>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.form onSubmit={submit} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={fadeUp} className="rounded-[2rem] bg-shell p-5 shadow-resort sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-bold text-jungle">
              Name
              <input required name="name" className="rounded-2xl border border-jungle/10 bg-white px-4 py-3 font-normal outline-none focus:border-terracotta" />
            </label>
            <label className="grid gap-2 text-sm font-bold text-jungle">
              Phone Number
              <input required name="phone" type="tel" className="rounded-2xl border border-jungle/10 bg-white px-4 py-3 font-normal outline-none focus:border-terracotta" />
            </label>
            <label className="grid gap-2 text-sm font-bold text-jungle">
              Booking Date
              <input required name="date" type="date" className="rounded-2xl border border-jungle/10 bg-white px-4 py-3 font-normal outline-none focus:border-terracotta" />
            </label>
            <label className="grid gap-2 text-sm font-bold text-jungle">
              Number of Guests
              <input required name="guests" type="number" min="1" className="rounded-2xl border border-jungle/10 bg-white px-4 py-3 font-normal outline-none focus:border-terracotta" />
            </label>
          </div>
          <label className="mt-5 grid gap-2 text-sm font-bold text-jungle">
            Message
            <textarea name="message" rows={5} className="resize-none rounded-2xl border border-jungle/10 bg-white px-4 py-3 font-normal outline-none focus:border-terracotta" />
          </label>
          <button type="submit" className="btn-primary mt-6 w-full sm:w-auto">Submit Enquiry</button>
          {sent && <p className="mt-4 rounded-2xl bg-palm/10 px-4 py-3 font-semibold text-palm">Thank you. Your enquiry has been noted.</p>}
        </motion.form>
      </div>
    </section>
  );
}
