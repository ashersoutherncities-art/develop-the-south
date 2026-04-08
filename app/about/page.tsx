"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

const values = [
  { title: "Move with Conviction", desc: "We don't wait for perfect. When the numbers work, we act." },
  { title: "Community First", desc: "Every deal we close creates opportunity in the communities we operate in." },
  { title: "Transparency", desc: "Our partners and investors always know where things stand. No surprises." },
  { title: "Long-Term Thinking", desc: "We build for decades, not quarters. Legacy over liquidity events." },
];

const timeline = [
  { year: "2020", event: "Develop The South founded in Charlotte, NC" },
  { year: "2021", event: "First land acquisition — 12 acres in the Piedmont region" },
  { year: "2022", event: "Expanded into ground-up development and infrastructure buildout" },
  { year: "2023", event: "Surpassed $10M in total project value across 5 states" },
  { year: "2024", event: "Launched investor access program for accredited partners" },
  { year: "2025", event: "Active development pipeline across NC, SC, GA, TN, and VA" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-navy text-white">
      {/* PAGE HEADER */}
      <section className="relative pt-40 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(#C9A84C 1px, transparent 1px), linear-gradient(90deg, #C9A84C 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4"
          >
            About Us
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="font-serif text-5xl md:text-7xl font-bold leading-tight max-w-3xl"
          >
            Built on the{" "}
            <span className="gold-gradient">Belief</span>
            <br />
            the South Rises
          </motion.h1>
        </div>
      </section>

      {/* MISSION */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
            <p className="text-white/60 leading-relaxed mb-6">
              Develop The South exists to unlock the latent value of land and real estate across the American South —
              and channel those returns back into the communities that need it most.
            </p>
            <p className="text-white/60 leading-relaxed mb-6">
              We are not a fund. We are builders. We acquire land, we develop it, we partner with local contractors
              and businesses, and we hold or exit on terms that work for our stakeholders.
            </p>
            <p className="text-white/60 leading-relaxed">
              The South is the fastest-growing region in the country. Population is moving here, capital is following,
              and opportunity is everywhere for those who move early and move decisively.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-4">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={fadeUp}
                className="flex gap-4 p-5 border border-white/10 hover:border-gold/30 bg-white/[0.02] transition-all duration-300"
              >
                <FiCheckCircle className="text-gold mt-0.5 shrink-0" size={18} />
                <div>
                  <div className="font-semibold text-sm mb-1">{v.title}</div>
                  <div className="text-white/50 text-sm leading-relaxed">{v.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DIVIDER */}
      <div className="section-divider max-w-7xl mx-auto px-6" />

      {/* TIMELINE */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">History</p>
          <h2 className="font-serif text-4xl font-bold">Where We've Been</h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-gold/60 via-gold/20 to-transparent ml-[5px] hidden md:block" />
          <div className="space-y-10 md:pl-12">
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={fadeUp}
                className="relative flex gap-6 items-start"
              >
                <div className="hidden md:block absolute -left-12 top-1.5 w-2.5 h-2.5 rounded-full bg-gold border-2 border-navy" />
                <div className="font-serif text-gold text-xl font-bold w-14 shrink-0">{item.year}</div>
                <div className="text-white/70 text-sm leading-relaxed pt-1">{item.event}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-gold/15 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Want to be part of what we're building?
          </h2>
          <p className="text-white/50 mb-8 max-w-md mx-auto">
            Whether as an investor, partner, or landholder — there's a place for you.
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-gold text-navy font-semibold text-sm tracking-wide hover:bg-gold-light transition-all duration-200"
          >
            Get In Touch
            <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
      </section>
    </div>
  );
}
