"use client";
import React from "react";
import { CodeBracketIcon, EyeIcon, LockClosedIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

const ProjectCard = ({
  imgUrl,
  title,
  description,
  gitUrl,
  previewUrl,
  isCurrent = false,
  statusLabel = "Current Project",
  featured = false,
  imgPosition,
  carousel = false,
  accent = {
    title: "from-cyan-200 via-cyan-400 to-teal-300",
    frame: "34 211 238",
    label: "text-cyan-400",
  },
}) => {
  const hasLinks = Boolean(gitUrl || previewUrl);
  const isPrivate = !hasLinks;

  const handleRequestDemo = () => {
    window.dispatchEvent(
      new CustomEvent("requestPrivateDemo", {
        detail: {
          subject: `Private Demo Request — ${title}`,
          message: `Hello,\n\nI would like to request a private demo for the following project:\n"${title}"\n\nPlease let me know the next steps.\n\nThank you.`,
        },
      })
    );
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const imgHeight = carousel
    ? "h-52 sm:h-72 lg:h-[340px]"
    : featured
      ? "h-60 md:h-80"
      : "h-48 md:h-60";

  return (
    <div
      className={`corner-frame group flex flex-col h-full rounded-2xl overflow-hidden border border-white/[0.07] bg-[#0d1b2a] shadow-[0_8px_32px_rgba(0,0,0,0.3)] transition-all duration-300 hover:border-cyan-400/20 hover:shadow-[0_16px_48px_rgba(34,211,238,0.1)] ${carousel ? "min-h-[460px]" : ""}`}
      style={{ "--frame-accent": accent.frame ?? (featured ? "34 211 238" : "96 165 250") }}
    >
      <span className="corner-frame__corner corner-frame__corner--tl" aria-hidden="true" />
      <span className="corner-frame__corner corner-frame__corner--tr" aria-hidden="true" />
      <span className="corner-frame__corner corner-frame__corner--bl" aria-hidden="true" />
      <span className="corner-frame__corner corner-frame__corner--br" aria-hidden="true" />

      {/* Image */}
      <div className={`${imgHeight} relative overflow-hidden bg-[#060f1c]`}>
        <div
          aria-hidden="true"
          className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(6,15,28,0.05), rgba(6,15,28,0.4)), url(${imgUrl})`,
            backgroundSize: "cover",
            backgroundPosition: imgPosition ?? "center top",
          }}
        />
        {/* Hover overlay — public links (desktop only) */}
        {hasLinks && (
          <div className="hidden md:flex absolute inset-0 items-end justify-center gap-3 pb-6 bg-gradient-to-t from-[#060f1c]/95 via-[#060f1c]/40 to-transparent opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300">
            {gitUrl && (
              <Link
                href={gitUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
              >
                <CodeBracketIcon className="h-4 w-4" />
                GitHub
              </Link>
            )}
            {previewUrl && (
              <Link
                href={previewUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200 transition hover:bg-cyan-400/20"
              >
                <EyeIcon className="h-4 w-4" />
                Live Demo
              </Link>
            )}
          </div>
        )}

        {/* Private badge — always visible */}
        {isPrivate && (
          <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full border border-red-400/30 bg-[#0a192f]/80 backdrop-blur-sm px-3 py-1 text-xs font-mono text-red-300 pointer-events-none">
            <LockClosedIcon className="h-3 w-3" />
            Private
          </div>
        )}

        {/* Hover overlay — private projects */}
        {isPrivate && (
          <div className="hidden md:flex absolute inset-0 items-end justify-center gap-3 pb-6 bg-gradient-to-t from-[#060f1c]/95 via-[#060f1c]/40 to-transparent opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300">
            <button
              onClick={handleRequestDemo}
              className="flex items-center gap-2 rounded-full border border-fuchsia-400/30 bg-fuchsia-400/10 px-4 py-2 text-sm font-medium text-fuchsia-200 transition hover:bg-fuchsia-400/20"
            >
              <EyeIcon className="h-4 w-4" />
              Request Private View
            </button>
          </div>
        )}

        {/* Featured ribbon */}
        {featured && (
          <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-[#0a192f]/80 backdrop-blur-sm px-3 py-1 text-xs font-mono text-cyan-300">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Featured
          </div>
        )}
      </div>

      {/* Content */}
      <div className={`flex flex-col flex-1 ${carousel ? "p-6 sm:p-8 gap-4" : "p-5"}`}>
        <div className="flex items-start justify-between gap-3">
          <h5
            className={`font-display font-bold leading-snug bg-gradient-to-r ${accent.title} bg-clip-text text-transparent ${
              carousel ? "text-xl sm:text-3xl" : "text-base"
            }`}
          >
            {title}
          </h5>
          {isCurrent && (
            <span className="shrink-0 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-2.5 py-1 text-xs sm:text-sm font-mono font-medium text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {statusLabel}
            </span>
          )}
        </div>
        <p
          className={`font-sans text-slate-300 leading-relaxed flex-1 ${
            carousel ? "text-[15px] sm:text-lg line-clamp-6 sm:line-clamp-4" : "text-sm text-[#8892a4]"
          }`}
        >
          {description}
        </p>

        {/* Mobile-only action buttons (always visible on small screens) */}
        {hasLinks && (
          <div className="flex flex-wrap items-center gap-2 mt-3 md:hidden">
            {gitUrl && (
              <Link
                href={gitUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white"
              >
                <CodeBracketIcon className="h-3.5 w-3.5" />
                GitHub
              </Link>
            )}
            {previewUrl && (
              <Link
                href={previewUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-xs font-medium text-cyan-200"
              >
                <EyeIcon className="h-3.5 w-3.5" />
                Live Demo
              </Link>
            )}
          </div>
        )}

        {/* Mobile-only private button (always visible on small screens) */}
        {isPrivate && (
          <div className="mt-3 md:hidden">
            <button
              onClick={handleRequestDemo}
              className="flex items-center gap-1.5 rounded-full border border-fuchsia-400/30 bg-fuchsia-400/10 px-3 py-1.5 text-xs font-medium text-fuchsia-200"
            >
              <EyeIcon className="h-3.5 w-3.5" />
              Request Private View
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default ProjectCard;
