import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { HONORS } from "../data/honors";
import CrownPair from "../components/honors/CrownPair";
import HonorsLedger from "../components/honors/HonorsLedger";

const EASE = [0.16, 1, 0.3, 1];
const pad2 = (n) => String(n).padStart(2, "0");

export default function HonorsPage() {
  const reduced = useReducedMotion();

  const totalCount = HONORS.length;
  const bbCount = HONORS.filter((h) => h.category === "BODYBUILDING").length;
  const yogaGoldCount = HONORS.filter((h) => h.category === "YOGA" && /gold/i.test(h.result)).length;
  const overallCount = HONORS.filter((h) => /overall/i.test(h.result)).length;

  const medalStats = [
    { value: pad2(totalCount), label: "TOTAL HONORS" },
    { value: pad2(bbCount), label: "BODYBUILDING" },
    { value: pad2(yogaGoldCount), label: "YOGA GOLD" },
    { value: pad2(overallCount), label: "OVERALL CROWN" },
  ];

  return (
    <div className="mt-16 min-h-screen w-full overflow-x-clip bg-white text-[#0D0D0D]">
      {/* Band 1 — Hall of Fame Masthead */}
      <section className="w-full border-b-[4px] border-[#D31027] bg-white">
        <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-10 lg:px-14">
          <div className="flex items-center justify-between border-b border-[#0D0D0D]/15 pt-4 pb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#0D0D0D]/60 sm:text-[11px]">
            <span>COIMBATORE · INDIA</span>
            <span className="hidden sm:inline">OFFICIAL RECORD</span>
            <span>2022 — 2025</span>
          </div>

          <div className="grid grid-cols-1 items-end gap-5 py-6 sm:grid-cols-12 sm:gap-6 sm:py-7">
            <h1 className="flex flex-col font-iron text-[clamp(3.4rem,8.4vw,8.2rem)] uppercase leading-[0.88] tracking-[-0.02em] select-none sm:col-span-8 sm:flex-row sm:items-baseline sm:gap-x-4 sm:whitespace-nowrap">
              <span className="block overflow-hidden pb-[0.04em]">
                <motion.span
                  initial={reduced ? false : { y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.72, ease: EASE }}
                  className="block text-[#0D0D0D]"
                >
                  ROLL OF
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.04em]">
                <motion.span
                  initial={reduced ? false : { y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.72, delay: 0.07, ease: EASE }}
                  className="block text-[#D31027]"
                >
                  HONORS
                </motion.span>
              </span>
            </h1>

            <div className="flex items-baseline justify-start gap-4 border-t border-[#0D0D0D]/15 pt-4 sm:col-span-4 sm:justify-end sm:border-t-0 sm:pt-0">
              <span className="block overflow-hidden pb-[0.04em]">
                <motion.span
                  initial={reduced ? false : { y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.72, delay: 0.14, ease: EASE }}
                  className="block font-iron text-[clamp(3.4rem,6vw,5.6rem)] leading-[0.82] tabular-nums text-[#0D0D0D]"
                >
                  {pad2(totalCount)}
                </motion.span>
              </span>
              <span className="text-left font-mono text-[10px] font-bold uppercase leading-[1.35] tracking-[0.2em] text-[#0D0D0D]/60 sm:text-right">
                TITLES
                <br />
                LOGGED
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 divide-x divide-[#0D0D0D]/15 border-t border-[#0D0D0D]/15 sm:grid-cols-4">
            {medalStats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`flex flex-col px-4 py-4 sm:px-6 ${
                  idx >= 2 ? "border-t border-[#0D0D0D]/15 sm:border-t-0" : ""
                } ${idx === 0 ? "pl-0 sm:pl-0" : idx === 2 ? "pl-0 sm:pl-6" : ""} ${
                  idx === 3 ? "pr-0 sm:pr-0" : ""
                }`}
              >
                <span className="font-iron text-3xl leading-none tabular-nums text-[#0D0D0D] sm:text-4xl">
                  {stat.value}
                </span>
                <span className="mt-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#0D0D0D]/60">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Band 2 — Apex Crown Pair */}
      <CrownPair honors={HONORS} />

      {/* Band 3 — Interactive Medal Ledger */}
      <HonorsLedger honors={HONORS} />

      {/* Band 4 — Seamless Closing Row */}
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-4 border-t border-[#0D0D0D]/15 py-8 font-mono text-[11px] font-bold uppercase tracking-[0.2em] sm:flex-row sm:items-center">
          <span className="text-[#0D0D0D]/60">COIMBATORE · INDIA · OFFICIAL RECORD</span>
          <div className="flex flex-wrap items-center gap-6 text-[#0D0D0D]">
            <Link to="/journey" className="inline-flex min-h-[44px] items-center gap-2 underline-offset-4 hover:text-[#D31027] hover:underline">
              <span>DECADE JOURNEY</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/gallery" className="inline-flex min-h-[44px] items-center gap-2 underline-offset-4 hover:text-[#D31027] hover:underline">
              <span>OPEN GALLERY</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
