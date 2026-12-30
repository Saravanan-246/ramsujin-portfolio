import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { MEDIA } from "../../data/media";
import HeroShutter from "./HeroShutter";

// Swap this single line (or MEDIA.heroPortrait in src/data/media.js) with Ram's black-backdrop portrait
const HERO_IMAGE = MEDIA.heroPortrait;

const REVEAL_EASE = [0.16, 1, 0.3, 1];
const PAN_SPRING = { stiffness: 120, damping: 24, mass: 0.6 };
const SCROLL_SPRING = { stiffness: 120, damping: 28, restDelta: 0.001 };

const SEAMLESS_VIGNETTE = {
  backgroundImage:
    "linear-gradient(90deg, #08080A 0%, transparent 14%, transparent 86%, #08080A 100%), linear-gradient(180deg, #08080A 0%, transparent 10%), linear-gradient(0deg, #08080A 0%, transparent 8%)",
};

const MOBILE_VIGNETTE = {
  backgroundImage:
    "linear-gradient(90deg, #08080A 0%, transparent 14%, transparent 86%, #08080A 100%), linear-gradient(180deg, rgba(8,8,10,0.75) 0%, transparent 22%), linear-gradient(0deg, #08080A 0%, rgba(8,8,10,0.55) 20%, transparent 40%)",
};

function PortraitFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#08080A] font-iron text-[clamp(4.8rem,14vw,8.5rem)] leading-none tracking-[-0.02em] select-none">
      <span className="text-white">R</span>
      <span className="text-[#D31027]">S</span>
    </div>
  );
}

