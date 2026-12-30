import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { HONORS } from "../../data/honors";

const HONOR_YEARS = HONORS.map((h) => Number(h.year));
const HONOR_SPAN = `${Math.min(...HONOR_YEARS)} — ${Math.max(...HONOR_YEARS)}`;

const IRON_ROWS = [
  { label: "WFF National Overall", meta: "2024", accent: true },
  { label: "Mr. South India", meta: "2024" },
  { label: "Mr. Tamil Nadu", meta: "2024" },
  { label: "NPC National 3rd", meta: "2022" },
];

const YOGA_ROWS = [
  { label: "World Yoga Championship Gold", meta: "2025", accent: true },
  { label: "ISY Yoga Federation Cup Gold", meta: "2025" },
  { label: "Mobility & Control", meta: "ACTIVE" },
];

function PoleRows({ rows }) {
  return (
    <ul className="mt-6 divide-y divide-white/12 border-y border-white/15">
      {rows.map((row) => (
        <li
          key={row.label}
          className="flex items-baseline justify-between gap-4 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-white/90 sm:text-[13px]"
        >
          <span>{row.label}</span>
          <span
            className={`shrink-0 tabular-nums ${
              row.accent ? "font-bold text-[#FF3B4E]" : "text-white/65"
            }`}
          >
            {row.meta}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function DualIdentityBand() {
  const reduced = Boolean(useReducedMotion());
  const bandRef = useRef(null);
  const [hoverSide, setHoverSide] = useState(null);
  const [isLg, setIsLg] = useState(
    () => typeof window !== "undefined" && Boolean(window.matchMedia?.("(min-width: 1024px)").matches)
  );

  useEffect(() => {
    const mq = window.matchMedia?.("(min-width: 1024px)");
    if (!mq) return;
    const onChange = (e) => setIsLg(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Direct 1:1 calm scroll glide (zero useSpring / useVelocity wobble on Lenis)
  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ["start end", "center 55%"],
  });
  const drift = !reduced && isLg ? 18 : 0;
  const ironX = useTransform(scrollYProgress, [0, 1], [-drift, 0]);
  const yogaX = useTransform(scrollYProgress, [0, 1], [drift, 0]);

  const dimIron = isLg && hoverSide === "yoga";
  const dimYoga = isLg && hoverSide === "iron";
  const fillYoga = isLg && hoverSide === "yoga";

  return (
    <section
      ref={bandRef}
      aria-label="Primary and additional disciplines"
      className="relative w-full overflow-x-clip border-t-[4px] border-[#D31027] bg-[#0B0B0F] py-14 text-white sm:py-16 lg:py-20"
    >
      {/* Top Hairline Bar */}
      <div className="mx-auto max-w-[1600px] px-5 sm:px-10 lg:px-14">
        <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-3 font-mono text-[10px] uppercase tracking-[0.22em] sm:text-[11px]">
          <span className="font-bold text-[#FF3B4E]">PRIMARY &amp; ADDITIONAL</span>
          <span className="tabular-nums text-white/55">{HONOR_SPAN}</span>
        </div>

        {/* Asymmetric 12-Column Split — IRON Primary (7) / YOGA Secondary (5) */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12">
          {/* Left Pole — IRON (Primary) */}
          <div
            onMouseEnter={() => isLg && setHoverSide("iron")}
            onMouseLeave={() => setHoverSide(null)}
            className={`pt-8 pb-8 transition-opacity duration-300 lg:col-span-7 lg:border-r lg:border-white/15 lg:pr-12 lg:pb-2 ${
              dimIron ? "opacity-50" : "opacity-100"
            }`}
          >
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF3B4E]">
              01 · PRIMARY DISCIPLINE
            </p>
            <motion.h2
              style={{ x: ironX }}
              className="mt-2 font-iron text-[clamp(4.2rem,10.5vw,9.4rem)] uppercase leading-[0.86] tracking-[-0.025em] text-white will-change-transform"
            >
              IRON
            </motion.h2>
            <PoleRows rows={IRON_ROWS} />
          </div>

          {/* Right Pole — YOGA (Secondary / Additional) */}
          <div
            onMouseEnter={() => isLg && setHoverSide("yoga")}
            onMouseLeave={() => setHoverSide(null)}
            className={`flex flex-col justify-between border-t border-white/15 pt-8 pb-2 transition-opacity duration-300 lg:col-span-5 lg:border-t-0 lg:pl-12 ${
              dimYoga ? "opacity-50" : "opacity-100"
            }`}
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/60">
                02 · ADDITIONAL
              </p>
              <motion.h2
                style={{ x: yogaX }}
                className={`mt-2 font-iron text-[clamp(3.2rem,7.2vw,6.4rem)] uppercase leading-[0.88] tracking-[-0.02em] transition-colors duration-300 will-change-transform ${
                  fillYoga
                    ? "text-white"
                    : "text-transparent [-webkit-text-stroke:1.4px_#FFFFFF]"
                }`}
              >
                YOGA
              </motion.h2>
              <PoleRows rows={YOGA_ROWS} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
