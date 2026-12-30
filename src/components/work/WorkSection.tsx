"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import GeneralReviews from "./GeneralReviews";
import { Container } from "@/components/container";
import { ArrowUpRight, Briefcase, CalendarDays, ChevronDown, ChevronUp } from "lucide-react";

export default function WorkSection() {
  const [showAllProjects, setShowAllProjects] = useState(false);
  const initialProjectCount = 9;
  const displayedProjects = showAllProjects
    ? projects
    : projects.slice(0, initialProjectCount);
  const remainingProjectCount = Math.max(projects.length - initialProjectCount, 0);

  return (
    <>
      {/* ── Hero Header ─────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-20 bg-[#0e0f12] overflow-hidden">
        {/* Ambient glows */}
        <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
          <motion.div
            className="absolute -top-16 left-1/4 h-80 w-80 rounded-full bg-[#c6a568] blur-[130px] opacity-[0.10]"
            animate={{ x: [0, 20, -10, 0], y: [0, -30, 15, 0], scale: [1, 1.08, 0.95, 1] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-[#d8bd83] blur-[140px] opacity-[0.07]"
            animate={{ x: [0, -20, 10, 0], y: [0, 30, -20, 0], scale: [1, 0.9, 1.1, 1] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          />
        </div>

        <Container>
          <div className="relative z-10 text-center max-w-3xl mx-auto space-y-5">
            {/* Icon */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex justify-center"
            >
              <span className="inline-flex items-center justify-center h-11 w-11 rounded-2xl
                               bg-[#c6a568]/10 border border-[#c6a568]/20 text-[#c6a568]">
                <Briefcase className="h-5 w-5" />
              </span>
            </motion.div>

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-block rounded-full bg-[#24252a] px-4 py-1
                               font-mono text-xs font-bold uppercase tracking-widest
                               text-[#c6a568] border border-[#3a3b3d]">
                Selected Work &amp; Projects
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl"
            >
              Production systems &amp; products{" "}
              <span className="text-[#c6a568]">I&apos;ve shipped.</span>
            </motion.h1>

            {/* Sub */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="text-[#a8a296] text-base sm:text-lg leading-relaxed"
            >
              6 key projects — full‑stack platforms, government portals, logistics systems,
              and AI-powered assistants built for real users.
            </motion.p>

            {/* Count row */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.30, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-center gap-6 pt-2"
            >
              {[
                { label: "Projects", value: "13+" },
                { label: "Industries", value: "4+" },
                { label: "Years", value: "3+" },
              ].map(({ label, value }) => (
                <div key={label} className="text-center">
                  <div className="text-2xl font-extrabold text-[#c6a568]">{value}</div>
                  <div className="text-xs font-mono text-[#a8a296] uppercase tracking-wider">{label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </Container>

        {/* bottom fade into the card section */}
        <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-b from-transparent to-[#fafaf7]" />
      </section>

      {/* ── Projects Grid ───────────────────────────────────────────── */}
      <section id="projects-grid" className="py-20 bg-[#fafaf7]">
        <Container>
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 flex justify-center">
              <a
                href="https://cal.com/noumanakhan/20min?overlayCalendar=true"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#d8bd83]/60
                           bg-[#c6a568] px-6 py-3 text-sm font-bold text-[#0e0f12]
                           shadow-md shadow-[#c6a568]/25 transition-all
                           hover:-translate-y-0.5 hover:bg-[#d8bd83] hover:shadow-lg"
              >
                <CalendarDays className="h-4 w-4" />
                Book Demo
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {displayedProjects.map((project, i) => (
                <ProjectCard key={project.slug} project={project} index={i} />
              ))}
            </div>

            {remainingProjectCount > 0 && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setShowAllProjects((showAll) => !showAll)}
                  aria-expanded={showAllProjects}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#e6e4de] bg-white px-6 py-3 text-sm font-bold text-[#16171b] shadow-xs transition-all hover:border-[#0e0f12]/40 hover:bg-[#fafaf7] hover:text-[#0e0f12]"
                >
                  {showAllProjects ? (
                    <>
                      <span>Show Less Projects</span>
                      <ChevronUp className="h-4 w-4 text-[#0e0f12]" />
                    </>
                  ) : (
                    <>
                      <span>See More Projects ({remainingProjectCount} more)</span>
                      <ChevronDown className="h-4 w-4 text-[#0e0f12]" />
                    </>
                  )}
                </button>
              </div>
            )}

            {/* General Reviews */}
            <GeneralReviews />
          </div>
        </Container>
      </section>
    </>
  );
}
