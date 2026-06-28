"use client";
import React, { useRef } from "react";
import ProjectCard from "./ProjectCard";
import { motion, useInView } from "framer-motion";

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

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const cardVariants = {
    initial: { y: 30, opacity: 0 },
    animate: { y: 0, opacity: 1 },
  };

  const [featured, ...rest] = projectsData;

  return (
    <section id="projects" className="py-12 lg:py-20">
      <div className="flex items-end justify-between mb-8 md:mb-12">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-400/70 font-mono mb-2">Portfolio</p>
          <h2 className="text-4xl font-extrabold text-white tracking-tight">
            My Projects
          </h2>
        </div>
        <div className="hidden sm:block h-px flex-1 mx-8 bg-gradient-to-r from-white/5 to-transparent" />
      </div>

      <ul ref={ref} className="grid gap-5 md:grid-cols-2 xl:grid-cols-3 md:auto-rows-fr">
        {/* Featured tile — spans 2 columns */}
        <motion.li
          key={featured.id}
          variants={cardVariants}
          initial="initial"
          animate={isInView ? "animate" : "initial"}
          transition={{ duration: 0.35 }}
          className="md:col-span-2 xl:col-span-2"
        >
          <ProjectCard
            title={featured.title}
            description={featured.description}
            imgUrl={featured.image}
            imgPosition={featured.imgPosition}
            gitUrl={featured.gitUrl}
            previewUrl={featured.previewUrl}
            isCurrent={featured.isCurrent}
            statusLabel={featured.statusLabel}
            featured={true}
          />
        </motion.li>

        {/* Regular tiles */}
        {rest.map((project, index) => (
          <motion.li
            key={project.id}
            variants={cardVariants}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
            transition={{ duration: 0.3, delay: (index + 1) * 0.12 }}
          >
            <ProjectCard
              title={project.title}
              description={project.description}
              imgUrl={project.image}
              gitUrl={project.gitUrl}
              previewUrl={project.previewUrl}
              isCurrent={project.isCurrent}
              statusLabel={project.statusLabel}
            />
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default ProjectsSection;
