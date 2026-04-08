"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FiArrowRight, FiMapPin } from "react-icons/fi";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

const projects = [
  {
    id: 1,
    name: "Piedmont Ridge",
    location: "Cabarrus County, NC",
    type: "Land Acquisition",
    status: "Active",
    acres: "22 Acres",
    desc: "Strategic land position in high-growth corridor north of Charlotte. Entitlement underway for mixed-use residential development.",
    tags: ["Land", "Residential", "Entitlement"],
  },
  {
    id: 2,
    name: "Midland Commons",
    location: "Midland, NC",
    type: "Ground-Up Development",
    status: "Active",
    acres: "8 Acres",
    desc: "Infill residential development in an underserved area of the greater Charlotte metro. 14 single-family lots.",
    tags: ["Development", "Infill", "Residential"],
  },
  {
    id: 3,
    name: "Blue Ridge Tract",
    location: "Rutherford County, NC",
    type: "Raw Land",
    status: "Acquired",
    acres: "34 Acres",
    desc: "Remote recreational and timber land acquired at deep discount. Positioned for long-term appreciation and potential resort development.",
    tags: ["Land", "Raw", "Long-Term Hold"],
  },
  {
    id: 4,
    name: "Upstate Corridor",
    location: "Spartanburg County, SC",
    type: "Land Acquisition",
    status: "Under Contract",
    acres: "15 Acres",
    desc: "Commercial land adjacent to interstate interchange. Strong tenant demand from logistics and light industrial users.",
    tags: ["Commercial", "Land", "Industrial"],
  },
  {
    id: 5,
    name: "Gaston Rehab Portfolio",
    location: "Gaston County, NC",
    type: "Rehab",
    status: "Completed",
    acres: "N/A",
    desc: "4-property rehab portfolio acquired at 35% of ARV. All properties renovated and sold within 90 days of acquisition.",
    tags: ["Rehab", "Residential", "Sold"],
  },
  {
    id: 6,
    name: "Concord Land Bank",
    location: "Concord, NC",
    type: "Land Banking",
    status: "Active",
    acres: "6 Acres",
    desc: "Infill land bank in fast-growing Concord. Held while surrounding development drives value appreciation.",
    tags: ["Land", "Banking", "Appreciation"],
  },
];

const statusColors: Record<string, string> = {
  Active: "bg-green-500/15 text-green-400 border-green-500/20",
  Acquired: "bg-gold/15 text-gold border-gold/20",
  "Under Contract": "bg-blue-400/15 text-blue-300 border-blue-400/20",
  Completed: "bg-white/10 text-white/50 border-white/10",
};

export default function ProjectsPage() {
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
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4"
          >
            Portfolio
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="font-serif text-5xl md:text-7xl font-bold leading-tight max-w-3xl mb-6"
          >
            Our{" "}
            <span className="gold-gradient">Projects</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-white/55 text-lg max-w-xl leading-relaxed"
          >
            A growing portfolio of land acquisitions, ground-up development, and strategic rehab projects
            across the Carolinas and beyond.
          </motion.p>
        </div>
      </section>

      {/* PROJECTS GRID */}
      <section className="max-w-7xl mx-auto px-6 pb-28">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              className="group border border-white/10 hover:border-gold/30 bg-white/[0.02] hover:bg-white/[0.04] p-7 flex flex-col gap-5 transition-all duration-300"
            >
              {/* Header row */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-white/40 text-xs uppercase tracking-wide mb-1">{project.type}</div>
                  <h3 className="font-serif text-xl font-bold">{project.name}</h3>
                </div>
                <span className={`text-xs px-3 py-1 border font-medium shrink-0 ${statusColors[project.status]}`}>
                  {project.status}
                </span>
              </div>

              {/* Location + Acres */}
              <div className="flex items-center gap-4 text-sm text-white/50">
                <span className="flex items-center gap-1.5">
                  <FiMapPin size={12} className="text-gold" />
                  {project.location}
                </span>
                {project.acres !== "N/A" && (
                  <span className="text-white/30">·</span>
                )}
                {project.acres !== "N/A" && (
                  <span>{project.acres}</span>
                )}
              </div>

              {/* Description */}
              <p className="text-white/55 text-sm leading-relaxed flex-1">{project.desc}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-xs px-2.5 py-1 border border-white/10 text-white/40">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-gold/15">
        <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-3xl font-bold mb-2">Have land to sell?</h2>
            <p className="text-white/50 text-sm max-w-md">
              We buy land direct — cash, as-is, on your timeline. No agents, no delays.
            </p>
          </div>
          <Link
            href="/contact"
            className="group shrink-0 inline-flex items-center gap-3 px-8 py-4 bg-gold text-navy font-semibold text-sm tracking-wide hover:bg-gold-light transition-all duration-200"
          >
            Talk to Us
            <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
      </section>
    </div>
  );
}
