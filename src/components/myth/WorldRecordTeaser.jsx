import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const PEEL_EASE = [0.76, 0, 0.24, 1];
const SETTLE_EASE = [0.16, 1, 0.3, 1];
const DRAW_EASE = [0.22, 1, 0.36, 1];

export default function WorldRecordTeaser() {
  const reduced = Boolean(useReducedMotion());
  const bandRef = useRef(null);
  const [revealed, setRevealed] = useState(reduced);
  const [peeked, setPeeked] = useState(false);

  useEffect(() => {
    if (reduced || revealed) return;
    const el = bandRef.current;
    if (!el) return;

    const rafId = window.requestAnimationFrame(() => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.94) setRevealed(true);
    });
    if (typeof IntersectionObserver === "undefined") return () => window.cancelAnimationFrame(rafId);

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setRevealed(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => {
      window.cancelAnimationFrame(rafId);
      obs.disconnect();
    };
  }, [reduced, revealed]);

  const show = reduced || revealed;
  const statusLabel = peeked ? "DETAILS LOCKED" : "STATUS · UNANNOUNCED";

  return (
    <section
      ref={bandRef}
      aria-label="Special chapter — World Record teaser"
      className="w-full overflow-x-clip bg-[#08080A] py-14 text-white sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-10 lg:px-14">
        {/* Top Single Hairline Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-3 font-mono text-[10px] uppercase tracking-[0.22em] sm:text-[11px]">
          <span className="font-bold text-[#FF3B4E]">SPECIAL CHAPTER</span>
          <span className="text-white/60">COMING SOON</span>
        </div>

        {/* Split Row */}
        <div className="mt-8 grid grid-cols-1 items-center gap-8 sm:mt-10 md:grid-cols-12 md:gap-12">
          {/* Left / Center — Interactive Vault Aperture Seal */}
          <div className="md:col-span-4">
            <button
              type="button"
              onClick={() => setPeeked((p) => !p)}
              onMouseEnter={(e) => { if (e.nativeEvent?.pointerType !== "touch") setPeeked(true); }}
              onMouseLeave={() => setPeeked(false)}
              aria-pressed={peeked}
              aria-label="World Record status seal"
              className="relative mx-auto flex h-[200px] w-[200px] cursor-pointer items-center justify-center overflow-hidden bg-[#0D0D0D] select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D31027] sm:h-[220px] sm:w-[220px] md:mx-0"
            >
              {/* A. Sequential Square Seal Perimeter Trace */}
              <motion.span aria-hidden="true" initial={reduced ? false : { scaleX: 0 }} animate={{ scaleX: show ? 1 : 0 }} transition={{ duration: 0.24, delay: 0, ease: DRAW_EASE }} className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left bg-[#D31027] will-change-transform" />
              <motion.span aria-hidden="true" initial={reduced ? false : { scaleY: 0 }} animate={{ scaleY: show ? 1 : 0 }} transition={{ duration: 0.24, delay: 0.16, ease: DRAW_EASE }} className="pointer-events-none absolute inset-y-0 right-0 w-px origin-top bg-white/25 will-change-transform" />
              <motion.span aria-hidden="true" initial={reduced ? false : { scaleX: 0 }} animate={{ scaleX: show ? 1 : 0 }} transition={{ duration: 0.24, delay: 0.32, ease: DRAW_EASE }} className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-right bg-[#D31027] will-change-transform" />
              <motion.span aria-hidden="true" initial={reduced ? false : { scaleY: 0 }} animate={{ scaleY: show ? 1 : 0 }} transition={{ duration: 0.24, delay: 0.48, ease: DRAW_EASE }} className="pointer-events-none absolute inset-y-0 left-0 w-px origin-bottom bg-white/25 will-change-transform" />

              {/* D. Internal Side Micro-Ticks Parting on Peek */}
              <motion.span aria-hidden="true" animate={{ x: peeked ? -6 : 0 }} transition={{ duration: 0.38, ease: DRAW_EASE }} className="pointer-events-none absolute left-3 h-5 w-[2px] bg-white will-change-transform" />
              <motion.span aria-hidden="true" animate={{ x: peeked ? 6 : 0 }} transition={{ duration: 0.38, ease: DRAW_EASE }} className="pointer-events-none absolute right-3 h-5 w-[2px] bg-white will-change-transform" />

              {/* C. Classified Idle Scanline Pulse */}
              {!reduced && show && (
                <motion.span
                  aria-hidden="true"
                  initial={{ y: -110, opacity: 0 }}
                  animate={{ y: [-110, 110], opacity: [0, 0.55, 0] }}
                  transition={{ duration: 4.4, ease: "easeInOut", repeat: Infinity }}
                  className="pointer-events-none absolute inset-x-0 h-px bg-[#D31027] will-change-transform"
                />
              )}

              {/* B. Aperture Slit Reveal on ? */}
              <motion.div
                initial={reduced ? false : { clipPath: "inset(50% 0% 50% 0%)" }}
                animate={{ clipPath: show ? "inset(0% 0% 0% 0%)" : "inset(50% 0% 50% 0%)" }}
                transition={{ duration: 0.72, delay: 0.22, ease: PEEL_EASE }}
                className="relative flex items-center justify-center will-change-[clip-path]"
              >
                <span aria-hidden="true" className="pointer-events-none absolute translate-x-[3px] translate-y-[3px] font-iron text-[7.5rem] leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.22)] sm:text-[8.8rem]">
                  ?
                </span>
                <motion.span
                  animate={reduced ? undefined : { opacity: [0.9, 1, 0.9] }}
                  transition={{ duration: 4.4, ease: "easeInOut", repeat: Infinity }}
                  className={`relative font-iron text-[7.5rem] leading-none transition-colors duration-300 sm:text-[8.8rem] ${
                    peeked ? "text-transparent [-webkit-text-stroke:2px_#FFFFFF]" : "text-[#D31027]"
                  }`}
                >
                  ?
                </motion.span>
              </motion.div>
            </button>
          </div>

          {/* Right Lockup */}
          <div className="md:col-span-8">
            <h2 className="overflow-hidden pt-1 pb-1 font-iron text-[clamp(2.8rem,7vw,6.2rem)] uppercase leading-[0.88] tracking-[-0.025em] text-white">
              <motion.span initial={reduced ? false : { y: "105%" }} animate={{ y: show ? "0%" : "105%" }} transition={{ duration: 0.7, ease: SETTLE_EASE }} className="block will-change-transform">
                WORLD RECORD
              </motion.span>
            </h2>

            <motion.span aria-hidden="true" initial={reduced ? false : { scaleX: 0 }} animate={{ scaleX: show ? 1 : 0 }} transition={{ duration: 0.65, delay: 0.16, ease: DRAW_EASE }} className="my-5 block h-[3px] w-20 origin-left bg-[#D31027] will-change-transform" />

            <motion.p initial={reduced ? false : { opacity: 0.35, y: 8 }} animate={{ opacity: show ? 1 : 0.35, y: show ? 0 : 8 }} transition={{ duration: 0.55, delay: 0.12, ease: SETTLE_EASE }} className="max-w-[44ch] font-flow text-xl leading-[1.35] text-white/80 sm:text-2xl">
              Something special is in the works. Details remain locked.
            </motion.p>

            <div className="mt-6 h-5 overflow-hidden border-t border-white/15 pt-3 box-content">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={statusLabel}
                  initial={reduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: SETTLE_EASE }}
                  className={`block font-mono text-[10px] font-bold uppercase leading-5 tracking-[0.22em] sm:text-[11px] ${
                    peeked ? "text-[#FF3B4E]" : "text-white/65"
                  }`}
                >
                  {statusLabel}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
