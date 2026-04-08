"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { FiArrowRight, FiMapPin, FiMail, FiPhone, FiCheckCircle } from "react-icons/fi";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

const reasons = [
  { label: "I want to sell land", value: "sell-land" },
  { label: "I want to invest", value: "invest" },
  { label: "I want to partner on a project", value: "partner" },
  { label: "General inquiry", value: "general" },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [selected, setSelected] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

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
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gold/5 blur-[120px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4"
          >
            Contact
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="font-serif text-5xl md:text-7xl font-bold leading-tight max-w-3xl mb-6"
          >
            Let&apos;s Start a{" "}
            <span className="gold-gradient">Conversation</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-white/55 text-lg max-w-xl leading-relaxed"
          >
            Whether you have land to sell, capital to deploy, or a project in mind — reach out and let&apos;s talk.
          </motion.p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="max-w-7xl mx-auto px-6 pb-28">
        <div className="grid md:grid-cols-5 gap-16">
          {/* LEFT — Contact Info */}
          <div className="md:col-span-2 space-y-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-6">Get In Touch</p>
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 border border-gold/30 flex items-center justify-center shrink-0">
                    <FiMapPin className="text-gold" size={16} />
                  </div>
                  <div>
                    <div className="text-white font-medium text-sm mb-0.5">Location</div>
                    <div className="text-white/50 text-sm">Charlotte, NC & Southeast Region</div>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 border border-gold/30 flex items-center justify-center shrink-0">
                    <FiMail className="text-gold" size={16} />
                  </div>
                  <div>
                    <div className="text-white font-medium text-sm mb-0.5">Email</div>
                    <a
                      href="mailto:info@developthesouth.com"
                      className="text-white/50 text-sm hover:text-gold transition-colors"
                    >
                      info@developthesouth.com
                    </a>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 border border-gold/30 flex items-center justify-center shrink-0">
                    <FiPhone className="text-gold" size={16} />
                  </div>
                  <div>
                    <div className="text-white font-medium text-sm mb-0.5">Phone</div>
                    <a
                      href="tel:+17045550000"
                      className="text-white/50 text-sm hover:text-gold transition-colors"
                    >
                      (704) 555-0000
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quick context */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="border border-gold/20 bg-gold/5 p-6"
            >
              <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">Response Time</p>
              <p className="text-white/60 text-sm leading-relaxed">
                We respond to every serious inquiry within 24 hours. If you have land to sell, we can often give
                you a cash offer within 48 hours of receiving basic property details.
              </p>
            </motion.div>
          </div>

          {/* RIGHT — Form */}
          <div className="md:col-span-3">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="border border-gold/30 bg-gold/5 p-10 flex flex-col items-center text-center gap-5"
              >
                <div className="w-16 h-16 border border-gold/40 flex items-center justify-center">
                  <FiCheckCircle className="text-gold" size={28} />
                </div>
                <h3 className="font-serif text-2xl font-bold">Message Received</h3>
                <p className="text-white/55 text-sm max-w-sm leading-relaxed">
                  We&apos;ll review your message and get back to you within 24 hours. If it&apos;s urgent, give us a call directly.
                </p>
              </motion.div>
            ) : (
              <motion.form
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                {/* Reason selector */}
                <div>
                  <label className="block text-xs font-semibold tracking-[0.15em] uppercase text-white/50 mb-3">
                    I&apos;m reaching out because...
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {reasons.map((r) => (
                      <button
                        key={r.value}
                        type="button"
                        onClick={() => setSelected(r.value)}
                        className={`px-4 py-3 text-left text-sm border transition-all duration-200 ${
                          selected === r.value
                            ? "border-gold bg-gold/10 text-gold"
                            : "border-white/10 text-white/50 hover:border-white/30 hover:text-white/70"
                        }`}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name + Email row */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold tracking-[0.15em] uppercase text-white/50 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full bg-white/[0.04] border border-white/10 focus:border-gold/50 text-white text-sm px-4 py-3 outline-none transition-colors placeholder-white/25"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold tracking-[0.15em] uppercase text-white/50 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full bg-white/[0.04] border border-white/10 focus:border-gold/50 text-white text-sm px-4 py-3 outline-none transition-colors placeholder-white/25"
                      placeholder="Smith"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold tracking-[0.15em] uppercase text-white/50 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full bg-white/[0.04] border border-white/10 focus:border-gold/50 text-white text-sm px-4 py-3 outline-none transition-colors placeholder-white/25"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold tracking-[0.15em] uppercase text-white/50 mb-2">
                    Phone (optional)
                  </label>
                  <input
                    type="tel"
                    className="w-full bg-white/[0.04] border border-white/10 focus:border-gold/50 text-white text-sm px-4 py-3 outline-none transition-colors placeholder-white/25"
                    placeholder="(704) 555-0000"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold tracking-[0.15em] uppercase text-white/50 mb-2">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    className="w-full bg-white/[0.04] border border-white/10 focus:border-gold/50 text-white text-sm px-4 py-3 outline-none transition-colors resize-none placeholder-white/25"
                    placeholder="Tell us about your property, your investment goals, or what you have in mind..."
                  />
                </div>

                <button
                  type="submit"
                  className="group w-full flex items-center justify-center gap-3 px-8 py-4 bg-gold text-navy font-semibold text-sm tracking-wide hover:bg-gold-light transition-all duration-200"
                >
                  Send Message
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-200" />
                </button>
              </motion.form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
