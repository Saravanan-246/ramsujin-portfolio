import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ATHLETE } from "../../data/athlete";
import { HONORS } from "../../data/honors";
import { MEDIA } from "../../data/media";

const PEEL_EASE = [0.76, 0, 0.24, 1];
const SETTLE_EASE = [0.16, 1, 0.3, 1];

const RECORD_COUNT = String(HONORS.length).padStart(2, "0");

const CREDITS = [
  { label: "BASE", value: "COIMBATORE, INDIA" },
  { label: "PRIMARY", value: "BODYBUILDING & FITNESS MODELING" },
  { label: "OVERALL PEAK", value: "WFF NATIONAL OVERALL · 2024", accent: true },
  { label: "REGIONAL SWEEP", value: "MR. SOUTH INDIA · MR. TAMIL NADU · 2024" },
  { label: "FEDERATIONS", value: "WFF · NPC · ISY" },
  { label: "ADDITIONAL", value: "WORLD YOGA GOLD · ISY CUP GOLD · 2025" },
];

export default function AboutColophon() {
  const reduced = Boolean(useReducedMotion());
  const sectionRef = useRef(null);
  const [revealed, setRevealed] = useState(reduced);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (reduced || revealed) return;
    const el = sectionRef.current;
    if (!el) return;

    const rafId = window.requestAnimationFrame(() => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.96) {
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
      { threshold: 0.12 }
    );
    obs.observe(el);

    return () => {
      window.cancelAnimationFrame(rafId);
      obs.disconnect();
    };
  }, [reduced, revealed]);

  const show = reduced || revealed;

  return (
    <section
      ref={sectionRef}
      aria-label="Athlete file and verified credits"
      className="w-full overflow-x-clip bg-white py-14 text-[#0D0D0D] sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-10 lg:px-14">
        {/* Top Hairline Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#0D0D0D]/15 pb-3 font-mono text-[10px] uppercase tracking-[0.22em] sm:text-[11px]">
          <span className="font-bold text-[#D31027]">ATHLETE FILE</span>
          <span className="tabular-nums text-[#0D0D0D]/55">{RECORD_COUNT} VERIFIED RECORDS</span>
        </div>

        {/* 12-Col Asymmetric Back-Cover Grid */}
        <div className="mt-8 grid grid-cols-1 items-center gap-8 sm:mt-10 lg:grid-cols-12 lg:gap-14">
          {/* Left — Fresh Darkroom Portrait Aperture Plate (MEDIA.southIndia2024) */}
          <div className="group lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B0B0F] sm:aspect-[16/11] lg:aspect-[4/3]">
              <motion.span
                aria-hidden="true"
                initial={reduced ? false : { scaleY: 0 }}
                animate={{ scaleY: show ? 1 : 0 }}
                transition={{ duration: 0.72, ease: SETTLE_EASE }}
                className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[2px] origin-top bg-[#D31027] will-change-transform"
              />

              <motion.div
                initial={reduced ? false : { scale: 1.06 }}
                animate={{ scale: show ? 1 : 1.06 }}
                transition={{ duration: 1.1, ease: SETTLE_EASE }}
                className="h-full w-full will-change-transform"
              >
                {!failed ? (
                  <img
                    src={MEDIA.southIndia2024}
                    alt={`${ATHLETE.brand} bodybuilding archive frame`}
                    loading="lazy"
                    decoding="async"
                    onError={() => setFailed(true)}
                    className="h-full w-full object-cover object-top grayscale contrast-[1.12] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#0B0B0F] font-iron text-6xl text-white">
                    RS
                  </div>
                )}
              </motion.div>

              {/* Top-down darkroom matte veil peel (reveals head & shoulders first) */}
              {!reduced && (
                <motion.div
                  aria-hidden="true"
                  initial={{ scaleY: 1 }}
                  animate={{ scaleY: show ? 0 : 1 }}
                  transition={{ duration: 0.82, ease: PEEL_EASE }}
                  className="pointer-events-none absolute inset-0 z-10 origin-bottom bg-white will-change-transform"
                />
              )}
            </div>
          </div>

          {/* Right — Ruled Verified Credits Ledger */}
          <div className="lg:col-span-7">
            <dl className="divide-y divide-[#0D0D0D]/15 border-t border-[#0D0D0D]/15">
              {CREDITS.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={reduced ? false : { opacity: 0.35, y: 8 }}
                  animate={{ opacity: show ? 1 : 0.35, y: show ? 0 : 8 }}
                  transition={{ duration: 0.5, delay: idx * 0.05, ease: SETTLE_EASE }}
                  className="grid grid-cols-12 items-baseline gap-3 py-3.5 will-change-transform sm:py-4"
                >
                  <dt className="col-span-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#0D0D0D]/55 sm:col-span-3 sm:text-[11px]">
                    {item.label}
                  </dt>
                  <dd
                    className={`col-span-8 text-right font-mono text-[11px] font-bold uppercase tracking-[0.12em] sm:col-span-9 sm:text-[12px] ${
                      item.accent ? "text-[#D31027]" : "text-[#0D0D0D]"
                    }`}
                  >
                    {item.value}
                  </dd>
                </motion.div>
              ))}
            </dl>

            {/* Quiet Print Sign-Off Bar */}
            <motion.div
              initial={reduced ? false : { opacity: 0.35, y: 8 }}
              animate={{ opacity: show ? 1 : 0.35, y: show ? 0 : 8 }}
              transition={{ duration: 0.5, delay: 0.3, ease: SETTLE_EASE }}
              className="flex items-end justify-between gap-4 border-t border-[#0D0D0D]/15 pt-6 will-change-transform"
            >
              <span className="font-iron text-4xl leading-none tracking-[-0.02em] text-[#0D0D0D] select-none sm:text-5xl">
                RS
              </span>
              <span className="text-right font-mono text-[10px] uppercase tracking-[0.22em] text-[#0D0D0D]/55">
                OFFICIAL ARCHIVE · COIMBATORE
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