export default function Hero({ ready = true }) {
  const reduced = Boolean(useReducedMotion());
  const heroRef = useRef(null);
  const [imgError, setImgError] = useState(false);
  // Slight offset when handing off directly from Preloader so the split reveal reads cleanly
  const [waitedForPreloader] = useState(() => !ready);
  const [fine, setFine] = useState(
    () => typeof window !== "undefined" && Boolean(window.matchMedia?.("(pointer: fine)").matches)
  );

  const active = ready || reduced;
  const revealDelay = waitedForPreloader && !reduced ? 0.14 : 0;

  useEffect(() => {
    const mq = window.matchMedia?.("(pointer: fine)");
    if (!mq) return;
    const onChange = (e) => setFine(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Desktop 3-plane fine-pointer parallax (dedicated inner wrappers, zero scroll conflict)
  const rawPanX = useMotionValue(0);
  const rawPanY = useMotionValue(0);
  const panX = useSpring(rawPanX, PAN_SPRING);
  const panY = useSpring(rawPanY, PAN_SPRING);

  const ramPanX = useTransform(panX, [-1, 1], fine && !reduced ? [-10, 10] : [0, 0]);
  const ramPanY = useTransform(panY, [-1, 1], fine && !reduced ? [-5, 5] : [0, 0]);
  const imgPanX = useTransform(panX, [-1, 1], fine && !reduced ? [5, -5] : [0, 0]);
  const imgPanY = useTransform(panY, [-1, 1], fine && !reduced ? [3, -3] : [0, 0]);
  const sujinPanX = useTransform(panX, [-1, 1], fine && !reduced ? [-16, 16] : [0, 0]);
  const sujinPanY = useTransform(panY, [-1, 1], fine && !reduced ? [-8, 8] : [0, 0]);

  // Continuous scroll-parting exit straight into #D31027 ManifestoBand
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const s = useSpring(scrollYProgress, SCROLL_SPRING);

  const ramScrollX = useTransform(s, [0, 1], reduced ? [0, 0] : [0, -56]);
  const ramScrollOpacity = useTransform(s, [0, 1], reduced ? [1, 1] : [1, 0.5]);
  const sujinScrollX = useTransform(s, [0, 1], reduced ? [0, 0] : [0, 56]);
  const sujinScrollOpacity = useTransform(s, [0, 1], reduced ? [1, 1] : [1, 0.6]);
  const imgScrollY = useTransform(s, [0, 1], reduced ? [0, 0] : [0, 30]);
  const imgScrollScale = useTransform(s, [0, 1], reduced ? [1, 1] : [1, 1.06]);
  const seamScaleX = useTransform(s, [0, 1], reduced ? [1, 1] : [0.25, 1]);

  const handleMouseMove = (e) => {
    if (!fine || reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    rawPanX.set(Math.max(-1, Math.min(1, nx)));
    rawPanY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handleMouseLeave = () => {
    rawPanX.set(0);
    rawPanY.set(0);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="RAM SUJIN — Bodybuilding Champion"
      className="relative mt-16 w-full overflow-x-clip border-b-[4px] border-[#D31027]/25 bg-[#08080A] text-white lg:h-[calc(100svh-4rem)] lg:min-h-[544px] lg:max-h-[964px]"
    >
      <div className="relative mx-auto flex min-h-[calc(100svh-4rem-4px)] w-full max-w-[1600px] flex-col overflow-hidden lg:h-full lg:min-h-0">
        {/* Single accessible H1 paired with the layered poster planes */}
        <h1 className="sr-only">
          RAM SUJIN — WFF National Overall Bodybuilding Champion and Fitness Model
        </h1>

        {/* ============================================================
            DESKTOP LAYERED POSTER STAGE (lg+)
            ============================================================ */}
        <div className="hidden h-full min-h-0 flex-1 flex-col lg:flex">
          {/* A. Top Metadata Bar */}
          <motion.div
            initial={reduced ? false : { opacity: 0.35, y: 8 }}
            animate={active ? { opacity: 1, y: 0 } : { opacity: 0.35, y: 8 }}
            transition={{ duration: 0.6, delay: revealDelay + 0.16, ease: REVEAL_EASE }}
            className="relative z-30 flex shrink-0 items-center justify-between gap-4 border-b border-white/12 px-10 pt-4 pb-3 font-mono text-[11px] uppercase tracking-[0.22em] lg:px-14"
          >
            <span className="text-white/70">COIMBATORE · INDIA</span>
            <span className="font-bold text-[#FF3B4E]">BODYBUILDING CHAMPION</span>
            <span className="tabular-nums text-white/70">2017 — 2026</span>
          </motion.div>

          {/* B. Core Layered Poster Arena */}
          <div className="relative min-h-0 w-full flex-1 overflow-hidden">
            {/* Subtle Swiss Print Crosshair Midline + Outer Ticks */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 z-0 h-[1px] -translate-y-1/2 bg-white/[0.06]"
            >
              <span className="absolute left-6 top-1/2 h-3 w-[1px] -translate-y-1/2 bg-white/15 xl:left-10" />
              <span className="absolute right-6 top-1/2 h-3 w-[1px] -translate-y-1/2 bg-white/15 xl:right-10" />
            </div>

            {/* Plane 1 — Back Monumental RAM (tight against right shoulder) */}
            <motion.div
              aria-hidden="true"
              style={{ x: ramScrollX, opacity: ramScrollOpacity }}
              className="pointer-events-none absolute top-[12%] left-[6%] z-10 select-none will-change-transform xl:left-[8%]"
            >
              <motion.div
                style={fine && !reduced ? { x: ramPanX, y: ramPanY } : undefined}
                className="will-change-transform"
              >
                <div className="overflow-hidden pt-1 pb-1">
                  <motion.span
                    initial={reduced ? false : { x: -36, y: "18%" }}
                    animate={active ? { x: 0, y: "0%" } : { x: -36, y: "18%" }}
                    transition={{ duration: 0.78, delay: revealDelay, ease: REVEAL_EASE }}
                    className="block font-iron text-[clamp(5.4rem,15.5vw,14.5rem)] uppercase leading-[0.88] tracking-[-0.025em] text-white will-change-transform"
                  >
                    RAM
                  </motion.span>
                </div>
              </motion.div>
            </motion.div>

            {/* Plane 2 — Seamless Borderless Center Portrait */}
            <motion.div
              style={{ y: imgScrollY, scale: imgScrollScale }}
              className="pointer-events-none absolute bottom-0 left-1/2 z-20 h-[96%] w-[46vw] max-w-[600px] -translate-x-1/2 origin-bottom will-change-transform xl:w-[40vw]"
            >
              <motion.div
                initial={reduced ? false : { clipPath: "inset(8% 0% 0% 0%)" }}
                animate={
                  active
                    ? { clipPath: "inset(0% 0% 0% 0%)" }
                    : { clipPath: "inset(8% 0% 0% 0%)" }
                }
                transition={{ duration: 0.9, delay: revealDelay, ease: REVEAL_EASE }}
                className="relative h-full w-full overflow-hidden will-change-[clip-path]"
              >
                <motion.div
                  style={fine && !reduced ? { x: imgPanX, y: imgPanY } : undefined}
                  className="absolute -inset-[10px] will-change-transform"
                >
                  {!imgError ? (
                    <motion.img
                      src={HERO_IMAGE}
                      alt="RAM SUJIN monochrome bodybuilding studio portrait"
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      onError={() => setImgError(true)}
                      initial={reduced ? false : { scale: 1.1 }}
                      animate={active ? { scale: 1 } : { scale: 1.1 }}
                      transition={{ duration: 0.9, delay: revealDelay, ease: REVEAL_EASE }}
                      className="h-full w-full object-cover object-top grayscale contrast-[1.14] brightness-[0.98] will-change-transform"
                    />
                  ) : (
                    <PortraitFallback />
                  )}
                </motion.div>

                {/* Seamless #08080A edge dissolves so studio borders vanish completely */}
                <div
                  aria-hidden="true"
                  style={SEAMLESS_VIGNETTE}
                  className="pointer-events-none absolute inset-0 z-10"
                />
              </motion.div>
            </motion.div>

            {/* Plane 3 — Front Monumental SUJIN (tight against lower-right flank) */}
            <motion.div
              aria-hidden="true"
              style={{ x: sujinScrollX, opacity: sujinScrollOpacity }}
              className="pointer-events-none absolute right-[6%] bottom-[13%] z-30 select-none will-change-transform xl:right-[8%]"
            >
              <motion.div
                style={fine && !reduced ? { x: sujinPanX, y: sujinPanY } : undefined}
                className="will-change-transform"
              >
                <div className="overflow-hidden pt-1 pb-1">
                  <motion.span
                    initial={reduced ? false : { x: 36, y: "-14%" }}
                    animate={active ? { x: 0, y: "0%" } : { x: 36, y: "-14%" }}
                    transition={{ duration: 0.78, delay: revealDelay, ease: REVEAL_EASE }}
                    className="block font-iron text-[clamp(5.2rem,14.8vw,13.8rem)] uppercase leading-[0.88] tracking-[-0.025em] text-[#D31027] will-change-transform"
                  >
                    SUJIN
                  </motion.span>
                </div>
              </motion.div>
            </motion.div>

            {/* Upper-Right Anchor Micro-Block */}
            <div className="pointer-events-none absolute top-[14%] right-[6%] z-30 flex flex-col items-end gap-1 text-right xl:right-[8%]">
              <motion.span
                aria-hidden="true"
                initial={reduced ? false : { scaleX: 0 }}
                animate={active ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.6, delay: revealDelay + 0.18, ease: REVEAL_EASE }}
                className="mb-1.5 h-[2px] w-8 origin-right bg-[#D31027] will-change-transform"
              />
              <motion.span
                initial={reduced ? false : { opacity: 0.35, y: 8 }}
                animate={active ? { opacity: 1, y: 0 } : { opacity: 0.35, y: 8 }}
                transition={{ duration: 0.6, delay: revealDelay + 0.22, ease: REVEAL_EASE }}
                className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-white"
              >
                WFF OVERALL · 2024
              </motion.span>
              <motion.span
                initial={reduced ? false : { opacity: 0.35, y: 8 }}
                animate={active ? { opacity: 1, y: 0 } : { opacity: 0.35, y: 8 }}
                transition={{ duration: 0.6, delay: revealDelay + 0.26, ease: REVEAL_EASE }}
                className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/60"
              >
                MR. SOUTH INDIA · MR. TAMIL NADU
              </motion.span>
            </div>

            {/* Lower-Left Anchor Micro-Block */}
            <div className="pointer-events-none absolute bottom-[13%] left-[6%] z-30 flex max-w-[30ch] flex-col items-start xl:left-[8%]">
              <div className="relative pl-3.5">
                <motion.span
                  aria-hidden="true"
                  initial={reduced ? false : { scaleY: 0 }}
                  animate={active ? { scaleY: 1 } : { scaleY: 0 }}
                  transition={{ duration: 0.6, delay: revealDelay + 0.18, ease: REVEAL_EASE }}
                  className="absolute inset-y-0 left-0 w-[2px] origin-top bg-[#D31027] will-change-transform"
                />
                <motion.p
                  initial={reduced ? false : { opacity: 0.35, y: 8 }}
                  animate={active ? { opacity: 1, y: 0 } : { opacity: 0.35, y: 8 }}
                  transition={{ duration: 0.6, delay: revealDelay + 0.22, ease: REVEAL_EASE }}
                  className="font-flow text-xl leading-[1.28] text-white/90 text-balance"
                >
                  National Overall Champion &amp; Fitness Model
                </motion.p>
                <motion.p
                  initial={reduced ? false : { opacity: 0.35, y: 8 }}
                  animate={active ? { opacity: 1, y: 0 } : { opacity: 0.35, y: 8 }}
                  transition={{ duration: 0.6, delay: revealDelay + 0.28, ease: REVEAL_EASE }}
                  className="mt-1.5 font-mono text-[10px] uppercase leading-[1.45] tracking-[0.14em] text-white/55"
                >
                  NPC National 3rd (2022) · Additional: World Yoga Gold &amp; ISY Cup Gold (2025)
                </motion.p>
              </div>
            </div>
          </div>

          {/* C. Bottom Ruled Anchor Strip */}
          <motion.div
            initial={reduced ? false : { opacity: 0.35, y: 8 }}
            animate={active ? { opacity: 1, y: 0 } : { opacity: 0.35, y: 8 }}
            transition={{ duration: 0.6, delay: revealDelay + 0.2, ease: REVEAL_EASE }}
            className="relative z-30 flex shrink-0 items-center justify-between gap-4 border-t border-white/12 bg-[#08080A] px-10 py-3 font-mono text-[11px] uppercase tracking-[0.2em] lg:px-14"
          >
            <span className="text-white/65">FITNESS MODEL · PHYSIQUE · WELLNESS</span>
            <span className="font-bold text-[#FF3B4E]">@RAMSUJIN</span>
          </motion.div>
        </div>

        {/* ============================================================
            DEDICATED MOBILE & TABLET POSTER (< lg)
            ============================================================ */}
        <div className="flex min-h-[calc(100svh-4rem-4px)] flex-col bg-[#08080A] lg:hidden">
          {/* Top Bar */}
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/12 px-4 pt-3.5 pb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/70 sm:px-8">
            <span>COIMBATORE · INDIA</span>
            <span className="tabular-nums">2017 — 2026</span>
          </div>

          {/* Seamless Portrait + Overlapping Name Band */}
          <div className="relative aspect-[4/5] max-h-[50svh] w-full overflow-hidden bg-[#08080A] sm:max-h-[56svh]">
            <motion.div
              initial={reduced ? false : { clipPath: "inset(8% 0% 0% 0%)" }}
              animate={
                active
                  ? { clipPath: "inset(0% 0% 0% 0%)" }
                  : { clipPath: "inset(8% 0% 0% 0%)" }
              }
              transition={{ duration: 0.9, delay: revealDelay, ease: REVEAL_EASE }}
              className="absolute inset-0 will-change-[clip-path]"
            >
              {!imgError ? (
                <motion.img
                  src={HERO_IMAGE}
                  alt="RAM SUJIN monochrome bodybuilding studio portrait"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  onError={() => setImgError(true)}
                  initial={reduced ? false : { scale: 1.1 }}
                  animate={active ? { scale: 1 } : { scale: 1.1 }}
                  transition={{ duration: 0.9, delay: revealDelay, ease: REVEAL_EASE }}
                  className="h-full w-full object-cover object-top grayscale contrast-[1.14] brightness-[0.98] will-change-transform"
                />
              ) : (
                <PortraitFallback />
              )}
              <div
                aria-hidden="true"
                style={MOBILE_VIGNETTE}
                className="pointer-events-none absolute inset-0 z-10"
              />
            </motion.div>

            {/* RAM top-left */}
            <motion.span
              aria-hidden="true"
              initial={reduced ? false : { x: -24, opacity: 0.4 }}
              animate={active ? { x: 0, opacity: 1 } : { x: -24, opacity: 0.4 }}
              transition={{ duration: 0.72, delay: revealDelay, ease: REVEAL_EASE }}
              className="pointer-events-none absolute top-3 left-4 z-20 font-iron text-[clamp(3.2rem,14vw,4.8rem)] uppercase leading-[0.88] tracking-[-0.02em] text-white select-none sm:left-8"
            >
              RAM
            </motion.span>

            {/* SUJIN bottom-right */}
            <motion.span
              aria-hidden="true"
              initial={reduced ? false : { x: 24, opacity: 0.4 }}
              animate={active ? { x: 0, opacity: 1 } : { x: 24, opacity: 0.4 }}
              transition={{ duration: 0.72, delay: revealDelay + 0.08, ease: REVEAL_EASE }}
              className="pointer-events-none absolute right-4 bottom-3 z-20 font-iron text-[clamp(3.2rem,14vw,4.8rem)] uppercase leading-[0.88] tracking-[-0.02em] text-[#D31027] select-none sm:right-8"
            >
              SUJIN
            </motion.span>
          </div>

          {/* Tight Copy Block Below Portrait */}
          <div className="flex flex-1 flex-col justify-center gap-2.5 px-4 py-5 sm:px-8">
            <motion.span
              initial={reduced ? false : { opacity: 0.35, y: 8 }}
              animate={active ? { opacity: 1, y: 0 } : { opacity: 0.35, y: 8 }}
              transition={{ duration: 0.6, delay: revealDelay + 0.16, ease: REVEAL_EASE }}
              className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF3B4E]"
            >
              BODYBUILDING CHAMPION
            </motion.span>
            <motion.p
              initial={reduced ? false : { opacity: 0.35, y: 8 }}
              animate={active ? { opacity: 1, y: 0 } : { opacity: 0.35, y: 8 }}
              transition={{ duration: 0.6, delay: revealDelay + 0.22, ease: REVEAL_EASE }}
              className="border-l-[2px] border-[#D31027] pl-3 font-flow text-xl leading-[1.3] text-white/95"
            >
              WFF National Overall Champion · Mr. South India · Mr. Tamil Nadu
            </motion.p>
            <motion.p
              initial={reduced ? false : { opacity: 0.35, y: 8 }}
              animate={active ? { opacity: 1, y: 0 } : { opacity: 0.35, y: 8 }}
              transition={{ duration: 0.6, delay: revealDelay + 0.28, ease: REVEAL_EASE }}
              className="pl-[14px] font-mono text-[10px] uppercase leading-[1.5] tracking-[0.13em] text-white/55"
            >
              NPC National 3rd (2022) · Additional: World Yoga Gold &amp; ISY Cup Gold (2025)
            </motion.p>
          </div>

          {/* Bottom Ruled Strip */}
          <div className="flex shrink-0 items-center justify-between gap-3 border-t border-white/12 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] sm:px-8">
            <span className="text-white/65">FITNESS MODEL</span>
            <span className="font-bold text-[#FF3B4E]">@RAMSUJIN</span>
          </div>
        </div>

        {/* Twin #D31027 Split-Curtain Opening Blades (reused untouched) */}
        <HeroShutter active={active} delay={revealDelay} reduced={reduced} />
      </div>

      {/* Bottom 4px #D31027 progress seam priming ManifestoBand below */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: seamScaleX }}
        className="pointer-events-none absolute inset-x-0 -bottom-[4px] z-40 h-[4px] origin-left bg-[#D31027] will-change-transform"
      />
    </section>
  );
}
