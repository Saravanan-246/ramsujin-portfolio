import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion } from "framer-motion";
import { HONOR_FILTERS } from "../../data/honors";
import HonorsCursorPlate from "./HonorsCursorPlate";

const EASE = [0.22, 1, 0.36, 1];

const SHORT_RESULT = {
  "Overall Champion": "OVERALL",
  "Gold Medalist": "GOLD",
  "Champion of Champions": "CHAMPION",
  "Open Classic Physique Winner": "1ST · CLASSIC",
  "3rd Place": "3RD",
};

export default function HonorsLedger({ honors }) {
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState("ALL");
  const [expandedId, setExpandedId] = useState(null);
  const [hoveredHonor, setHoveredHonor] = useState(null);
  const [plateVisible, setPlateVisible] = useState(false);
  const [failed, setFailed] = useState({});

  const pointerX = useMotionValue(-400);
  const pointerY = useMotionValue(-400);

  const filtered = useMemo(
    () => (filter === "ALL" ? honors : honors.filter((h) => h.category === filter)),
    [honors, filter]
  );

  useEffect(() => {
    const hidePlate = () => setPlateVisible(false);
    window.addEventListener("scroll", hidePlate, { passive: true });
    window.addEventListener("blur", hidePlate);
    return () => {
      window.removeEventListener("scroll", hidePlate);
      window.removeEventListener("blur", hidePlate);
    };
  }, []);

  const handlePointerMove = (e) => {
    pointerX.set(e.clientX);
    pointerY.set(e.clientY);
  };

  const toggleRow = (id) => {
    setExpandedId((prev) => {
      const next = prev === id ? null : id;
      if (next === id) setPlateVisible(false);
      return next;
    });
  };

  return (
    <section
      aria-label="Complete honors record"
      className="w-full bg-white px-5 py-16 sm:px-10 sm:py-24 lg:px-14"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-col justify-between gap-5 border-b border-[#0D0D0D]/15 pb-5 sm:flex-row sm:items-end">
          <h2 className="font-iron text-[clamp(2.4rem,4.8vw,4.2rem)] uppercase leading-[0.88] text-[#0D0D0D]">
            COMPLETE RECORD
          </h2>
          <div role="tablist" aria-label="Filter honors" className="flex flex-wrap gap-x-5 gap-y-2">
            {HONOR_FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(cat);
                    setExpandedId(null);
                    setPlateVisible(false);
                  }}
                  className={`relative cursor-pointer pb-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] transition-colors ${
                    active ? "text-[#0D0D0D]" : "text-[#0D0D0D]/55 hover:text-[#0D0D0D]"
                  }`}
                >
                  {cat}
                  {active && (
                    <motion.span
                      layoutId="honors-filter-line"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#D31027]"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div
          onMouseMove={handlePointerMove}
          onMouseLeave={() => setPlateVisible(false)}
          className="border-t-0"
        >
          {filtered.map((honor) => {
            const isOpen = expandedId === honor.id;
            const shortLabel = SHORT_RESULT[honor.result] || honor.result;
            return (
              <div key={honor.id} className="border-b border-[#0D0D0D]/15">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`drawer-${honor.id}`}
                  onClick={() => toggleRow(honor.id)}
                  onMouseEnter={(e) => {
                    pointerX.set(e.clientX);
                    pointerY.set(e.clientY);
                    setHoveredHonor(honor);
                    setPlateVisible(!isOpen);
                  }}
                  onFocus={() => setPlateVisible(false)}
                  className="group relative min-h-[68px] w-full cursor-pointer overflow-hidden px-2 py-5 text-left sm:px-3 md:py-6 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D31027]"
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 origin-bottom bg-[#0D0D0D] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? "scale-y-100" : "scale-y-0 group-hover:scale-y-100 group-focus-visible:scale-y-100"
                    }`}
                  />

                  <div className="relative z-10 grid grid-cols-1 gap-2 md:grid-cols-[44px_88px_minmax(0,1fr)_140px_168px] md:items-baseline md:gap-5">
                    <div className="flex items-baseline justify-between md:contents">
                      <div className="flex items-baseline gap-3 md:contents">
                        <span className={`font-mono text-xs tabular-nums transition-colors ${isOpen ? "text-white/70" : "text-[#0D0D0D]/55 group-hover:text-white/70 group-focus-visible:text-white/70"}`}>
                          {honor.code}
                        </span>
                        <span className={`font-iron text-2xl leading-none tabular-nums transition-colors sm:text-3xl ${isOpen ? "text-white" : "text-[#0D0D0D] group-hover:text-white group-focus-visible:text-white"}`}>
                          {honor.year}
                        </span>
                      </div>
                      <span className={`inline-flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] transition-colors md:hidden ${isOpen ? "text-[#FF3B4E]" : "text-[#D31027] group-hover:text-[#FF3B4E]"}`}>
                        <span>{shortLabel}</span>
                        <span aria-hidden="true" className={`text-base leading-none ${isOpen ? "text-white" : "text-[#0D0D0D] group-hover:text-white"}`}>
                          {isOpen ? "−" : "+"}
                        </span>
                      </span>
                    </div>

                    <span className={`font-iron text-2xl uppercase leading-none transition-colors sm:text-3xl lg:text-4xl ${isOpen ? "text-white" : "text-[#0D0D0D] group-hover:text-white group-focus-visible:text-white"}`}>
                      {honor.title}
                    </span>

                    <span className={`font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${isOpen ? "text-white/75" : "text-[#0D0D0D]/60 group-hover:text-white/75 group-focus-visible:text-white/75"}`}>
                      {honor.category}
                    </span>

                    <span className="hidden items-center justify-end gap-4 font-mono text-[11px] font-bold uppercase tracking-[0.16em] md:flex">
                      <span className={`transition-colors ${isOpen ? "text-[#FF3B4E]" : "text-[#D31027] group-hover:text-[#FF3B4E] group-focus-visible:text-[#FF3B4E]"}`}>
                        {shortLabel}
                      </span>
                      <span aria-hidden="true" className={`w-4 text-right text-lg leading-none transition-colors ${isOpen ? "text-white" : "text-[#0D0D0D] group-hover:text-white group-focus-visible:text-white"}`}>
                        {isOpen ? "−" : "+"}
                      </span>
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`drawer-${honor.id}`}
                      initial={reduced ? false : { clipPath: "inset(0% 0% 100% 0%)", opacity: 0.4 }}
                      animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
                      exit={reduced ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)", opacity: 0 }}
                      transition={{ duration: 0.34, ease: EASE }}
                      className="overflow-hidden bg-[#F6F4F0] will-change-[clip-path,opacity]"
                    >
                      <div className="grid grid-cols-1 gap-6 px-3 py-6 sm:px-6 md:grid-cols-[minmax(0,300px)_minmax(0,1fr)] md:items-center md:gap-10">
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141418]">
                          {!failed[honor.id] ? (
                            <img
                              src={honor.image}
                              alt={`${honor.title} — ${honor.result}`}
                              loading="lazy"
                              decoding="async"
                              onError={() => setFailed((p) => ({ ...p, [honor.id]: true }))}
                              style={{ objectPosition: honor.imgPos || "50% 20%" }}
                              className="h-full w-full object-cover object-top grayscale contrast-[1.12]"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center font-iron text-4xl text-white">
                              {honor.year}
                            </div>
                          )}
                        </div>

                        <div className="flex flex-col gap-4">
                          <div className="grid grid-cols-2 gap-4 border-b border-[#0D0D0D]/15 pb-4 sm:grid-cols-4">
                            <div>
                              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#0D0D0D]/55">FEDERATION</span>
                              <span className="mt-1 block font-mono text-xs font-bold text-[#0D0D0D]">{honor.federation}</span>
                            </div>
                            <div>
                              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#0D0D0D]/55">LOCATION</span>
                              <span className="mt-1 block font-mono text-xs font-bold text-[#0D0D0D]">{honor.location}</span>
                            </div>
                            <div>
                              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#0D0D0D]/55">YEAR</span>
                              <span className="mt-1 block font-mono text-xs font-bold tabular-nums text-[#0D0D0D]">{honor.year}</span>
                            </div>
                            <div>
                              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#0D0D0D]/55">RESULT</span>
                              <span className="mt-1 block font-mono text-xs font-bold text-[#D31027]">{honor.result}</span>
                            </div>
                          </div>
                          <p className="max-w-[54ch] font-flow text-xl leading-[1.35] text-[#0D0D0D]/85">
                            {honor.note}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      <HonorsCursorPlate
        honor={hoveredHonor}
        pointerX={pointerX}
        pointerY={pointerY}
        visible={plateVisible}
      />
    </section>
  );
}
