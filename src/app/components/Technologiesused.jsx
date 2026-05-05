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
    name: "Dar es Salaam City\nElectricity Authority",
    short: "DCEA",
    logo: "/images/dcea.png",
  },
  {
    name: "Medical Stores Department",
    short: "MSD",
    logo: "/images/msd.png",
  },
];

/* Duplicate the list so the marquee loops seamlessly */
const TRACK = [...INSTITUTIONS, ...INSTITUTIONS];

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
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
          Institutions I have{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent italic">partnered</span>{" "}
          with.
        </h2>
        <p className="mt-4 text-[#8892a4] text-sm max-w-xl">
          Organisations and institutions I have worked with or delivered solutions for.
        </p>
      </div>

      {/* Marquee wrapper — overflow hidden + edge fades */}
      <div className="relative overflow-hidden">
        {/* Left fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 z-10"
          style={{ background: "linear-gradient(to right, #0a0f1e 0%, transparent 100%)" }} />
        {/* Right fade */}
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 z-10"
          style={{ background: "linear-gradient(to left, #0a0f1e 0%, transparent 100%)" }} />

        <div className="institutions-track flex gap-8 w-max py-4">
          {TRACK.map((inst, idx) => (
            <div
              key={idx}
              className="
                flex-shrink-0 flex flex-col items-center justify-center gap-5
                w-56 sm:w-64 text-center
                transition-all duration-300
                hover:-translate-y-1
              "
            >
              <div className="relative h-44 w-44 sm:h-52 sm:w-52 flex items-center justify-center">
                <Image
                  src={inst.logo}
                  alt={inst.name.replace(/\n/g, " ")}
                  fill
                  className="object-contain drop-shadow-lg"
                  sizes="208px"
                />
              </div>
              <div>
                <p className="text-xs font-mono font-bold text-cyan-400/90 uppercase tracking-widest mb-1">
                  {inst.short}
                </p>
                <p className="text-xs sm:text-sm text-slate-400 leading-snug whitespace-pre-line">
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


