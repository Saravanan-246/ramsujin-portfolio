import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { MEDIA } from "../../data/media";
import ShowcaseRow from "./ShowcaseRow";

const DECK_SPRING = { stiffness: 140, damping: 32, mass: 0.7 };

// Swap real championship stage shots directly in src/data/media.js
const SPREADS = [
  {
    index: "01",
    year: "2024",
    tag: "BODYBUILDING",
    title: "WFF OVERALL",
    result: "NATIONAL OVERALL CHAMPION",
    location: "INDIA",
    note: "Crowned WFF National Overall Champion across competitive bodybuilding divisions.",
    theme: "dark",
    mediaSide: "right",
    image: MEDIA.wff2024,
    imgPos: "50% 0%",
  },
  {
    index: "02",
    year: "2024",
    tag: "BODYBUILDING",
    title: "MR. SOUTH INDIA",
    result: "CLASSIC WINNER",
    location: "INDIA",
    note: "Regional bodybuilding title earned on the South India championship stage.",
    theme: "light",
    mediaSide: "left",
    image: MEDIA.southIndia2024,
    imgPos: "50% 12%",
  },
  {
    index: "03",
    year: "2024",
    tag: "BODYBUILDING",
    title: "MR. TAMIL NADU",
    result: "CHAMPION OF CHAMPIONS",
    location: "TAMIL NADU",
    note: "State-level bodybuilding sweep securing the overall Champion of Champions title.",
    theme: "red",
    mediaSide: "right",
    image: MEDIA.tamilNadu2024,
    imgPos: "50% 12%",
  },
  {
    index: "04",
    year: "2025",
    tag: "ADDITIONAL · YOGA",
    title: "WORLD YOGA",
    result: "WORLD CHAMPIONSHIP GOLD",
    location: "WORLD STAGE",
    note: "International gold medal pairing physique conditioning with competitive yoga control.",
    theme: "dark",
    mediaSide: "left",
    image: MEDIA.worldYoga2025,
    imgPos: "50% 12%",
  },
];

export default function ShowcaseWall() {
  const reduced = Boolean(useReducedMotion());
  const openerRef = useRef(null);
  const deckRef = useRef(null);

  const { scrollYProgress: openerProgress } = useScroll({
    target: openerRef,
    offset: ["start 85%", "end 30%"],
  });
  const smoothOpener = useSpring(openerProgress, DECK_SPRING);
  const openerBarScaleX = useTransform(smoothOpener, [0, 1], reduced ? [1, 1] : [0.14, 1]);

  // Shared progress across the full sticky deck drives physical recession per plate
  const { scrollYProgress: rawDeckProgress } = useScroll({
    target: deckRef,
    offset: ["start start", "end end"],
  });
  const deckProgress = useSpring(rawDeckProgress, DECK_SPRING);

  return (
    <section
      aria-label="Championship record plates"
      className="relative w-full overflow-x-clip bg-white"
    >
      {/* A. Crisp #FFFFFF Architectural Opener Band */}
      <div ref={openerRef} className="w-full bg-white">
        <div className="mx-auto max-w-[1600px] px-5 pt-12 pb-10 sm:px-10 sm:pt-16 sm:pb-12 lg:px-14">
          <div className="flex items-center justify-between gap-4 border-b border-[#0D0D0D]/15 pb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#0D0D0D]/60 sm:text-[11px]">
            <span>CHAMPIONSHIP RECORD</span>
            <span className="tabular-nums">2024 — 2025</span>
          </div>

          <div className="mt-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <h2 className="font-iron text-[clamp(3.2rem,8.4vw,7.8rem)] uppercase leading-[0.86] tracking-[-0.025em]">
              <span className="text-[#0D0D0D]">IRON </span>
              <span className="text-[#D31027]">PLATES</span>
            </h2>

            <p className="max-w-[34ch] font-mono text-[10px] uppercase leading-[1.6] tracking-[0.18em] text-[#0D0D0D]/70 sm:text-[11px] lg:text-right">
              <span className="block">03 BODYBUILDING CHAMPIONSHIPS (2024)</span>
              <span className="block">PLUS 01 WORLD YOGA GOLD (2025)</span>
            </p>
          </div>
        </div>

        {/* Full-width 4px #D31027 progress bar directly into Plate 01 */}
        <div aria-hidden="true" className="relative h-[4px] w-full bg-[#D31027]/20">
          <motion.div
            style={{ scaleX: openerBarScaleX }}
            className="h-full w-full origin-left bg-[#D31027] will-change-transform"
          />
        </div>
      </div>

      {/* B. Sticky Full-Bleed Alternating Iron Plates */}
      <div ref={deckRef} className="relative w-full bg-[#0B0B0F]">
        {SPREADS.map((row, idx) => (
          <ShowcaseRow
            key={row.index}
            row={row}
            idx={idx}
            total={SPREADS.length}
            deckProgress={deckProgress}
          />
        ))}
      </div>

      {/* C. Clean Static Closing Rule (flush dark into #D31027 Footer) */}
      <div className="relative z-20 w-full border-t border-white/15 bg-[#0B0B0F] px-5 py-6 sm:px-10 lg:px-14">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-2 font-mono text-[10px] uppercase tracking-[0.2em] sm:flex-row sm:items-center sm:justify-between sm:text-[11px]">
          <span className="text-white/60">
            NPC NATIONAL 3RD (2022) · ISY YOGA CUP GOLD (2025)
          </span>
          <span className="font-bold tabular-nums text-[#FF3B4E]">
            2017 — 2026 · RECORD
          </span>
        </div>
      </div>
    </section>
  );
}
