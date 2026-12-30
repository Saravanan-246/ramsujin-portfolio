import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GALLERY_FILTERS, GALLERY_ITEMS } from "../../data/media";
import Lightbox from "./Lightbox";

const EASE = [0.22, 1, 0.36, 1];

export default function ShowcaseGrid({ onOverlayChange }) {
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState("ALL");
  const [activeId, setActiveId] = useState(null);
  const [failed, setFailed] = useState({});

  const visible = filter === "ALL" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === filter);
  const activeIdx = visible.findIndex((g) => g.id === activeId);
  const activeItem = activeIdx >= 0 ? visible[activeIdx] : null;

  useEffect(() => { onOverlayChange?.(Boolean(activeItem)); }, [activeItem, onOverlayChange]);

  const step = (dir) => {
    if (!visible.length || activeIdx < 0) return;
    setActiveId(visible[(activeIdx + dir + visible.length) % visible.length].id);
  };

  return (
    <section id="gallery" className="relative w-full bg-[#F7F5F2] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-6 border-b-2 border-[#D31027] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#D31027]">
              05 // ARCHIVE
            </p>
            <h2 className="mt-3 font-iron text-[clamp(2.8rem,6.5vw,5.5rem)] uppercase leading-[0.86] tracking-[-0.015em] text-[#111111]">
              VISUAL <span className="text-[#D31027]">STUDY.</span>
            </h2>
          </div>

          <div role="tablist" aria-label="Filter archive gallery" className="flex flex-wrap gap-2">
            {GALLERY_FILTERS.map((cat) => {
              const selected = filter === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setFilter(cat)}
                  className={`relative min-h-[44px] border-2 px-4 font-mono text-[11px] font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                    selected ? "border-[#D31027] text-white" : "border-[#D31027]/35 bg-white text-[#D31027] hover:border-[#D31027]"
                  }`}
                >
                  {selected && (
                    <motion.span layoutId="archive-filter-bar" className="absolute inset-0 bg-[#D31027]" transition={{ type: "spring", stiffness: 440, damping: 36 }} />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((item) => (
              <motion.button
                key={item.id}
                layout
                type="button"
                onClick={() => setActiveId(item.id)}
                initial={reduced ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="group relative aspect-[4/4.2] w-full overflow-hidden border-2 border-transparent bg-[#111111] text-left transition-colors hover:border-[#D31027] cursor-pointer"
              >
                {!failed[item.id] ? (
                  <img src={item.image} alt={item.title} loading="lazy" decoding="async" onError={() => setFailed((p) => ({ ...p, [item.id]: true }))} className="h-full w-full object-cover object-top grayscale contrast-[1.2] transition-transform duration-700 group-hover:scale-[1.04]" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#D31027] font-mono text-xs font-bold uppercase tracking-[0.2em] text-white">Plate {item.index}</div>
                )}
                <span className="absolute left-3 top-3 bg-white border border-[#D31027] px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#D31027]">
                  {item.index} // {item.category}
                </span>
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-[#D31027] px-4 py-3 text-white translate-y-full transition-transform duration-300 group-hover:translate-y-0">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]">{item.title}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <Lightbox item={activeItem} total={visible.length} onClose={() => setActiveId(null)} onPrev={() => step(-1)} onNext={() => step(1)} />
    </section>
  );
}
