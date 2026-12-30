import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

const SPRING = { stiffness: 140, damping: 32, mass: 0.7 };

const THEMES = {
  dark: {
    bg: "bg-[#0B0B0F]",
    hex: "#0B0B0F",
    title: "text-white",
    accent: "text-[#FF3B4E]",
    bar: "bg-[#FF3B4E]",
    body: "text-white/75",
    muted: "text-white/60",
    watermark: "text-white/[0.045]",
    rule: "border-white/15",
  },
  light: {
    bg: "bg-white",
    hex: "#FFFFFF",
    title: "text-[#0D0D0D]",
    accent: "text-[#D31027]",
    bar: "bg-[#D31027]",
    body: "text-[#0D0D0D]/75",
    muted: "text-[#0D0D0D]/60",
    watermark: "text-[#0D0D0D]/[0.05]",
    rule: "border-[#0D0D0D]/15",
  },
  red: {
    bg: "bg-[#D31027]",
    hex: "#D31027",
    title: "text-white",
    accent: "text-white",
    bar: "bg-white",
    body: "text-white/88",
    muted: "text-white/75",
    watermark: "text-black/[0.10]",
    rule: "border-white/25",
  },
};

export default function ShowcaseRow({ row, idx, total, deckProgress }) {
  const reduced = Boolean(useReducedMotion());
  const plateRef = useRef(null);
  const [failed, setFailed] = useState(false);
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

  const theme = THEMES[row.theme] || THEMES.dark;
  const mediaRight = row.mediaSide === "right";
  const hasNext = idx < total - 1;

  // Entrance settle before the plate locks at top-16 (zero top-slicing clip-path)
  const { scrollYProgress: enterProgress } = useScroll({
    target: plateRef,
    offset: ["start end", "start 12%"],
  });
  const enter = useSpring(enterProgress, SPRING);
  const imgScale = useTransform(enter, [0, 1], reduced ? [1, 1] : [1.07, 1]);
  const ruleScaleX = useTransform(enter, [0, 1], reduced ? [1, 1] : [0.2, 1]);

  // Smooth recession as the next sticky plate stacks above this one (desktop only)
  const span = Math.max(1, total - 1);
  const start = idx / span;
  const end = Math.min(1, (idx + 1) / span);
  const canRecede = hasNext && isLg && !reduced;

  const cardScale = useTransform(
    deckProgress,
    [start, end],
    canRecede ? [1, 0.945] : [1, 1]
  );
  const veilOpacity = useTransform(
    deckProgress,
    [start, end],
    canRecede ? [0, 0.28] : [0, 0]
  );

  const edgeFadeStyle = {
    backgroundImage: mediaRight
      ? `linear-gradient(90deg, ${theme.hex} 0%, transparent 100%)`
      : `linear-gradient(270deg, ${theme.hex} 0%, transparent 100%)`,
  };

  return (
    <article
      ref={plateRef}
      style={{ zIndex: 10 + idx }}
      className={`group relative w-full overflow-hidden border-t ${theme.rule} ${
        reduced
          ? ""
          : "lg:sticky lg:top-16 lg:h-[calc(100svh-4rem)] lg:min-h-[540px] lg:max-h-[820px]"
      }`}
    >
      <motion.div
        style={{ scale: cardScale }}
        className={`relative h-full w-full origin-top will-change-transform ${theme.bg}`}
      >
        <div className="mx-auto grid h-full max-w-[1600px] grid-cols-1 items-stretch lg:grid-cols-12">
          {/* Full-Height Darkroom Photo Column — Zero clip-path Head Cropping */}
          <div
            className={`relative aspect-[4/5] max-h-[460px] w-full overflow-hidden bg-[#08080A] lg:col-span-6 lg:aspect-auto lg:h-full lg:max-h-none ${
              mediaRight ? "lg:order-2" : "lg:order-1"
            }`}
          >
            {!failed ? (
              <motion.div
                style={{ scale: imgScale }}
                className="h-full w-full will-change-transform"
              >
                <img
                  src={row.image}
                  alt={`${row.title} — ${row.result}`}
                  loading="lazy"
                  decoding="async"
                  onError={() => setFailed(true)}
                  style={{ objectPosition: row.imgPos || "50% 12%" }}
                  className="h-full w-full object-cover grayscale contrast-[1.14] transition-[filter,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035] group-hover:grayscale-0 group-hover:contrast-[1.04]"
                />
              </motion.div>
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#08080A] font-iron text-7xl text-white">
                {row.index}
              </div>
            )}

            {/* Subtle 8% inner edge blend toward the copy column on lg+ */}
            <div
              aria-hidden="true"
              style={edgeFadeStyle}
              className={`pointer-events-none absolute inset-y-0 hidden w-[8%] lg:block ${
                mediaRight ? "left-0" : "right-0"
              }`}
            />
          </div>

          {/* Tight Ringside Typography Column — Always Crisp opacity: 1 */}
          <div
            className={`relative flex flex-col justify-between overflow-hidden px-5 py-8 sm:px-10 sm:py-12 lg:col-span-6 lg:px-14 lg:py-12 ${
              mediaRight ? "lg:order-1" : "lg:order-2"
            }`}
          >
            {/* Ghost Numeral Watermark */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute -bottom-4 font-iron text-[clamp(7rem,18vw,16rem)] leading-none tabular-nums select-none ${
                theme.watermark
              } ${mediaRight ? "right-4 sm:right-8" : "right-4 sm:right-8 lg:right-10"}`}
            >
              {row.index}
            </span>

            {/* Top Hairline Meta Row */}
            <div
              className={`relative z-10 flex items-center justify-between gap-4 border-b pb-3 font-mono text-[10px] uppercase tracking-[0.2em] sm:text-[11px] ${theme.rule}`}
            >
              <span className={`font-bold tabular-nums ${theme.accent}`}>
                {row.index} / {row.year}
              </span>
              <span className={theme.muted}>{row.tag}</span>
            </div>

            {/* Tightly Grouped Center Title Lockup */}
            <div className="relative z-10 my-10 flex flex-col items-start lg:my-0">
              <h3
                className={`font-iron text-[clamp(2.8rem,6.4vw,6.2rem)] uppercase leading-[0.86] tracking-[-0.025em] ${theme.title}`}
              >
                {row.title}
              </h3>

              <motion.span
                aria-hidden="true"
                style={{ scaleX: ruleScaleX }}
                className={`my-5 block h-[3px] w-24 origin-left will-change-transform ${theme.bar}`}
              />

              <span
                className={`font-mono text-xs font-bold uppercase tracking-[0.2em] sm:text-[13px] ${theme.accent}`}
              >
                {row.result}
              </span>

              <p
                className={`mt-3 max-w-[36ch] font-flow text-xl leading-[1.32] text-balance sm:text-2xl ${theme.body}`}
              >
                {row.note}
              </p>
            </div>

            {/* Bottom Ruled Credential Strip (static, zero links) */}
            <div
              className={`relative z-10 flex items-center justify-between gap-4 border-t pt-3 font-mono text-[10px] uppercase tracking-[0.2em] sm:text-[11px] ${theme.rule} ${theme.muted}`}
            >
              <span>{row.location}</span>
              <span>VERIFIED TITLE</span>
            </div>
          </div>
        </div>

        {/* Subtle recession darkening veil as the next plate covers this one */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: veilOpacity }}
          className="pointer-events-none absolute inset-0 z-30 bg-black will-change-opacity"
        />
      </motion.div>
    </article>
  );
}
