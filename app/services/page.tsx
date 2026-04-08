"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FiArrowRight, FiMap, FiHome, FiBarChart2, FiTool, FiSearch, FiUsers } from "react-icons/fi";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

const services = [
  {
    icon: FiMap,
    title: "Land Acquisition",
    desc: "We identify and acquire undervalued land across the Southeast — cash offers, fast closings, no contingencies. We work with sellers directly, cutting out the friction.",
    bullets: [
      "Off-market deal sourcing",
      "Cash purchases — no financing contingencies",
      "Close in as little as 7 days",
      "All land types: raw, improved, infill, rural",
    ],
  },
  {
    icon: FiHome,
    title: "Ground-Up Development",
    desc: "From raw land to finished product. We handle entitlement, site work, infrastructure, and construction — managing every phase of the development process.",
    bullets: [
      "Residential and commercial development",
      "Site planning and entitlement",
      "Infrastructure and utility coordination",
      "General contracting and subcontractor management",
    ],
  },
  {
    icon: FiTool,
    title: "Rehab & Repositioning",
    desc: "We acquire distressed properties and execute targeted renovations to unlock value. Our in-house GC capabilities allow us to control costs and timelines.",
    bullets: [
      "Single-family and small multifamily rehabs",
      "Strategic cosmetic and full gut renovations",
      "Buy-to-sell and buy-to-rent strategies",
      "Distressed and pre-foreclosure acquisitions",
    ],
  },
  {
    icon: FiBarChart2,
    title: "Investment Structuring",
    desc: "We structure joint ventures, preferred equity arrangements, and co-investment opportunities for accredited investors looking to access Southern real estate deals.",
    bullets: [
      "JV and co-development structures",
      "Preferred equity and debt arrangements",
      "Deal-by-deal or portfolio basis",
      "Full transparency and quarterly reporting",
    ],
  },
  {
    icon: FiSearch,
    title: "Market Analysis & Underwriting",
    desc: "We provide deep market research, comparable analysis, and deal underwriting for clients evaluating land and development opportunities across the Southeast.",
    bullets: [
      "Comparable sales and land value analysis",
      "Development pro forma modeling",
      "Highest and best use analysis",
      "Entitlement and permitting feasibility",
    ],
  },
  {
    icon: FiUsers,
    title: "Brokerage Services",
    desc: "As licensed real estate professionals, we represent buyers and sellers on land and development transactions — with deep market knowledge and an investor's eye.",
    bullets: [
      "Buyer and seller representation",
      "Land and development site sales",
      "Off-market transaction facilitation",
      "1031 exchange advisory",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-navy text-white">
      {/* HEADER */}
      <section className="relative pt-40 pb-20 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#C9A84C 1px, transparent 1px), linear-gradient(90deg, #C9A84C 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        <div className="absolute top-0 right-0 w-[600px] h-[500px] bg-gold/5 blur-[120px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4"
          >
            Services
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="font-serif text-5xl md:text-7xl font-bold leading-tight max-w-3xl mb-6"
          >
            What We{" "}
            <span className="gold-gradient">Do</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-white/55 text-lg max-w-xl leading-relaxed"
          >
            A vertically integrated real estate platform — from land sourcing to development execution
            to investor access.
          </motion.p>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="max-w-7xl mx-auto px-6 pb-28">
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              className="group border border-white/10 hover:border-gold/30 bg-white/[0.02] hover:bg-white/[0.04] p-8 transition-all duration-300"
            >
              <div className="flex items-start gap-5 mb-6">
                <div className="w-12 h-12 border border-gold/30 flex items-center justify-center shrink-0 group-hover:border-gold transition-colors duration-300">
                  <s.icon className="text-gold" size={20} />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold mb-2">{s.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </div>
              <ul className="space-y-2 pl-0">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-3 text-sm text-white/60">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* DIVIDER STATEMENT */}
      <section className="border-y border-gold/15 bg-white/[0.015]">
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-serif text-2xl md:text-3xl font-bold max-w-3xl mx-auto leading-relaxed text-white/80">
              &ldquo;We don&apos;t just acquire and flip. We build things that outlast the transaction.&rdquo;
            </p>
            <p className="text-gold text-sm mt-6 font-medium tracking-wide">— Develop The South</p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4">
            Have a project in mind?
          </h2>
          <p className="text-white/50 mb-10 max-w-lg mx-auto text-base leading-relaxed">
            Tell us what you&apos;re working on. We move fast and we don&apos;t waste your time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-3 px-10 py-4 bg-gold text-navy font-semibold text-sm tracking-wide hover:bg-gold-light transition-all duration-200"
            >
              Get In Touch
              <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
            <Link
              href="/invest"
              className="inline-flex items-center justify-center gap-3 px-10 py-4 border border-white/20 text-white/80 font-semibold text-sm tracking-wide hover:border-gold hover:text-gold transition-all duration-200"
            >
              Investment Opportunities
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
