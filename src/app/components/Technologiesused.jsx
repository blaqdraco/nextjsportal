'use client';
import Image from "next/image";

const INSTITUTIONS = [
  {
    name: "Ministry of Communication\n& Information Technology",
    short: "MCIT",
    logo: "/images/courtofarms.png",
  },
  {
    name: "Ministry of Minerals",
    short: "MoM",
    logo: "/images/courtofarms.png",
  },
  {
    name: "e-Government Authority",
    short: "eGA",
    logo: "/images/ega.png",
  },
  {
    name: "Tanzania Mentors Association",
    short: "TMA Global",
    logo: "/images/tma logo.png",
  },
  {
    name: "University of Dodoma",
    short: "UDOM",
    logo: "/images/udom.png",
  },
  {
    name: "Drug Control and\nEnforcement Authority",
    short: "DCEA",
    logo: "/images/dcea.png",
  },
  {
    name: "Medical Stores Department",
    short: "MSD",
    logo: "/images/msd.png",
  },
];

const INSTITUTION_ACCENTS = [
  { short: "from-cyan-300 to-teal-400", label: "text-cyan-400", name: "text-cyan-50/90", ring: "ring-cyan-400/20" },
  { short: "from-emerald-300 to-cyan-400", label: "text-emerald-400", name: "text-emerald-50/90", ring: "ring-emerald-400/20" },
  { short: "from-sky-300 to-blue-400", label: "text-sky-400", name: "text-sky-50/90", ring: "ring-sky-400/20" },
  { short: "from-fuchsia-300 to-pink-400", label: "text-fuchsia-400", name: "text-fuchsia-50/90", ring: "ring-fuchsia-400/20" },
  { short: "from-violet-300 to-purple-400", label: "text-violet-400", name: "text-violet-50/90", ring: "ring-violet-400/20" },
  { short: "from-amber-300 to-orange-400", label: "text-amber-400", name: "text-amber-50/90", ring: "ring-amber-400/20" },
  { short: "from-rose-300 to-red-400", label: "text-rose-400", name: "text-rose-50/90", ring: "ring-rose-400/20" },
];

/* Duplicate the list so the marquee loops seamlessly */
const TRACK = INSTITUTIONS.map((inst, i) => ({
  ...inst,
  accent: INSTITUTION_ACCENTS[i % INSTITUTION_ACCENTS.length],
}));

const MARQUEE_TRACK = [...TRACK, ...TRACK];

export default function Technologiesused() {
  return (
    <section aria-label="Institutions partnered with" className="py-14 lg:py-20">
      <style>{`
        @keyframes institutions-slide {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .institutions-track {
          animation: institutions-slide 28s linear infinite;
        }
        .institutions-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="mb-10 md:mb-12">
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-fuchsia-400/80 mb-3">
          Collaborations
        </p>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight">
          <span className="text-white">Institutions I have </span>
          <span className="bg-gradient-to-r from-fuchsia-300 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent italic">
            partnered
          </span>
          <span className="text-white"> with.</span>
        </h2>
        <p className="mt-4 font-sans text-slate-400 text-sm sm:text-base max-w-xl leading-relaxed">
          Organisations and institutions I have worked with or delivered solutions for.
        </p>
      </div>

      {/* Marquee wrapper — overflow hidden + edge fades */}
      <div className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-20 z-10"
          style={{ background: "linear-gradient(to right, #0a192f 0%, transparent 100%)" }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-20 z-10"
          style={{ background: "linear-gradient(to left, #0a192f 0%, transparent 100%)" }}
        />

        <div className="institutions-track flex gap-8 w-max py-4">
          {MARQUEE_TRACK.map((inst, idx) => (
            <div
              key={idx}
              className={`
                flex-shrink-0 flex flex-col items-center justify-center gap-5
                w-60 sm:w-72 text-center
                transition-all duration-300
                hover:-translate-y-1
              `}
            >
              <div
                className={`relative h-44 w-44 sm:h-52 sm:w-52 flex items-center justify-center rounded-2xl ring-1 ${inst.accent.ring} bg-white/[0.02]`}
              >
                <Image
                  src={inst.logo}
                  alt={inst.name.replace(/\n/g, " ")}
                  fill
                  className="object-contain drop-shadow-lg p-3"
                  sizes="208px"
                />
              </div>
              <div>
                <p
                  className={`font-mono text-sm sm:text-base font-bold uppercase tracking-[0.2em] mb-2 bg-gradient-to-r ${inst.accent.short} bg-clip-text text-transparent`}
                >
                  {inst.short}
                </p>
                <p
                  className={`font-display text-sm sm:text-base font-semibold leading-snug whitespace-pre-line ${inst.accent.name}`}
                >
                  {inst.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
