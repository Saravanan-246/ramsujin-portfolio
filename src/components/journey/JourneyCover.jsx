import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MEDIA } from "../../data/media";

const ENTRANCE_EASE = [0.16, 1, 0.3, 1];
const SHUTTER_EASE = [0.76, 0, 0.24, 1];
const SEAM_EASE = [0.22, 1, 0.36, 1];

const STRIPS = [
  { id: "left", src: MEDIA.wff2024, alt: "Bodybuilding stage frame", pos: "50% 12%", offset: "pt-8 sm:pt-12", delay: 0.41 },
  { id: "center", src: MEDIA.heroPortrait, alt: "Athlete studio portrait", pos: "50% 8%", offset: "", delay: 0.35 },
  { id: "right", src: MEDIA.worldYoga2025, alt: "Competitive control frame", pos: "50% 18%", offset: "pb-8 sm:pb-12", delay: 0.41 },
];

export default function JourneyCover() {
  const reduced = Boolean(useReducedMotion());
  const coverRef = useRef(null);
  const [failedMap, setFailedMap] = useState({});
  const [shutterDone, setShutterDone] = useState(reduced);

  // Direct 1:1 scroll dolly (no spring stacked on Lenis)
  const { scrollYProgress } = useScroll({
    target: coverRef,
    offset: ["start start", "end start"],
  });

  const dollyY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 20]);
  const dollyScale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [1, 1.045]);
  const titleScrollY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, -22]);
  const titleScrollOpacity = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [1, 0.22]);

  return (
    <section
      ref={coverRef}
      aria-label="Journey cover"
      className="relative mt-16 flex min-h-[calc(100svh-4rem)] w-full items-center justify-center overflow-hidden border-b-[4px] border-[#D31027] bg-white lg:h-[calc(100svh-4rem)] lg:min-h-[540px] lg:max-h-[940px]"
    >
      {/* Full-Bleed 3-Column Monochrome Triptych — Unified Tripod Dolly */}
      <div className="grid h-full min-h-[calc(100svh-4rem-4px)] w-full grid-cols-3 gap-2 px-2 pt-3 pb-3 sm:gap-3 sm:px-4 lg:min-h-0 lg:gap-4">
        {STRIPS.map((strip, idx) => (
          <div key={strip.id} className={`relative h-full w-full ${strip.offset}`}>
            <div className="relative h-full w-full overflow-hidden bg-[#0D0D0D]">
              <motion.div
                style={{ y: dollyY, scale: dollyScale }}
                className="h-full w-full will-change-transform"
              >
                {!failedMap[strip.id] ? (
                  <motion.img
                    src={strip.src}
                    alt={strip.alt}
                    loading="eager"
                    decoding="async"
                    fetchPriority={idx === 1 ? "high" : "auto"}
                    onError={() => setFailedMap((m) => ({ ...m, [strip.id]: true }))}
                    initial={reduced ? false : { scale: 1.08 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.1, delay: strip.delay, ease: ENTRANCE_EASE }}
                    style={{ objectPosition: strip.pos }}
                    className="h-full w-full object-cover grayscale contrast-[1.14] brightness-[0.82] will-change-transform"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#0D0D0D] font-iron text-4xl text-white/30">
                    0{idx + 1}
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        ))}
      </div>

      {/* Subtle Horizontal Scrim Band Behind Unified Wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 z-10 h-[clamp(7rem,24vw,20rem)] -translate-y-1/2 bg-gradient-to-b from-transparent via-black/48 to-transparent"
      />

      {/* Unified Wordmark Unveil + Calm Tripod Scroll Lift */}
      <motion.div
        style={{ y: titleScrollY, opacity: titleScrollOpacity }}
        className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-4 will-change-transform"
      >
        <div className="overflow-hidden pt-1 pb-1">
          <motion.h1
            initial={
              reduced
                ? false
                : { clipPath: "inset(0% 0% 100% 0%)", scaleX: 1.06 }
            }
            animate={{ clipPath: "inset(0% 0% 0% 0%)", scaleX: 1 }}
            transition={{ duration: 0.72, delay: 0.52, ease: ENTRANCE_EASE }}
            className="origin-center font-iron text-[clamp(4.4rem,16.5vw,15.5rem)] uppercase leading-[0.86] tracking-[-0.025em] text-white select-none will-change-transform"
          >
            JOURNEY
          </motion.h1>
        </div>

        <motion.span
          aria-hidden="true"
          initial={reduced ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.65, delay: 0.65, ease: ENTRANCE_EASE }}
          className="mt-2 h-[4px] w-[clamp(6rem,26vw,24rem)] origin-center bg-[#D31027] will-change-transform lg:h-[6px]"
        />
      </motion.div>

      {/* Cinema Shutter Seam Opening (one-shot mount reveal, unmounts cleanly) */}
      {!reduced && !shutterDone && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
        >
          <motion.div
            initial={{ y: "0%" }}
            animate={{ y: "-102%" }}
            transition={{ duration: 0.78, delay: 0.32, ease: SHUTTER_EASE }}
            className="absolute inset-x-0 top-0 h-[50.5%] bg-[#08080A] will-change-transform"
          />
          <motion.div
            initial={{ y: "0%" }}
            animate={{ y: "102%" }}
            transition={{ duration: 0.78, delay: 0.32, ease: SHUTTER_EASE }}
            onAnimationComplete={() => setShutterDone(true)}
            className="absolute inset-x-0 bottom-0 h-[50.5%] bg-[#08080A] will-change-transform"
          />
          <motion.span
            initial={{ scaleX: 0, opacity: 1 }}
            animate={{ scaleX: 1, opacity: 0 }}
            transition={{
              scaleX: { duration: 0.36, ease: SEAM_EASE },
              opacity: { duration: 0.25, delay: 0.34, ease: "easeOut" },
            }}
            className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 origin-center bg-[#D31027] will-change-transform"
          />
        </div>
      )}
    </section>
  );
}
