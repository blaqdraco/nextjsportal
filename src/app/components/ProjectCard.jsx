"use client";
import React from "react";
import { CodeBracketIcon, EyeIcon, LockClosedIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

const buttonClass =
  "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs sm:px-4 sm:text-sm font-medium transition";

// One slide. On phones the text sits under the image; from `sm` up the image
// fills the slide and the text expands over it on hover or keyboard focus.
const ProjectCard = ({
  imgUrl,
  imgPosition,
  title,
  description,
  gitUrl,
  previewUrl,
  statusLabel,
  featured = false,
  accent,
  isActive = false,
}) => {
  const isPrivate = !gitUrl && !previewUrl;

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

  return (
    <article
      // Slides beside the active one can't be tabbed into
      inert={isActive ? undefined : ""}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-white/10 bg-[#0d1b2a] shadow-[0_16px_48px_rgba(0,0,0,0.45)] transition-[transform,border-color] duration-500 ease-out sm:block sm:h-[min(580px,70vh)] sm:min-h-[420px] ${
        isActive
          ? "hover:border-cyan-400/40 sm:hover:scale-[1.025] motion-reduce:transform-none"
          : ""
      }`}
    >
      {/* Image */}
      <div className="relative h-36 shrink-0 overflow-hidden bg-[#060f1c] sm:absolute sm:inset-0 sm:h-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imgUrl}
          alt=""
          loading="lazy"
          decoding="async"
          draggable={false}
          className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105 motion-reduce:transform-none"
          style={{ objectPosition: imgPosition ?? "center top" }}
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-gradient-to-t from-[#050d18] from-10% via-[#050d18]/90 via-35% to-transparent to-65% sm:block"
      />
      {/* Darkens the picture while the full text is open */}
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-[#050d18]/70 opacity-0 transition-opacity duration-500 group-focus-within:opacity-100 group-hover:opacity-100 sm:block"
      />

      {/* Badges */}
      <div className="absolute right-3 top-3 flex gap-2 text-xs font-mono sm:right-6 sm:top-6">
        {featured && (
          <span className="flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-[#0a192f]/90 px-3 py-1 text-cyan-300">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            Featured
          </span>
        )}
        {isPrivate && (
          <span className="flex items-center gap-1.5 rounded-full border border-red-400/40 bg-[#0a192f]/90 px-3 py-1 text-red-300">
            <LockClosedIcon className="h-3 w-3" />
            Private
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-2 p-4 sm:absolute sm:gap-3 sm:inset-x-0 sm:bottom-0 sm:p-10">
        {statusLabel && (
          <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-emerald-400/30 bg-[#0a192f]/80 px-3 py-1 text-xs font-mono font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {statusLabel}
          </span>
        )}
        <h3
          className={`max-w-3xl bg-gradient-to-r bg-clip-text line-clamp-3 font-display text-lg font-bold leading-tight sm:line-clamp-none text-transparent sm:text-3xl lg:text-4xl ${accent.title}`}
        >
          {title}
        </h3>
        {/* Two lines at rest, the rest on hover */}
        <div className="max-w-3xl overflow-hidden transition-[max-height] duration-500 ease-out sm:max-h-14 sm:group-focus-within:max-h-56 sm:group-hover:max-h-56">
          <p className="line-clamp-3 text-sm leading-6 text-slate-200 sm:line-clamp-none sm:text-lg sm:leading-7">
            {description}
          </p>
        </div>
        <div className="mt-auto flex flex-wrap gap-3 pt-1 sm:pt-3">
          {gitUrl && (
            <Link
              href={gitUrl}
              target="_blank"
              rel="noreferrer"
              className={`${buttonClass} border-white/20 bg-white/10 text-white hover:bg-white/20`}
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
              className={`${buttonClass} border-cyan-400/40 bg-cyan-400/15 text-cyan-100 hover:bg-cyan-400/30`}
            >
              <EyeIcon className="h-4 w-4" />
              Live Demo
            </Link>
          )}
          {isPrivate && (
            <button
              type="button"
              onClick={handleRequestDemo}
              className={`${buttonClass} border-fuchsia-400/40 bg-fuchsia-400/15 text-fuchsia-100 hover:bg-fuchsia-400/30`}
            >
              <EyeIcon className="h-4 w-4" />
              Request Private View
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
