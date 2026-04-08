"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight, FiMapPin, FiTrendingUp, FiHome, FiDollarSign, FiShield } from "react-icons/fi";

const stats = [
  { value: "50+", label: "Acres Acquired" },
  { value: "$10M+", label: "Project Value" },
  { value: "5", label: "States Active" },
  { value: "100%", label: "Southern Focus" },
];

const pillars = [
  {
    icon: FiMapPin,
    title: "Land Acquisition",
    desc: "We identify undervalued land across the South and move quickly with cash. No contingencies, no delays.",
    num: "01",
  },
  {
    icon: FiHome,
    title: "Development",
    desc: "Ground-up construction, infrastructure buildout, and strategic repositioning of raw and improved land.",
    num: "02",
  },
  {
    icon: FiTrendingUp,
    title: "Community Impact",
    desc: "Every project creates jobs, expands housing supply, and strengthens Southern communities from within.",
    num: "03",
  },
];

const investMetrics = [
  { label: "Target IRR", value: "18–25%" },
  { label: "Avg Hold", value: "12–36 mo" },
  { label: "Asset Class", value: "Land & RE" },
  { label: "Min. Investment", value: "$25K" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-navy text-white">

      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
        {/* Blueprint grid */}
        <div className="absolute inset-0 pointer-events-none" style={{
          backgroundImage: `
            linear-gradient(rgba(201,168,76,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(201,168,76,0.05) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }} />

        {/* Corner accent lines */}
        <div className="absolute top-24 left-0 w-32 h-px bg-gradient-to-r from-transparent to-gold/30" />
        <div className="absolute top-24 right-0 w-32 h-px bg-gradient-to-l from-transparent to-gold/30" />

        {/* Radial ambient */}
        <div className="absolute inset-0 pointer-events-none" style={{
          background: "radial-gradient(ellipse 70% 60% at 50% 40%, rgba(201,168,76,0.06) 0%, transparent 70%)"
        }} />

        <div className="relative max-w-7xl mx-auto px-6 pt-36 pb-24 w-full">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-8"
          >
            <span className="inline-flex items-center gap-2.5 text-gold text-[11px] font-bold tracking-[0.22em] uppercase border border-gold/25 px-4 py-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              A Southern Development Initiative
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif leading-[1.04] mb-8"
            style={{ fontSize: "clamp(3rem, 8vw, 7rem)", fontWeight: 700, maxWidth: "14ch" }}
          >
            We Build the{" "}
            <span className="gold-gradient">South</span>
            {" "}from the{" "}
            <span style={{ position: "relative", display: "inline-block" }}>
              Ground Up
              <span className="absolute -bottom-2 left-0 right-0 h-px" style={{
                background: "linear-gradient(90deg, rgba(201,168,76,0.7) 0%, transparent 100%)"
              }} />
            </span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.6 }}
            style={{ color: "rgba(255,255,255,0.55)", fontSize: "1.15rem", maxWidth: "42ch", lineHeight: 1.7, marginBottom: "3rem" }}
          >
            Land acquisition, real estate development, and strategic investment — rooted in the communities of the American South.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.55 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link href="/invest" className="group inline-flex items-center gap-3 px-8 py-4 text-navy font-semibold text-sm tracking-wide transition-all duration-200 hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #E2C97E 0%, #C9A84C 100%)" }}>
              View Opportunities
              <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-200" size={15} />
            </Link>
            <Link href="/projects" className="inline-flex items-center gap-3 px-8 py-4 border border-white/20 text-white/80 font-semibold text-sm tracking-wide hover:border-gold/60 hover:text-gold transition-all duration-200">
              Our Projects
            </Link>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span style={{ color: "rgba(255,255,255,0.25)", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase" }}>Scroll</span>
          <div className="w-px h-10 animate-pulse" style={{ background: "linear-gradient(to bottom, rgba(201,168,76,0.6), transparent)" }} />
        </motion.div>
      </section>

      {/* ─── STATS STRIP ─── */}
      <section style={{ borderTop: "1px solid rgba(201,168,76,0.12)", borderBottom: "1px solid rgba(201,168,76,0.12)", background: "rgba(255,255,255,0.02)" }}>
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-4 gap-10">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="text-center"
            >
              <div className="font-serif text-4xl md:text-5xl font-bold gold-gradient mb-2">{s.value}</div>
              <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase" }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── HOW WE OPERATE ─── */}
      <section className="max-w-7xl mx-auto px-6 py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mb-16"
        >
          <p style={{ color: "#C9A84C", fontSize: "11px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "12px" }}>Our Approach</p>
          <h2 className="font-serif font-bold leading-tight" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", maxWidth: "16ch" }}>
            How We Operate
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-px" style={{ background: "rgba(201,168,76,0.12)" }}>
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.12, duration: 0.55 }}
              className="group p-10 transition-all duration-300"
              style={{ background: "rgba(11,31,58,0.8)" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(201,168,76,0.05)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(11,31,58,0.8)"; }}
            >
              <div style={{ color: "rgba(201,168,76,0.3)", fontSize: "11px", fontWeight: 700, letterSpacing: "0.2em", marginBottom: "24px", fontFamily: "monospace" }}>
                {p.num}
              </div>
              <div className="w-11 h-11 flex items-center justify-center mb-6 transition-colors duration-300"
                style={{ border: "1px solid rgba(201,168,76,0.3)" }}>
                <p.icon style={{ color: "#C9A84C" }} size={18} />
              </div>
              <h3 className="font-serif font-semibold mb-3" style={{ fontSize: "1.2rem" }}>{p.title}</h3>
              <p style={{ color: "rgba(255,255,255,0.48)", fontSize: "14px", lineHeight: 1.75 }}>{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── CTA BANNER ─── */}
      <section style={{ borderTop: "1px solid rgba(201,168,76,0.12)", borderBottom: "1px solid rgba(201,168,76,0.12)", position: "relative", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          background: "linear-gradient(90deg, rgba(201,168,76,0.07) 0%, transparent 60%)"
        }} />
        <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
          >
            <h2 className="font-serif font-bold mb-3" style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)" }}>
              Ready to build something lasting?
            </h2>
            <p style={{ color: "rgba(255,255,255,0.48)", fontSize: "15px", maxWidth: "48ch", lineHeight: 1.7 }}>
              Whether you have land to sell, a project to develop, or want to partner — we want to hear from you.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="shrink-0"
          >
            <Link href="/contact" className="group inline-flex items-center gap-3 px-8 py-4 text-navy font-semibold text-sm tracking-wide transition-all duration-200 hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #E2C97E 0%, #C9A84C 100%)" }}>
              Start the Conversation
              <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-200" size={15} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ─── INVEST SECTION ─── */}
      <section className="max-w-7xl mx-auto px-6 py-28">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <p style={{ color: "#C9A84C", fontSize: "11px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "12px" }}>For Investors</p>
            <h2 className="font-serif font-bold leading-tight mb-6" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Invest in the{" "}
              <span className="gold-gradient">New South</span>
            </h2>
            <p style={{ color: "rgba(255,255,255,0.52)", fontSize: "15px", lineHeight: 1.8, marginBottom: "2.5rem" }}>
              We offer accredited investors access to vetted land and development deals across the Southeast.
              Transparent returns, strong fundamentals, real assets.
            </p>

            <div className="flex flex-col gap-3 mb-10">
              {[
                { icon: FiShield, text: "Asset-backed — every investment collateralized by real land" },
                { icon: FiDollarSign, text: "18–25% target IRR with disciplined capital deployment" },
                { icon: FiTrendingUp, text: "We co-invest in every deal — aligned incentives" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-start gap-3">
                  <Icon size={14} style={{ color: "#C9A84C", marginTop: "3px", flexShrink: 0 }} />
                  <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "14px", lineHeight: 1.6 }}>{text}</span>
                </div>
              ))}
            </div>

            <Link href="/invest" className="group inline-flex items-center gap-2 font-semibold text-sm transition-all duration-200 hover:gap-3" style={{ color: "#C9A84C" }}>
              Explore Investment Opportunities
              <FiArrowRight size={14} />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 gap-3">
            {investMetrics.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                style={{
                  border: "1px solid rgba(201,168,76,0.15)",
                  background: "rgba(201,168,76,0.03)",
                  padding: "28px",
                  transition: "border-color 0.2s",
                }}
                whileHover={{ borderColor: "rgba(201,168,76,0.4)" }}
              >
                <div style={{ color: "rgba(255,255,255,0.35)", fontSize: "10px", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "12px" }}>{item.label}</div>
                <div className="font-serif gold-gradient font-bold" style={{ fontSize: "1.8rem" }}>{item.value}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES TEASER ─── */}
      <section style={{ borderTop: "1px solid rgba(201,168,76,0.1)", background: "rgba(255,255,255,0.015)" }}>
        <div className="max-w-7xl mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
          >
            <div>
              <p style={{ color: "#C9A84C", fontSize: "11px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "10px" }}>What We Do</p>
              <h2 className="font-serif font-bold" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)" }}>Full-Stack Real Estate</h2>
            </div>
            <Link href="/services" className="group inline-flex items-center gap-2 text-sm font-semibold transition-all duration-200 hover:gap-3"
              style={{ color: "rgba(255,255,255,0.5)" }}>
              All Services
              <FiArrowRight size={14} />
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Land Acquisition", href: "/services", desc: "Off-market sourcing. Cash offers. Close in 7 days." },
              { title: "Ground-Up Development", href: "/services", desc: "Infrastructure, entitlement, and construction management." },
              { title: "Investment Advisory", href: "/invest", desc: "Structured access to vetted land and development deals." },
            ].map((svc, i) => (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <Link href={svc.href} className="group block p-8 transition-all duration-200"
                  style={{ border: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.02)" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.35)"; (e.currentTarget as HTMLElement).style.background = "rgba(201,168,76,0.04)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)"; }}
                >
                  <h3 className="font-serif font-semibold mb-3" style={{ fontSize: "1.1rem" }}>{svc.title}</h3>
                  <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "13px", lineHeight: 1.7, marginBottom: "20px" }}>{svc.desc}</p>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold group-hover:gap-3 transition-all duration-200"
                    style={{ color: "#C9A84C", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                    Learn More <FiArrowRight size={12} />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
