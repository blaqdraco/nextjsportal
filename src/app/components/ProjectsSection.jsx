"use client";
import React, { useRef, useState, useEffect, useCallback } from "react";
import ProjectCard from "./ProjectCard";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon } from "@heroicons/react/24/outline";

const SLIDE_INTERVAL_MS = 5000;

const projectsData = [
  {
    id: 0,
    title: "TMA Global Recruitment System",
    description:
      "A recruitment system built for a global NGO delivering solutions and services across multiple sectors worldwide.",
    image: "/images/projects/tmarecruitment.png",
    gitUrl: null,
    previewUrl: "https://recruitment.tmaglobal.org/",
    isCurrent: true,
    statusLabel: "Live",
    featured: true,
  },
  {
    id: 1,
    title: "SafariHunt",
    description:
      "A startup-focused initiative presented under the Ministry of Communication and Information Technology to support innovation, digital growth, and youth-led solutions.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Samia%20Suluhu%20Hassan%20%28cropped%29.jpg",
    imgPosition: "50% 30%",
    gitUrl: null,
    previewUrl: null,
    isCurrent: true,
    statusLabel: "In Development",
  },
  {
    id: 2,
    title: "Tanzania Mineral Sector Management Information System",
    description:
      "Private government project. System details and screenshots are not publicly available due to security requirements.",
    image: "/images/projects/1.jpg",
    gitUrl: null,
    previewUrl: null,
  },
  {
    id: 3,
    title: "Ministry of Minerals Improved Website",
    description:
      "Official ministry website project for the Tanzania Ministry of Minerals, currently under construction for improved public information and service access.",
    image: "/images/projects/2.jpg",
    gitUrl: null,
    previewUrl: null,
    isCurrent: true,
    statusLabel: "Under Construction",
  },
  {
    id: 7,
    title: "IFOP — Integrated Financial Operations Portal",
    description:
      "Private government platform for the Tanzania Ministry of Minerals. Centralized modular system for fund distribution, imprest and claims, approvals, and comprehensive audit trails — with multi-level fund distribution, role-based access control, and complete audit trail.",
    image: "/images/projects/7.png",
    gitUrl: null,
    previewUrl: "https://ifop.madini.go.tz/",
    isCurrent: true,
    statusLabel: "Live",
  },
  {
    id: 8,
    title: "The Mining Local Content Forum 2026",
    description:
      "Official conference platform for the Tanzania Ministry of Minerals. This annual forum unites industry, government, and communities to drive sustainable development, local content participation, CSR transparency, and sustainable mining practices across Tanzania and the East African region — with delegate, exhibitor, and sponsor registration, programme management, speakers, gallery, and document publishing for Jul 22–24, 2026 at Malaika Beach, Mwanza.",
    image: "/images/projects/8.png",
    gitUrl: null,
    previewUrl: "https://lcforum.tumemadini.go.tz/",
    isCurrent: true,
    statusLabel: "Live",
  },
  {
    id: 4,
    title: "DCEA Tanzania Authority Private Management System (MCIT)",
    description:
      "Private authority management platform developed under MCIT. Access is restricted and not available for public demo.",
    image: "/images/projects/3.jpg",
    gitUrl: null,
    previewUrl: null,
  },
  {
    id: 5,
    title: "Tanzania Mining Conference Website",
    description:
      "Official conference website for the Tanzania Mining and Investment Conference, showcasing the mineral sector's investment opportunities and event information.",
    image: "/images/projects/4.jpg",
    gitUrl: null,
    previewUrl: "https://conference.madini.go.tz/",
  },
  {
    id: 6,
    title: "K Pharmacy",
    description:
      "A comprehensive pharmacy track record management system designed to streamline daily operations for pharmacies. Features include medicine inventory management, sales tracking with Cash and M-Pesa payment support, purchase order management, supplier records, detailed financial reports, and role-based access control. The system provides real-time dashboards with visual analytics to help pharmacists monitor stock levels, current sales, and revenue trends — enabling smarter, faster, and more accurate pharmacy management.",
    image: "/images/projects/kpharmacy.png",
    gitUrl: null,
    previewUrl: "https://kpharmacy.site/",
    isCurrent: true,
    statusLabel: "Live",
  },
];

function getProjectAccent(project) {
  if (project.featured) {
    return {
      title: "from-cyan-200 via-cyan-400 to-teal-300",
      frame: "34 211 238",
      label: "text-cyan-400",
      dot: "bg-cyan-400",
    };
  }
  if (!project.previewUrl && !project.gitUrl) {
    return {
      title: "from-fuchsia-200 via-fuchsia-400 to-rose-400",
      frame: "232 121 249",
      label: "text-fuchsia-400",
      dot: "bg-fuchsia-400",
    };
  }
  if (project.statusLabel === "In Development") {
    return {
      title: "from-amber-200 via-amber-400 to-orange-400",
      frame: "251 191 36",
      label: "text-amber-400",
      dot: "bg-amber-400",
    };
  }
  if (project.statusLabel === "Under Construction") {
    return {
      title: "from-violet-200 via-violet-400 to-purple-400",
      frame: "167 139 250",
      label: "text-violet-400",
      dot: "bg-violet-400",
    };
  }
  return {
    title: "from-emerald-200 via-cyan-400 to-teal-300",
    frame: "52 211 153",
    label: "text-emerald-400",
    dot: "bg-emerald-400",
  };
}

