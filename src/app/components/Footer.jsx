import React from "react";

const Footer = () => {
  // Shows 2027 already, then follows the calendar from 2028
  const CURRENT_YEAR = Math.max(2027, new Date().getFullYear());
  const START_YEAR = Number(process.env.NEXT_PUBLIC_COPYRIGHT_START_YEAR ?? 2020);
  const yearText = START_YEAR === CURRENT_YEAR ? `${CURRENT_YEAR}` : `${START_YEAR}–${CURRENT_YEAR}`;

  return (
    <footer className="relative z-10 text-white">
      {/* thin glowing line at the top of the footer */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-fuchsia-500/40 via-purple-400/40 to-cyan-400/40"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-[2px] h-3 bg-gradient-to-r from-fuchsia-500/10 via-purple-400/10 to-cyan-400/10 blur-md"
      />

      <div className="container px-6 py-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Left: copyright */}
          <div className="order-2 sm:order-1">
            <p className="text-xs text-slate-400">
              © {yearText} Imani Lameck Kirenga. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
