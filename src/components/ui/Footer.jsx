import { ArrowUpRight } from "lucide-react";
import { ATHLETE } from "../../data/athlete";

function InstagramIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="w-full bg-[#D31027] text-white">
      <div className="mx-auto max-w-[1600px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
        <div className="flex flex-col gap-6 border-b border-white/25 pb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-white/90">
              {ATHLETE.metaLocation}
            </p>
            <p className="mt-2 font-iron text-[clamp(3.6rem,11vw,9rem)] uppercase leading-[0.82] tracking-[-0.02em] text-white">
              {ATHLETE.brand}
            </p>
          </div>

          <p className="max-w-sm font-flow italic text-2xl leading-snug text-white/90 sm:text-right">
            WFF National Overall Champion &amp; World Yoga Championship Gold Medalist.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 font-mono text-[11px] font-bold uppercase tracking-[0.18em] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={ATHLETE.handleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-2.5 border border-white px-5 text-white transition-colors hover:bg-white hover:text-[#D31027]"
            >
              <InstagramIcon />
              <span>{ATHLETE.handle}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={ATHLETE.coachingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-2.5 border border-white px-5 text-white transition-colors hover:bg-white hover:text-[#D31027]"
            >
              <InstagramIcon />
              <span>{ATHLETE.coachingHandle}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <span className="text-white/85">{ATHLETE.arc} · MONOGRAPH</span>
        </div>
      </div>
    </footer>
  );
}
