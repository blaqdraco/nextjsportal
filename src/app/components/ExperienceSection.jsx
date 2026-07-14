"use client";
import React, { useState } from "react";
import { EXPERIENCES } from "../config/experience";
import { motion, AnimatePresence } from "framer-motion";

export default function ExperienceSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="experience" className="relative py-12 lg:py-20 overflow-hidden">
      {/* Ambient glows */}
      <div aria-hidden className="pointer-events-none absolute -left-48 top-0 h-[520px] w-[520px] rounded-full bg-cyan-500/10 blur-[130px]" />
      <div aria-hidden className="pointer-events-none absolute right-0 bottom-0 h-[320px] w-[320px] rounded-full bg-emerald-500/8 blur-[100px]" />

      <motion.h2
        className="relative mb-10 text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Experience
      </motion.h2>

      <div className="relative divide-y divide-white/[0.08]">
        {EXPERIENCES.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              {/* Row header */}
              <button
                className="w-full py-6 sm:py-7 flex items-center gap-4 text-left group"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                aria-expanded={isOpen}
              >
                {/* Left: org + role */}
                <div className="flex-1 min-w-0">
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight tracking-tight group-hover:text-cyan-100 transition-colors duration-200 truncate">
                    {item.org}
                  </div>
                  <div className="mt-1.5 text-sm sm:text-base text-slate-400 font-medium">
                    {item.title}
                    {item.location ? <span className="text-slate-500"> · {item.location}</span> : null}
                  </div>
                </div>

                {/* Right: date + toggle */}
                <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                  <span className="hidden sm:block text-sm font-mono text-cyan-400/60 tabular-nums">
                    {item.start} — {item.end}
                  </span>
                  <div
                    className={`flex items-center justify-center h-9 w-9 rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "border-cyan-400/50 bg-cyan-400/10 text-cyan-300"
                        : "border-white/20 bg-white/[0.04] text-white/50 group-hover:border-white/40 group-hover:text-white/80"
                    }`}
                  >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      {isOpen
                        ? <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
                        : <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />}
                    </svg>
                  </div>
                </div>
              </button>

              {/* Mobile date (shown when open) */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="mobile-date"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="sm:hidden -mt-3 mb-2 text-xs font-mono text-cyan-400/60"
                  >
                    {item.start} — {item.end}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Expanded content */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="pb-7 lg:pl-4">
                      {item.bullets?.length ? (
                        <ul className="space-y-3 mb-5">
                          {item.bullets.map((b, i) => (
                            <li key={i} className="flex items-start gap-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/60" />
                              {b}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      {item.tags?.length ? (
                        <div className="flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center rounded-md border border-cyan-400/15 bg-cyan-400/[0.06] px-2 py-0.5 text-[11px] font-mono text-cyan-300/80"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      ) : null}
                      {item.link ? (
                        <a
                          className="mt-3 inline-block text-sm text-cyan-300 underline decoration-cyan-300/40 underline-offset-4 hover:text-cyan-200"
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Learn more
                        </a>
                      ) : null}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
