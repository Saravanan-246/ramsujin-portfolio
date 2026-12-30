import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const PEEL_EASE = [0.76, 0, 0.24, 1];
const SETTLE_EASE = [0.16, 1, 0.3, 1];
const DRAW_EASE = [0.22, 1, 0.36, 1];

// One-shot IntersectionObserver reveal (fires via rAF when already in viewport)
function useRevealOnce(ref, reduced) {
  const [revealed, setRevealed] = useState(Boolean(reduced));

  useEffect(() => {
    if (reduced || revealed) return;
    const el = ref.current;
    if (!el) return;

    const rafId = window.requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        setRevealed(true);
      }
    });

    if (typeof IntersectionObserver === "undefined") {
      return () => window.cancelAnimationFrame(rafId);
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setRevealed(true);
          obs.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );
    obs.observe(el);

    return () => {
      window.cancelAnimationFrame(rafId);
      obs.disconnect();
    };
  }, [ref, reduced, revealed]);

  return reduced || revealed;
}

function Plate({ plate, onSelect, dark = false, aspect = "aspect-[4/5]", className = "", cinema = false }) {
  const reduced = Boolean(useReducedMotion());
  const ref = useRef(null);
  const revealed = useRevealOnce(ref, reduced);
  const [failed, setFailed] = useState(false);

  return (
    <div ref={ref} className={className}>
      <button
        type="button"
        onClick={() => onSelect(plate.idx)}
        aria-label={`Inspect ${plate.shortTitle} ${plate.year}`}
        className="group block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D31027]"
      >
        <div
          className={`relative w-full overflow-hidden ${dark ? "bg-[#08080A]" : "bg-[#0D0D0D]"} ${aspect}`}
        >
          {/* Cinema widescreen top & bottom #D31027 framing bars */}
          {cinema && (
            <>
              <motion.span
                aria-hidden="true"
                initial={reduced ? false : { scaleX: 0 }}
                animate={{ scaleX: revealed ? 1 : 0 }}
                transition={{ duration: 0.8, ease: DRAW_EASE }}
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] origin-left bg-[#D31027] will-change-transform"
              />
              <motion.span
                aria-hidden="true"
                initial={reduced ? false : { scaleX: 0 }}
                animate={{ scaleX: revealed ? 1 : 0 }}
                transition={{ duration: 0.8, ease: DRAW_EASE }}
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[2px] origin-right bg-[#D31027] will-change-transform"
              />
            </>
          )}

          {/* Optical settle wrapper isolated from CSS hover transform on <img> */}
          <motion.div
            initial={reduced ? false : { scale: 1.06 }}
            animate={{ scale: revealed ? 1 : 1.06 }}
            transition={{ duration: 1.15, ease: SETTLE_EASE }}
            className="h-full w-full will-change-transform"
          >
            {!failed ? (
              <img
                src={plate.image}
                alt={`${plate.shortTitle} ${plate.year}`}
                loading="lazy"
                decoding="async"
                onError={() => setFailed(true)}
                style={{ objectPosition: plate.imgPos || "50% 10%" }}
                className="h-full w-full object-cover grayscale contrast-[1.12] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.028] group-hover:grayscale-0 group-hover:contrast-[1.04]"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center font-iron text-5xl text-white">
                {String(plate.idx + 1).padStart(2, "0")}
              </div>
            )}
          </motion.div>

          {/* Top-down darkroom matte veil peel (reveals head & shoulders FIRST) */}
          {!reduced && (
            <motion.div
              aria-hidden="true"
              initial={{ scaleY: 1 }}
              animate={{ scaleY: revealed ? 0 : 1 }}
              transition={{ duration: 0.82, ease: PEEL_EASE }}
              className={`pointer-events-none absolute inset-0 z-10 origin-bottom will-change-transform ${
                dark ? "bg-[#08080A]" : "bg-white"
              }`}
            />
          )}
        </div>

        {/* Minimal Single-Line Caption */}
        <motion.div
          initial={reduced ? false : { opacity: 0.3, y: 8 }}
          animate={{ opacity: revealed ? 1 : 0.3, y: revealed ? 0 : 8 }}
          transition={{ duration: 0.6, ease: SETTLE_EASE }}
          className={`relative mt-3 flex items-baseline justify-between gap-4 border-t pt-2.5 pb-1.5 will-change-transform ${
            dark ? "border-white/15" : "border-[#0D0D0D]/15"
          }`}
        >
          <div className="flex min-w-0 items-baseline gap-3">
            <span
              className={`shrink-0 font-mono text-[11px] font-bold tabular-nums tracking-[0.14em] ${
                dark ? "text-[#FF3B4E]" : "text-[#D31027]"
              }`}
            >
              {plate.year}
            </span>
            <span
              className={`truncate font-iron text-xl uppercase leading-none sm:text-2xl lg:text-3xl ${
                dark ? "text-white" : "text-[#0D0D0D]"
              }`}
            >
              {plate.shortTitle}
            </span>
          </div>
          <span
            className={`shrink-0 font-mono text-[10px] font-bold uppercase tracking-[0.2em] ${
              plate.isTitle
                ? dark
                  ? "text-[#FF3B4E]"
                  : "text-[#D31027]"
                : dark
                  ? "text-white/55"
                  : "text-[#0D0D0D]/55"
            }`}
          >
            {plate.stamp}
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[#D31027] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
          />
        </motion.div>
      </button>
    </div>
  );
}

function ChapterHeading({ num, label, dark = false }) {
  const reduced = Boolean(useReducedMotion());
  const headRef = useRef(null);
  const revealed = useRevealOnce(headRef, reduced);

  return (
    <div ref={headRef} className="relative mb-10 pb-4 sm:mb-14">
      <div className="flex items-baseline gap-4">
        <span
          className={`font-mono text-xs font-bold tracking-[0.22em] ${
            dark ? "text-[#FF3B4E]" : "text-[#D31027]"
          }`}
        >
          {num}
        </span>
        <div className="overflow-hidden pt-1 pb-1">
          <motion.h2
            initial={reduced ? false : { y: "100%" }}
            animate={{ y: revealed ? "0%" : "100%" }}
            transition={{ duration: 0.72, ease: SETTLE_EASE }}
            className={`font-iron text-[clamp(2rem,4.8vw,4.2rem)] uppercase leading-none tracking-[-0.02em] will-change-transform ${
              dark ? "text-white" : "text-[#0D0D0D]"
            }`}
          >
            {label}
          </motion.h2>
        </div>
      </div>
      <div className={`relative mt-4 h-px w-full ${dark ? "bg-white/15" : "bg-[#0D0D0D]/15"}`}>
        <motion.span
          aria-hidden="true"
          initial={reduced ? false : { scaleX: 0 }}
          animate={{ scaleX: revealed ? 1 : 0 }}
          transition={{ duration: 0.8, ease: DRAW_EASE }}
          className="absolute inset-y-0 left-0 h-[2px] w-full origin-left bg-[#D31027] will-change-transform"
        />
      </div>
    </div>
  );
}

export default function ContactWall({ plates, onSelect }) {
  const reduced = Boolean(useReducedMotion());
  const champRef = useRef(null);
  const [activeHud, setActiveHud] = useState("01 · ORIGINS");

  // Direct 1:1 reading hairline & watermark drift (zero springs stacked on Lenis)
  const { scrollYProgress } = useScroll();
  const { scrollYProgress: champProgress } = useScroll({
    target: champRef,
    offset: ["start end", "end start"],
  });
  const watermarkY = useTransform(champProgress, [0, 1], reduced ? [0, 0] : [22, -22]);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("[data-chapter-hud]"));
    if (!sections.length || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        const nextLabel = hit?.target.getAttribute("data-chapter-hud");
        if (nextLabel) setActiveHud(nextLabel);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0 }
    );
    sections.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const origins = plates.filter((p) => Number(p.year) <= 2021);
  const champ = plates.filter((p) => Number(p.year) >= 2022 && Number(p.year) <= 2024);
  const beyond = plates.filter((p) => Number(p.year) >= 2025);

  return (
    <div className="relative w-full">
      {/* Top 2px #D31027 reading hairline (1:1 locked to scrollYProgress) */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: reduced ? 1 : scrollYProgress }}
        className="pointer-events-none fixed top-16 right-0 left-0 z-30 h-[2px] origin-left bg-[#D31027] will-change-transform"
      />

      {/* Bottom-left chapter HUD (lg+ only, calm crossfade) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-5 left-6 z-20 hidden lg:block mix-blend-difference"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={activeHud}
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: SETTLE_EASE }}
            className="block font-mono text-[10px] uppercase leading-5 tracking-[0.22em] text-white"
          >
            {activeHud}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Chapter 01 — ORIGINS (#FFFFFF) */}
      <section data-chapter-hud="01 · ORIGINS" aria-label="Origins" className="w-full bg-white text-[#0D0D0D]">
        <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-10 sm:py-24 lg:px-14">
          <ChapterHeading num="01" label="ORIGINS" />
          <div className="flex flex-col gap-16 sm:gap-24 lg:gap-28">
            <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-start md:gap-8">
              {origins[0] && <Plate plate={origins[0]} onSelect={onSelect} aspect="aspect-[3/4]" className="md:col-span-5" />}
              {origins[1] && <Plate plate={origins[1]} onSelect={onSelect} aspect="aspect-[4/5]" className="md:col-span-6 md:col-start-7 md:mt-24" />}
            </div>
            {origins[2] && (
              <div className="grid grid-cols-1 md:grid-cols-12">
                <Plate plate={origins[2]} onSelect={onSelect} aspect="aspect-[16/10]" className="md:col-span-8 md:col-start-3" />
              </div>
            )}
            <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-start md:gap-8">
              {origins[3] && <Plate plate={origins[3]} onSelect={onSelect} aspect="aspect-[4/5]" className="md:col-span-6 md:mt-16" />}
              {origins[4] && <Plate plate={origins[4]} onSelect={onSelect} aspect="aspect-[3/4]" className="md:col-span-5 md:col-start-8" />}
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 02 — CHAMPIONSHIP (#08080A Obsidian Centerpiece) */}
      <section
        ref={champRef}
        data-chapter-hud="02 · CHAMPIONSHIP"
        aria-label="Championship"
        className="relative w-full overflow-x-clip bg-[#08080A] text-white"
      >
        <motion.span
          aria-hidden="true"
          style={{ y: watermarkY }}
          className="pointer-events-none absolute top-20 right-4 z-0 font-iron text-[clamp(10rem,28vw,26rem)] leading-none text-transparent [-webkit-text-stroke:1.25px_rgba(255,255,255,0.06)] select-none will-change-transform lg:right-10"
        >
          2024
        </motion.span>
        <div className="relative z-10 mx-auto max-w-[1600px] px-5 py-16 sm:px-10 sm:py-24 lg:px-14 lg:py-28">
          <ChapterHeading num="02" label="CHAMPIONSHIP" dark />
          <div className="flex flex-col gap-16 sm:gap-24 lg:gap-28">
            {champ.map((plate, i) =>
              plate.isTitle ? (
                <Plate
                  key={plate.id}
                  plate={plate}
                  onSelect={onSelect}
                  dark
                  cinema
                  aspect={i % 2 === 0 ? "aspect-[16/9]" : "aspect-[16/10]"}
                />
              ) : (
                <div key={plate.id} className="grid grid-cols-1 md:grid-cols-12">
                  <Plate
                    plate={plate}
                    onSelect={onSelect}
                    dark
                    aspect="aspect-[16/10]"
                    className="md:col-span-7 md:col-start-3"
                  />
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Chapter 03 — BEYOND (#FFFFFF) */}
      <section data-chapter-hud="03 · BEYOND" aria-label="Beyond" className="w-full bg-white text-[#0D0D0D]">
        <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-10 sm:py-24 lg:px-14">
          <ChapterHeading num="03" label="BEYOND" />
          <div className="flex flex-col gap-16 sm:gap-24">
            <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-start md:gap-8">
              {beyond[1] && <Plate plate={beyond[1]} onSelect={onSelect} aspect="aspect-[4/3]" className="md:col-span-7" />}
              {beyond[0] && <Plate plate={beyond[0]} onSelect={onSelect} aspect="aspect-[4/5]" className="md:col-span-5 md:mt-20" />}
            </div>
            {beyond[2] && (
              <div className="grid grid-cols-1 md:grid-cols-12">
                <Plate plate={beyond[2]} onSelect={onSelect} aspect="aspect-[16/10]" className="md:col-span-6 md:col-start-4" />
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
