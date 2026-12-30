import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const FOCUS_EASE = [0.22, 1, 0.36, 1];
const SETTLE_EASE = [0.16, 1, 0.3, 1];

export default function PlateViewer({ plates, activeIndex, onClose, onNavigate }) {
  const reduced = Boolean(useReducedMotion());
  const [failedId, setFailedId] = useState(null);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < plates.length;
  const plate = isOpen ? plates[activeIndex] : null;
  const failed = plate ? failedId === plate.id : false;
  const progress = isOpen ? (activeIndex + 1) / plates.length : 0;

  const goPrev = useCallback(() => {
    onNavigate((activeIndex - 1 + plates.length) % plates.length);
  }, [activeIndex, plates.length, onNavigate]);

  const goNext = useCallback(() => {
    onNavigate((activeIndex + 1) % plates.length);
  }, [activeIndex, plates.length, onNavigate]);

  useEffect(() => {
    if (!isOpen) return;
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
    };
  }, [isOpen, onClose, goPrev, goNext]);

  return (
    <AnimatePresence>
      {isOpen && plate && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${plate.shortTitle} ${plate.year}`}
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#08080A]/96 px-5 py-4 text-white sm:px-10 sm:py-6"
        >
          {/* Top Hairline Bar + Film-Advance Progress Rail */}
          <div onClick={(e) => e.stopPropagation()} className="relative pb-3">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em]">
              <div className="flex h-4 items-center gap-1 overflow-hidden tabular-nums text-white/75">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={activeIndex}
                    initial={reduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: SETTLE_EASE }}
                    className="inline-block"
                  >
                    {String(activeIndex + 1).padStart(2, "0")}
                  </motion.span>
                </AnimatePresence>
                <span>/ {String(plates.length).padStart(2, "0")}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer font-bold text-white transition-colors hover:text-[#FF3B4E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D31027]"
              >
                CLOSE
              </button>
            </div>

            <div className="relative mt-3 h-px w-full bg-white/15">
              <motion.span
                aria-hidden="true"
                initial={false}
                animate={{ scaleX: progress }}
                transition={{ duration: reduced ? 0 : 0.35, ease: FOCUS_EASE }}
                className="absolute inset-x-0 -top-px h-[2px] origin-left bg-[#D31027] will-change-transform"
              />
            </div>
          </div>

          {/* Centered Plate — Calm Cross-Dissolve + Optical Focus Settle */}
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={reduced ? false : { scale: 0.97, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={reduced ? undefined : { scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.3, ease: FOCUS_EASE }}
            className="relative flex min-h-0 flex-1 items-center justify-center py-4"
          >
            <button
              type="button"
              onClick={goPrev}
              className="hidden cursor-pointer px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-white/70 transition-colors hover:text-[#FF3B4E] md:block"
            >
              PREV
            </button>

            <div className="flex max-h-[82svh] max-w-[92vw] flex-1 items-center justify-center overflow-hidden md:max-w-[76vw]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={plate.id}
                  initial={reduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reduced ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="flex max-h-[80svh] w-full items-center justify-center will-change-opacity"
                >
                  {!failed ? (
                    <motion.img
                      src={plate.image}
                      alt={`${plate.shortTitle} ${plate.year}`}
                      onError={() => setFailedId(plate.id)}
                      initial={reduced ? false : { scale: 1.03 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.42, ease: SETTLE_EASE }}
                      className="max-h-[78svh] max-w-full object-contain will-change-transform"
                    />
                  ) : (
                    <div className="flex h-[48svh] w-[64vw] max-w-[520px] items-center justify-center bg-[#111114] font-iron text-7xl text-white">
                      {String(activeIndex + 1).padStart(2, "0")}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={goNext}
              className="hidden cursor-pointer px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-white/70 transition-colors hover:text-[#FF3B4E] md:block"
            >
              NEXT
            </button>
          </motion.div>

          {/* Mobile Prev/Next + Bottom Vertical Fade-Swap Caption */}
          <div onClick={(e) => e.stopPropagation()} className="flex flex-col gap-3">
            <div className="flex items-center justify-between md:hidden">
              <button
                type="button"
                onClick={goPrev}
                className="cursor-pointer py-1 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-white/75"
              >
                PREV
              </button>
              <button
                type="button"
                onClick={goNext}
                className="cursor-pointer py-1 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-white/75"
              >
                NEXT
              </button>
            </div>

            <div className="flex items-baseline justify-between gap-4 border-t border-white/15 pt-3">
              <div className="h-8 min-w-0 flex-1 overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={plate.id}
                    initial={reduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: SETTLE_EASE }}
                    className="flex min-w-0 items-baseline gap-3"
                  >
                    <span className="shrink-0 font-mono text-[11px] font-bold tabular-nums tracking-[0.16em] text-[#FF3B4E]">
                      {plate.year}
                    </span>
                    <span className="truncate font-iron text-2xl uppercase leading-none text-white sm:text-3xl">
                      {plate.shortTitle}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>
              <span className="shrink-0 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF3B4E]">
                {plate.stamp}
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
