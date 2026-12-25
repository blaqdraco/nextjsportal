"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import ProjectCard from "./ProjectCard";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon } from "@heroicons/react/24/outline";

// How long the slideshow keeps waiting after the mouse stops moving over a slide
const MOUSE_IDLE_MS = 6000;

const projectsData = [
  {
    id: 9,
    title: "Mining for a Brighter Tomorrow (MBT)",
    description:
      "Programme website for the Tanzania Ministry of Minerals, with news, opportunities, guidelines and registered mining groups. It includes Jukwaa la Madini, a community forum in Kiswahili and English, built with React, TypeScript and Django REST Framework.",
    image: "/images/projects/slide-mbt.webp",
    gitUrl: null,
    previewUrl: "https://mbt.madini.go.tz/",
    isCurrent: true,
    statusLabel: "Live",
    featured: true,
  },
  {
    id: 0,
    title: "TMA Global Recruitment System",
    description:
      "A recruitment system built for a global NGO delivering solutions and services across multiple sectors worldwide.",
    image: "/images/projects/slide-tmarecruitment.webp",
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
    image: "/images/projects/slide-1.webp",
    gitUrl: null,
    previewUrl: null,
  },
  {
    id: 3,
    title: "Ministry of Minerals Improved Website",
    description:
      "Official ministry website project for the Tanzania Ministry of Minerals, currently under construction for improved public information and service access.",
    image: "/images/projects/slide-2.webp",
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
    image: "/images/projects/slide-7.webp",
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
    image: "/images/projects/slide-8.webp",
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
    image: "/images/projects/slide-3.webp",
    gitUrl: null,
    previewUrl: null,
  },
  {
    id: 5,
    title: "Tanzania Mining Conference Website",
    description:
      "Official conference website for the Tanzania Mining and Investment Conference, showcasing the mineral sector's investment opportunities and event information.",
    image: "/images/projects/slide-4.webp",
    gitUrl: null,
    previewUrl: "https://conference.madini.go.tz/",
  },
  {
    id: 6,
    title: "K Pharmacy",
    description:
      "A comprehensive pharmacy track record management system designed to streamline daily operations for pharmacies. Features include medicine inventory management, sales tracking with Cash and M-Pesa payment support, purchase order management, supplier records, detailed financial reports, and role-based access control. The system provides real-time dashboards with visual analytics to help pharmacists monitor stock levels, current sales, and revenue trends — enabling smarter, faster, and more accurate pharmacy management.",
    image: "/images/projects/slide-kpharmacy.webp",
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

const TOTAL = projectsData.length;
const HALF = Math.floor(TOTAL / 2);

// Shortest signed distance from the active slide, so the carousel loops both ways
const getOffset = (index, active) =>
  ((index - active + TOTAL + HALF) % TOTAL) - HALF;

const controlClass =
  "flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition hover:border-cyan-400/40 hover:bg-cyan-400/10";

const ProjectsSection = () => {
  const stageRef = useRef(null);
  const idleTimer = useRef(null);
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [reading, setReading] = useState(false);
  const [focused, setFocused] = useState(false);
  const inView = useInView(stageRef, { amount: 0.4 });
  const reduceMotion = useReducedMotion();

  const slideshowOn = autoplay && !reduceMotion;
  const waiting = reading || focused || !inView;

  const move = useCallback(
    (step) => setActive((current) => (current + step + TOTAL) % TOTAL),
    []
  );

  const stopReading = useCallback(() => {
    clearTimeout(idleTimer.current);
    setReading(false);
  }, []);

  // Only a moving mouse counts as reading. A cursor left resting on the slide
  // should not hold the slideshow forever.
  const handlePointerMove = (e) => {
    if (e.pointerType !== "mouse" || (!e.movementX && !e.movementY)) return;
    setReading(true);
    clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => setReading(false), MOUSE_IDLE_MS);
  };

  useEffect(() => () => clearTimeout(idleTimer.current), []);

  const handlePanEnd = (_, { offset }) => {
    if (Math.abs(offset.x) < 50 || Math.abs(offset.x) < Math.abs(offset.y)) return;
    move(offset.x < 0 ? 1 : -1);
  };

  return (
    <section id="projects" className="py-12 lg:py-20">
      {/* Header */}
      <div className="flex flex-col gap-6 mb-4 md:flex-row md:items-end md:justify-between">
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
              {String(active + 1).padStart(2, "0")}
            </span>
            <span className="mx-1.5 opacity-40">/</span>
            {String(TOTAL).padStart(2, "0")}
          </span>
          <div className="flex gap-2">
            {!reduceMotion && (
              <button
                type="button"
                onClick={() => setAutoplay((on) => !on)}
                aria-label={autoplay ? "Pause slideshow" : "Play slideshow"}
                className={controlClass}
              >
                {autoplay ? <PauseIcon className="h-5 w-5" /> : <PlayIcon className="h-5 w-5" />}
              </button>
            )}
            <button type="button" onClick={() => move(-1)} aria-label="Previous project" className={controlClass}>
              <ChevronLeftIcon className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Next project" className={controlClass}>
              <ChevronRightIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Slides share one grid cell and move with transforms only */}
      <div
        ref={stageRef}
        className="projects-stage relative -mx-6 sm:-mx-12 overflow-hidden"
        onPointerMove={handlePointerMove}
        onPointerLeave={stopReading}
        onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
        onBlur={() => setFocused(false)}
      >
        <motion.ul className="grid justify-items-center py-4 sm:py-8 touch-pan-y" onPanEnd={handlePanEnd}>
          {projectsData.map((project, index) => {
            const offset = getOffset(index, active);
            const isActive = offset === 0;
            const isNeighbour = Math.abs(offset) === 1;
            return (
              <motion.li
                key={project.id}
                initial={false}
                animate={{
                  x: `${offset * 97}%`,
                  scale: isActive ? 1 : 0.9,
                  opacity: isActive ? 1 : isNeighbour ? 0.4 : 0,
                }}
                transition={
                  reduceMotion ? { duration: 0 } : { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
                }
                onClick={isNeighbour ? () => setActive(index) : undefined}
                aria-hidden={!isActive}
                className={`[grid-area:1/1] w-[78vw] max-w-[340px] sm:max-w-none sm:w-[min(1120px,86%)] list-none will-change-transform ${
                  isActive ? "z-10" : isNeighbour ? "cursor-pointer" : "pointer-events-none"
                }`}
              >
                <ProjectCard
                  title={project.title}
                  description={project.description}
                  imgUrl={project.image}
                  imgPosition={project.imgPosition}
                  gitUrl={project.gitUrl}
                  previewUrl={project.previewUrl}
                  statusLabel={project.isCurrent ? project.statusLabel : undefined}
                  featured={project.featured}
                  accent={getProjectAccent(project)}
                  isActive={isActive}
                />
              </motion.li>
            );
          })}
        </motion.ul>
      </div>

      {/* Progress dots: the active one fills up, then moves to the next slide */}
      <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
        {projectsData.map((project, index) => {
          const accent = getProjectAccent(project);
          const isActive = active === index;
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Go to ${project.title}`}
              aria-current={isActive ? "true" : undefined}
              className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-500 ${
                isActive ? "w-12 bg-white/20" : "w-1.5 bg-white/20 hover:bg-white/40"
              }`}
            >
              {isActive && (
                <span
                  className={`absolute inset-0 origin-left rounded-full ${accent.dot} ${
                    slideshowOn ? "projects-progress" : ""
                  }`}
                  style={{ animationPlayState: waiting ? "paused" : "running" }}
                  onAnimationEnd={() => move(1)}
                />
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default ProjectsSection;
