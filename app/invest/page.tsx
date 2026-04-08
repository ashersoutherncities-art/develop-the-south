"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FiArrowRight, FiShield, FiBarChart2, FiDollarSign, FiUsers } from "react-icons/fi";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

const metrics = [
  { label: "Target IRR", value: "18–25%", sub: "Annualized" },
  { label: "Equity Multiple", value: "1.8–2.5x", sub: "Per project" },
  { label: "Hold Period", value: "12–36 mo", sub: "Average" },
  { label: "Min. Investment", value: "$25,000", sub: "Accredited investors" },
];

const benefits = [
  { icon: FiShield, title: "Asset-Backed Security", desc: "Every investment is collateralized by real, tangible land. You hold a stake in a physical asset." },
  { icon: FiBarChart2, title: "High-Growth Market", desc: "The South is the fastest-growing region in the US. We're positioned at the center of that migration." },
  { icon: FiDollarSign, title: "Strong Returns", desc: "Our underwriting targets 18–25% IRR on development deals with disciplined capital deployment." },
  { icon: FiUsers, title: "Aligned Incentives", desc: "We co-invest in every deal. Our capital is in alongside yours — our interests are the same." },
];

const process = [
  { step: "01", title: "Express Interest", desc: "Fill out our investor intake form. We'll schedule a call to discuss your goals and our current pipeline." },
  { step: "02", title: "Review Deal Deck", desc: "We'll share the deal memo, pro forma, and all underwriting assumptions for your review." },
  { step: "03", title: "Sign & Fund", desc: "Legal docs are straightforward. Once signed and funded, you're in the deal." },
  { step: "04", title: "Receive Updates", desc: "Regular investor updates throughout the hold period. Full transparency on project status." },
  { step: "05", title: "Get Paid", desc: "At exit or cash-out event, you receive your principal plus returns." },
];

export default function InvestPage() {
  return (
    <div className="min-h-screen bg-navy text-white">
      {/* HEADER */}
      <section className="relative pt-40 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(#C9A84C 1px, transparent 1px), linear-gradient(90deg, #C9A84C 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold/5 blur-[100px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4"
          >
            Investment Opportunities
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="font-serif text-5xl md:text-7xl font-bold leading-tight max-w-3xl mb-6"
          >
            Invest in the{" "}
            <span className="gold-gradient">New South</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-white/55 text-lg max-w-xl leading-relaxed"
          >
            We offer accredited investors direct access to vetted land and development deals across the Southeast.
            Real assets, transparent terms, strong fundamentals.
          </motion.p>
        </div>
      </section>

      {/* METRICS */}
      <section className="border-y border-gold/15 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-2 md:grid-cols-4 gap-8">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              className="text-center"
            >
              <div className="font-serif text-4xl font-bold gold-gradient mb-1">{m.value}</div>
              <div className="text-white text-sm font-medium mb-1">{m.label}</div>
              <div className="text-white/40 text-xs">{m.sub}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* WHY INVEST */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">Why Invest With Us</p>
          <h2 className="font-serif text-4xl font-bold max-w-md leading-tight">The Case for Southern Land</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              className="group flex gap-5 p-8 border border-white/10 hover:border-gold/30 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-300"
            >
              <div className="w-11 h-11 border border-gold/30 flex items-center justify-center shrink-0 group-hover:border-gold transition-colors duration-300">
                <b.icon className="text-gold" size={18} />
              </div>
              <div>
                <h3 className="font-semibold text-base mb-2">{b.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{b.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="border-y border-gold/15 bg-white/[0.015]">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14"
          >
            <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">How It Works</p>
            <h2 className="font-serif text-4xl font-bold">The Investment Process</h2>
          </motion.div>

          <div className="space-y-6">
            {process.map((p, i) => (
              <motion.div
                key={p.step}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={fadeUp}
                className="flex gap-8 items-start border-b border-white/5 pb-6 last:border-0 last:pb-0"
              >
                <div className="font-serif text-4xl font-bold text-gold/20 w-14 shrink-0 pt-1">{p.step}</div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">{p.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed max-w-xl">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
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
            Ready to invest in something real?
          </h2>
          <p className="text-white/50 mb-10 max-w-lg mx-auto text-base leading-relaxed">
            We're selective about our partners. If this aligns with your investment thesis, reach out and let's talk.
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 px-10 py-4 bg-gold text-navy font-semibold text-sm tracking-wide hover:bg-gold-light transition-all duration-200"
          >
            Start the Conversation
            <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
