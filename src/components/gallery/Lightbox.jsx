import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

export default function Lightbox({ item, total, onClose, onPrev, onNext }) {
  const reduced = useReducedMotion();
  const [failed, setFailed] = useState({});

  useEffect(() => {
    if (!item) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
      if (e.key === "ArrowLeft") onPrev?.();
      if (e.key === "ArrowRight") onNext?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {item && (
        <div role="dialog" aria-modal="true" aria-label={item.title} className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-8">
          <motion.button type="button" aria-label="Close lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }} onClick={onClose} className="fixed inset-0 bg-[#111111]/85 backdrop-blur-sm cursor-pointer" />

          <motion.div
            key={item.id}
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="relative z-10 grid w-full max-w-4xl grid-cols-1 overflow-hidden border-2 border-[#D31027] bg-white md:grid-cols-[minmax(0,1.25fr)_310px]"
          >
            <div className="relative aspect-[4/4.2] md:aspect-[4/4.6] w-full bg-[#111111] overflow-hidden">
              {!failed[item.id] ? (
                <img src={item.image} alt={item.title} loading="lazy" decoding="async" onError={() => setFailed((p) => ({ ...p, [item.id]: true }))} className="h-full w-full object-cover object-top grayscale contrast-[1.2]" />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#D31027] text-white font-mono text-xs font-bold uppercase tracking-[0.2em]">Swap image in media.js</div>
              )}
              <span className="absolute left-3 top-3 bg-[#D31027] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white">{item.category}</span>
            </div>

            <div className="flex flex-col justify-between bg-[#D31027] p-6 text-white">
              <div>
                <div className="flex items-center justify-between border-b border-white/25 pb-4">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white">PLATE {item.index} / 0{total}</span>
                  <button type="button" onClick={onClose} aria-label="Close" className="inline-flex h-10 w-10 items-center justify-center border-2 border-white text-white hover:bg-white hover:text-[#D31027] transition-colors cursor-pointer"><X className="h-4 w-4" /></button>
                </div>
                <h3 className="mt-5 font-iron text-3xl uppercase leading-[0.94] text-white">{item.title}</h3>
                <p className="mt-3 font-flow italic text-xl leading-snug text-white/95">{item.caption}</p>
                <dl className="mt-6 space-y-3 border-t border-white/25 pt-4 font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
                  <div className="flex justify-between"><dt className="text-white/75">LOCATION</dt><dd>{item.location}</dd></div>
                  <div className="flex justify-between"><dt className="text-white/75">YEAR</dt><dd>{item.year}</dd></div>
                </dl>
              </div>
              <div className="mt-8 flex items-center gap-2 border-t border-white/25 pt-4">
                <button type="button" onClick={onPrev} aria-label="Previous photo" className="inline-flex h-11 flex-1 items-center justify-center border-2 border-white text-white hover:bg-white hover:text-[#D31027] transition-colors cursor-pointer"><ArrowLeft className="h-4 w-4" /></button>
                <button type="button" onClick={onNext} aria-label="Next photo" className="inline-flex h-11 flex-1 items-center justify-center border-2 border-white text-white hover:bg-white hover:text-[#D31027] transition-colors cursor-pointer"><ArrowRight className="h-4 w-4" /></button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