const ProjectsSection = () => {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [autoplay, setAutoplay] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const inView = useInView(scrollRef, { amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const isPlaying = autoplay && !reduceMotion;

  const updateScrollState = useCallback(() => {
    const container = scrollRef.current;
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    const centerX = containerRect.left + containerRect.width / 2;

    let closest = 0;
    let minDist = Infinity;

    Array.from(container.children).forEach((child, i) => {
      const rect = child.getBoundingClientRect();
      const childCenterX = rect.left + rect.width / 2;
      const dist = Math.abs(centerX - childCenterX);
      if (dist < minDist) {
        minDist = dist;
        closest = i;
      }
    });

    setActiveIndex(closest);
    setCanScrollLeft(container.scrollLeft > 8);
    setCanScrollRight(
      container.scrollLeft + container.clientWidth < container.scrollWidth - 8
    );
  }, []);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    updateScrollState();
    container.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    container.addEventListener("scrollend", updateScrollState);

    return () => {
      container.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      container.removeEventListener("scrollend", updateScrollState);
    };
  }, [updateScrollState]);

  const scrollToIndex = (index) => {
    const container = scrollRef.current;
    const child = container?.children[index];
    if (!container || !child) return;

    setActiveIndex(index);

    const containerRect = container.getBoundingClientRect();
    const childRect = child.getBoundingClientRect();
    const delta =
      childRect.left +
      childRect.width / 2 -
      (containerRect.left + containerRect.width / 2);

    container.scrollBy({ left: delta, behavior: "smooth" });
  };

  const goPrev = () => scrollToIndex(Math.max(0, activeIndex - 1));
  const goNext = () =>
    scrollToIndex(Math.min(projectsData.length - 1, activeIndex + 1));

  // Slideshow: waits while the visitor is reading (hover or keyboard focus) or
  // the section is off screen. Restarts its timer whenever the slide changes.
  useEffect(() => {
    if (!isPlaying || hovered || focused || !inView) return;
    const timer = setInterval(() => {
      if (!document.hidden) scrollToIndex((activeIndex + 1) % projectsData.length);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPlaying, hovered, focused, inView, activeIndex]);

  return (
    <section id="projects" className="py-12 lg:py-20">
      {/* Header */}
      <div className="flex flex-col gap-6 mb-10 md:mb-14 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-cyan-400/80 mb-3">
            Portfolio
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight">
            <span className="text-white">Selected </span>
            <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-fuchsia-400 bg-clip-text text-transparent italic">
              work
            </span>
          </h2>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <span className="font-mono text-sm text-slate-500 tabular-nums">
            <span className="text-cyan-400 text-lg font-semibold">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <span className="mx-1.5 opacity-40">/</span>
            {String(projectsData.length).padStart(2, "0")}
          </span>
          <div className="flex gap-2">
            {!reduceMotion && (
              <button
                type="button"
                onClick={() => setAutoplay((on) => !on)}
                aria-label={autoplay ? "Pause slideshow" : "Play slideshow"}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition hover:border-cyan-400/40 hover:bg-cyan-400/10"
              >
                {autoplay ? <PauseIcon className="h-5 w-5" /> : <PlayIcon className="h-5 w-5" />}
              </button>
            )}
            <button
              type="button"
              onClick={goPrev}
              disabled={!canScrollLeft}
              aria-label="Previous project"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition hover:border-cyan-400/40 hover:bg-cyan-400/10 disabled:opacity-25 disabled:cursor-not-allowed"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={!canScrollRight}
              aria-label="Next project"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition hover:border-cyan-400/40 hover:bg-cyan-400/10 disabled:opacity-25 disabled:cursor-not-allowed"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Carousel — breaks out of container for full-bleed slide feel */}
      <div
        className="relative -mx-6 sm:-mx-12"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
        onBlur={() => setFocused(false)}
      >
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-24"
          style={{
            background:
              "linear-gradient(to right, rgba(10,25,47,0.95) 0%, transparent 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-24"
          style={{
            background:
              "linear-gradient(to left, rgba(10,25,47,0.95) 0%, transparent 100%)",
          }}
        />

        <ul
          ref={scrollRef}
          className="projects-carousel-track flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth py-8"
          // Half the leftover width on each side, so the first and last cards can be centred
          style={{ paddingInline: "calc(50% - min(360px, 44vw))" }}
        >
          {projectsData.map((project, index) => {
            const isActive = activeIndex === index;
            const accent = getProjectAccent(project);
            return (
              <motion.li
                key={project.id}
                animate={{
                  scale: isActive ? 1 : 0.92,
                  opacity: isActive ? 1 : 0.45,
                  y: isActive ? 0 : 12,
                }}
                whileHover={
                  reduceMotion
                    ? undefined
                    : { scale: isActive ? 1.03 : 0.95, opacity: isActive ? 1 : 0.8 }
                }
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
                className="snap-center shrink-0 w-[min(720px,88vw)] list-none"
              >
                <ProjectCard
                  title={project.title}
                  description={project.description}
                  imgUrl={project.image}
                  imgPosition={project.imgPosition}
                  gitUrl={project.gitUrl}
                  previewUrl={project.previewUrl}
                  isCurrent={project.isCurrent}
                  statusLabel={project.statusLabel}
                  featured={project.featured}
                  carousel
                  accent={accent}
                />
              </motion.li>
            );
          })}
        </ul>
      </div>

      {/* Dot navigation */}
      <div className="mt-8 flex justify-center sm:justify-end">
        <div className="flex flex-wrap items-center gap-2">
          {projectsData.map((project, index) => {
            const accent = getProjectAccent(project);
            return (
            <button
              key={project.id}
              type="button"
              onClick={() => scrollToIndex(index)}
              aria-label={`Go to ${project.title}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? `w-8 ${accent.dot}`
                  : "w-1.5 bg-white/20 hover:bg-white/40"
              }`}
            />
          )})}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
