"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FiArrowRight, FiTool, FiHome, FiDollarSign, FiUsers, FiMap, FiFileText } from "react-icons/fi";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

const partnerTypes = [
  {
    icon: FiDollarSign,
    title: "Capital Partners",
    desc: "We work with high-net-worth individuals and family offices looking to deploy capital into land and development deals with strong risk-adjusted returns.",
    cta: "Explore Investing",
    href: "/invest",
  },
  {
    icon: FiMap,
    title: "Land Sellers",
    desc: "Own land in the Southeast? We buy direct — cash, as-is, on your timeline. No agents, no bank contingencies, no delays.",
    cta: "Talk to Us",
    href: "/contact",
  },
  {
    icon: FiTool,
    title: "General Contractors",
    desc: "We're always looking for reliable GCs and subcontractors across the Carolinas and Southeast for our active development pipeline.",
    cta: "Get in Touch",
    href: "/contact",
  },
  {
    icon: FiHome,
    title: "Real Estate Agents & Brokers",
    desc: "Bring us a deal or a pocket listing and we'll close fast. We pay referral fees and move quickly with no financing contingencies.",
    cta: "Work With Us",
    href: "/contact",
  },
  {
    icon: FiFileText,
    title: "Attorneys & Title Companies",
    desc: "We close frequently and value long-term relationships with legal and title professionals who understand land transactions and development.",
    cta: "Connect",
    href: "/contact",
  },
  {
    icon: FiUsers,
    title: "Co-Developers",
    desc: "Have a site but need capital and development expertise? We structure JV deals and co-development arrangements with the right partners.",
    cta: "Discuss a Deal",
    href: "/contact",
  },
];

const principles = [
  { num: "01", text: "We pay referral fees and commissions on time, every time." },
  { num: "02", text: "We communicate clearly — you always know where things stand." },
  { num: "03", text: "We close. No last-minute reschedules, no blown deals." },
  { num: "04", text: "We treat relationships as long-term assets, not one-time transactions." },
];

export default function PartnersPage() {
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
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gold/5 blur-[100px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4"
          >
            Partners
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="font-serif text-5xl md:text-7xl font-bold leading-tight max-w-3xl mb-6"
          >
            We Build Through{" "}
            <span className="gold-gradient">Relationships</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-white/55 text-lg max-w-xl leading-relaxed"
          >
            Our growth is powered by a network of capital partners, land sellers, contractors, and
            collaborators who share our vision for the South.
          </motion.p>
        </div>
      </section>

      {/* PARTNER TYPES */}
      <section className="max-w-7xl mx-auto px-6 py-16 pb-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">Who We Work With</p>
          <h2 className="font-serif text-4xl font-bold max-w-xl leading-tight">
            Find Your Place in the Network
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {partnerTypes.map((p, i) => (
            <motion.div
              key={p.title}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              className="group border border-white/10 hover:border-gold/30 bg-white/[0.02] hover:bg-white/[0.04] p-8 flex flex-col gap-5 transition-all duration-300"
            >
              <div className="w-12 h-12 border border-gold/30 flex items-center justify-center group-hover:border-gold transition-colors duration-300">
                <p.icon className="text-gold" size={20} />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold mb-3">{p.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{p.desc}</p>
              </div>
              <Link
                href={p.href}
                className="mt-auto inline-flex items-center gap-2 text-gold text-sm font-semibold hover:gap-3 transition-all duration-200"
              >
                {p.cta}
                <FiArrowRight size={14} />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* HOW WE TREAT PARTNERS */}
      <section className="border-y border-gold/15 bg-white/[0.015]">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4">Our Standard</p>
              <h2 className="font-serif text-4xl font-bold mb-6 leading-tight">
                How We Treat the People We Work With
              </h2>
              <p className="text-white/55 text-base leading-relaxed">
                We've built our reputation by being the kind of operator that people want to send deals to again.
                That means showing up, following through, and making every transaction worth the relationship.
              </p>
            </motion.div>

            <div className="space-y-5">
              {principles.map((p, i) => (
                <motion.div
                  key={p.num}
                  custom={i}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className="flex gap-6 items-start border-b border-white/5 pb-5 last:border-0 last:pb-0"
                >
                  <span className="font-serif text-3xl font-bold text-gold/20 shrink-0 w-10">{p.num}</span>
                  <p className="text-white/70 text-sm leading-relaxed pt-2">{p.text}</p>
                </motion.div>
              ))}
            </div>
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
            Ready to work together?
          </h2>
          <p className="text-white/50 mb-10 max-w-lg mx-auto text-base leading-relaxed">
            Tell us who you are and what you&apos;re working on. We&apos;ll figure out if there&apos;s a fit.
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
