import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const SETTLE_EASE = [0.16, 1, 0.3, 1];

export default function ProofLedger({ entries, totalCount, theme = "light" }) {
  const reduced = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileOpenId, setMobileOpenId] = useState(entries[0]?.id ?? null);
  const [failedMap, setFailedMap] = useState({});

  const isDark = theme === "dark";
  const accent = isDark ? "text-[#FF3B4E]" : "text-[#D31027]";
  const muted = isDark ? "text-white/60" : "text-[#0D0D0D]/60";
  const borderTone = isDark ? "border-white/15" : "border-[#0D0D0D]/15";
  const divideTone = isDark ? "divide-white/15" : "divide-[#0D0D0D]/15";
  const activeEntry = entries[activeIndex] ?? entries[0];

  if (!activeEntry) return null;

  return (
    <section
      aria-label="Full proof roster ledger"
      className={`w-full overflow-x-clip border-t py-14 sm:py-18 lg:py-22 ${
        isDark ? "border-white/12 bg-[#08080A] text-white" : "border-[#0D0D0D]/12 bg-white text-[#0D0D0D]"
      }`}
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-10 lg:px-14">
        {/* Header Row */}
        <div className={`flex items-end justify-between gap-4 border-b pb-4 ${borderTone}`}>
          <div>
            <p className={`font-mono text-[10px] font-bold uppercase tracking-[0.22em] sm:text-[11px] ${accent}`}>
              ARCHIVE INDEX
            </p>
            <h2 className="mt-1 font-iron text-[clamp(2.2rem,4.6vw,4.2rem)] uppercase leading-[0.88] tracking-[-0.02em]">
              FULL ROSTER
            </h2>
          </div>
          <span className={`font-mono text-[10px] uppercase tabular-nums tracking-[0.2em] sm:text-[11px] ${muted}`}>
            {String(entries.length).padStart(2, "0")} ENTRIES
          </span>
        </div>

        {/* 12-Col Split: Ledger Rows (7) + Sticky Preview (5) */}
        <div className="mt-2 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className={`divide-y border-b lg:col-span-7 ${divideTone} ${borderTone}`}>
            {entries.map((entry, idx) => {
              const isActive = idx === activeIndex;
              const isMobileOpen = mobileOpenId === entry.id;
              const outcome = [entry.category, entry.delta].filter(Boolean).join(" · ") || "VERIFIED";

              return (
                <div key={entry.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => {
                      setActiveIndex(idx);
                      setMobileOpenId((prev) => (prev === entry.id ? null : entry.id));
                    }}
                    className={`relative flex w-full cursor-pointer items-baseline justify-between gap-4 py-4 text-left transition-colors duration-200 sm:py-5 ${
                      isActive ? "pl-4" : "pl-0 lg:pl-4"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 w-[3px] bg-[#D31027] transition-opacity duration-200 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    <span
                      className={`shrink-0 font-mono text-[10px] font-bold uppercase tabular-nums tracking-[0.18em] sm:text-[11px] ${
                        isActive ? accent : muted
                      }`}
                    >
                      CASE {entry.code}
                    </span>
                    <span className="min-w-0 flex-1 truncate font-iron text-xl uppercase leading-none tracking-[-0.01em] sm:text-2xl lg:text-[26px]">
                      {entry.name}
                    </span>
                    <span className={`shrink-0 text-right font-mono text-[10px] uppercase tabular-nums tracking-[0.16em] sm:text-[11px] ${isActive ? accent : muted}`}>
                      {outcome}
                    </span>
                  </button>

                  {/* Mobile / Tablet Inline Tap-to-Expand Plate */}
                  <AnimatePresence initial={false}>
                    {isMobileOpen && (
                      <motion.div
                        initial={reduced ? false : { opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.26, ease: SETTLE_EASE }}
                        className="pb-5 lg:hidden"
                      >
                        <div className="relative aspect-[4/5] max-h-[440px] w-full overflow-hidden border-t-[3px] border-[#D31027] bg-[#0D0D0D]">
                          {entry.afterImage && !failedMap[entry.id] ? (
                            <img
                              src={entry.afterImage}
                              alt={`${entry.name} documented result`}
                              loading="lazy"
                              decoding="async"
                              onError={() => setFailedMap((m) => ({ ...m, [entry.id]: true }))}
                              style={{ objectPosition: entry.imgPos || "50% 10%" }}
                              className="h-full w-full object-cover grayscale contrast-[1.12]"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center font-iron text-6xl text-white">
                              {entry.code}
                            </div>
                          )}
                        </div>
                        <div className={`mt-2.5 flex items-baseline justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.18em] ${muted}`}>
                          <span>{entry.duration}</span>
                          <span className={`font-bold tabular-nums ${accent}`}>
                            {[entry.startWeight, entry.endWeight].filter(Boolean).join(" / ")}
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Desktop Sticky Darkroom Preview */}
          <div className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block">
            <div className="relative aspect-[4/5] max-h-[540px] w-full overflow-hidden border-t-[3px] border-[#D31027] bg-[#0D0D0D]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeEntry.id}
                  initial={reduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="h-full w-full will-change-opacity"
                >
                  {activeEntry.afterImage && !failedMap[activeEntry.id] ? (
                    <motion.img
                      src={activeEntry.afterImage}
                      alt={`${activeEntry.name} documented result`}
                      onError={() => setFailedMap((m) => ({ ...m, [activeEntry.id]: true }))}
                      initial={reduced ? false : { scale: 1.03 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.42, ease: SETTLE_EASE }}
                      style={{ objectPosition: activeEntry.imgPos || "50% 10%" }}
                      className="h-full w-full object-cover grayscale contrast-[1.12] will-change-transform"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-iron text-7xl text-white">
                      {activeEntry.code}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className={`mt-3 flex items-baseline justify-between gap-4 border-t pt-2.5 font-mono text-[11px] uppercase tracking-[0.18em] ${borderTone}`}>
              <span className={`font-bold tabular-nums ${accent}`}>
                CASE {activeEntry.code} · {activeEntry.name}
              </span>
              <span className={`tabular-nums ${muted}`}>{activeEntry.delta || activeEntry.duration}</span>
            </div>
          </div>
        </div>

        {/* Static Closing Sign-Off Rule */}
        <div className={`mt-14 flex flex-col justify-between gap-2 border-t pt-5 font-mono text-[10px] uppercase tracking-[0.2em] sm:flex-row sm:items-center sm:text-[11px] ${borderTone}`}>
          <span className={muted}>COIMBATORE · INDIA · PROOF ARCHIVE</span>
          <span className={`font-bold tabular-nums ${accent}`}>
            {String(totalCount).padStart(2, "0")} VERIFIED RECORDS
          </span>
        </div>
      </div>
    </section>
  );
}
