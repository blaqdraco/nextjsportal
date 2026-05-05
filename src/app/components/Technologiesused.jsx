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
        <p className="text-xs uppercase tracking-[0.3em] text-cyan-400/70 font-mono mb-2">Collaborations</p>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Institutions Partnered With
        </h2>
        <p className="mt-3 text-[#8892a4] text-sm max-w-xl">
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

        <div className="institutions-track flex gap-5 w-max py-3">
          {TRACK.map((inst, idx) => (
            <div
              key={idx}
              className="
                flex-shrink-0 flex flex-col items-center justify-center gap-4
                w-44 sm:w-52 h-56 sm:h-64
                rounded-3xl p-6 text-center
                border border-white/10
                bg-white/[0.04] backdrop-blur-md
                shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_4px_24px_rgba(0,0,0,0.3)]
                transition-all duration-300
                hover:border-cyan-400/30
                hover:bg-white/[0.08]
                hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_8px_32px_rgba(34,211,238,0.12)]
                hover:-translate-y-1
              "
            >
              <div className="relative h-24 w-24 flex items-center justify-center">
                <Image
                  src={inst.logo}
                  alt={inst.name.replace(/\n/g, " ")}
                  fill
                  className="object-contain drop-shadow-lg"
                  sizes="96px"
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


