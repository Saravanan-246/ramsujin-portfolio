import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MEDIA } from "../../data/media";

const EASE = [0.22, 1, 0.36, 1];

const BIO_CHAPTERS = [
  {
    index: "01",
    span: "2017 — 2021",
    title: "FOUNDATION",
    body: "Training began in Coimbatore, India with raw barbell fundamentals and steady competitive preparation — laying the physical foundation for a nine-year arc across bodybuilding and yoga.",
    image: MEDIA.npc2022,
    imgPos: "50% 35%",
  },
  {
    index: "02",
    span: "2022 — 2024",
    title: "CHAMPIONSHIP PEAK",
    body: "Opening on the national podium with 3rd Place at NPC National (2022), the 2024 season swept Mr. South India Open Classic Physique Winner, Mr. Tamil Nadu Champion of Champions, and WFF National Overall Champion.",
    image: MEDIA.wff2024,
    imgPos: "50% 20%",
  },
  {
    index: "03",
    span: "2025 — 2026",
    title: "BEYOND IRON",
    body: "In 2025, that same conditioning carried onto the yoga stage with Gold at the ISY Yoga Federation Cup and Gold at the World Yoga Championship — continuing dual-discipline mastery across Tamil Nadu and India.",
    image: MEDIA.worldYoga2025,
    imgPos: "50% 25%",
  },
];

export default function BioChapters() {
  const reduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [dir, setDir] = useState(1);
  const [failed, setFailed] = useState({});
  const chapterRefs = useRef([]);

  useEffect(() => {
    const nodes = chapterRefs.current.filter(Boolean);
    if (!nodes.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const idx = Number(entry.target.dataset.idx);
          if (Number.isNaN(idx)) return;
          setActiveIdx((prev) => {
            if (prev === idx) return prev;
            setDir(idx > prev ? 1 : -1);
            return idx;
          });
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.01 }
    );

    nodes.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const jumpTo = (idx) => {
    setDir(idx >= activeIdx ? 1 : -1);
    setActiveIdx(idx);
    chapterRefs.current[idx]?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "center",
    });
  };

  const active = BIO_CHAPTERS[activeIdx];

  return (
    <section aria-label="Biography chapters" className="w-full bg-white text-[#0D0D0D]">
      <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-10 sm:py-20 lg:grid lg:grid-cols-12 lg:items-start lg:gap-14 lg:px-14 lg:py-24">
        {/* Desktop Sticky Left Index & Shutter Portrait */}
        <div className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block">
          <div className="mb-5 flex items-baseline justify-between border-b border-[#0D0D0D]/15 pb-3">
            <div className="overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={active.index}
                  initial={reduced ? false : { y: dir > 0 ? "85%" : "-85%", opacity: 0.35 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={reduced ? { opacity: 0 } : { y: dir > 0 ? "-85%" : "85%", opacity: 0 }}
                  transition={{ duration: 0.34, ease: EASE }}
                  className="block font-iron text-6xl leading-none tabular-nums text-[#D31027]"
                >
                  {active.index}
                </motion.span>
              </AnimatePresence>
            </div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#0D0D0D]/60 tabular-nums">
              {active.span}
            </span>
          </div>

          <div className="relative aspect-[4/5] max-h-[460px] w-full overflow-hidden border border-[#0D0D0D]/12 bg-[#111115]">
            <AnimatePresence mode="sync" initial={false}>
              <motion.div
                key={active.index}
                initial={reduced ? false : { clipPath: "inset(0% 100% 0% 0%)" }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                exit={reduced ? { opacity: 0 } : { clipPath: "inset(0% 0% 0% 100%)" }}
                transition={{ duration: 0.42, ease: EASE }}
                className="absolute inset-0 will-change-[clip-path]"
              >
                {!failed[active.index] ? (
                  <img
                    src={active.image}
                    alt={`${active.title} — ${active.span}`}
                    decoding="async"
                    onError={() => setFailed((p) => ({ ...p, [active.index]: true }))}
                    style={{ objectPosition: active.imgPos }}
                    className="h-full w-full object-cover object-top grayscale contrast-[1.12]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#111115] font-iron text-6xl text-white">
                    {active.index}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2" role="tablist" aria-label="Jump to biography chapter">
            {BIO_CHAPTERS.map((ch, idx) => {
              const isCurrent = idx === activeIdx;
              return (
                <button
                  key={ch.index}
                  role="tab"
                  type="button"
                  aria-selected={isCurrent}
                  onClick={() => jumpTo(idx)}
                  className="group cursor-pointer py-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D31027]"
                >
                  <span
                    className={`block h-[3px] w-full transition-colors ${
                      isCurrent ? "bg-[#D31027]" : "bg-[#0D0D0D]/15 group-hover:bg-[#0D0D0D]/40"
                    }`}
                  />
                  <span
                    className={`mt-2 block font-mono text-[10px] font-bold uppercase tracking-[0.16em] ${
                      isCurrent ? "text-[#D31027]" : "text-[#0D0D0D]/55"
                    }`}
                  >
                    {ch.index} · {ch.span.slice(0, 4)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Chapters Column (Sequential on Mobile, Tracked on Desktop) */}
        <div className="flex flex-col divide-y divide-[#0D0D0D]/15 lg:col-span-7">
          {BIO_CHAPTERS.map((ch, idx) => {
            const isCurrent = idx === activeIdx;
            return (
              <article
                key={ch.index}
                data-idx={idx}
                ref={(el) => { chapterRefs.current[idx] = el; }}
                className="flex flex-col justify-center py-12 first:pt-2 last:pb-2 lg:min-h-[52svh] lg:py-20 lg:first:pt-4 lg:last:pb-8"
              >
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#D31027] tabular-nums">
                  {ch.index} · {ch.span}
                </p>

                <div className="relative mt-4 aspect-[4/3] w-full overflow-hidden border border-[#0D0D0D]/12 bg-[#111115] lg:hidden">
                  {!failed[`m-${ch.index}`] ? (
                    <img
                      src={ch.image}
                      alt={`${ch.title} — ${ch.span}`}
                      loading="lazy"
                      decoding="async"
                      onError={() => setFailed((p) => ({ ...p, [`m-${ch.index}`]: true }))}
                      style={{ objectPosition: ch.imgPos }}
                      className="h-full w-full object-cover object-top grayscale contrast-[1.12]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#111115] font-iron text-5xl text-white">
                      {ch.index}
                    </div>
                  )}
                </div>

                <h2 className="mt-4 font-iron text-[clamp(2.4rem,4.6vw,4.4rem)] uppercase leading-[0.9] text-[#0D0D0D]">
                  {ch.title}
                </h2>

                <motion.span
                  aria-hidden="true"
                  animate={{ scaleX: reduced || isCurrent ? 1 : 0.2 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="my-5 block h-[2px] w-full max-w-[140px] origin-left bg-[#D31027] will-change-transform"
                />

                <p className="max-w-[46ch] font-flow text-xl leading-[1.42] text-[#0D0D0D]/82 sm:text-2xl">
                  {ch.body}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
