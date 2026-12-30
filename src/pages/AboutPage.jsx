import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ATHLETE } from "../data/athlete";
import { MEDIA } from "../data/media";
import ScrollManifesto from "../components/about/ScrollManifesto";
import BioChapters from "../components/about/BioChapters";
import DualIdentityBand from "../components/about/DualIdentityBand";
import AboutColophon from "../components/about/AboutColophon";

const EASE = [0.16, 1, 0.3, 1];

const SPEC_ROWS = [
  { label: "BASE", value: "Coimbatore, India" },
  { label: "ACTIVE", value: ATHLETE.arc },
  { label: "DISCIPLINES", value: "Bodybuilding · Wellness · Yoga" },
  { label: "PEAK HONORS", value: "WFF Overall · World Yoga Gold" },
];

export default function AboutPage() {
  const reduced = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const [finePointer, setFinePointer] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const panX = useSpring(rawX, { stiffness: 150, damping: 24, mass: 0.5 });
  const panY = useSpring(rawY, { stiffness: 150, damping: 24, mass: 0.5 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const handlePortraitMove = (e) => {
    if (reduced || !finePointer) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    rawX.set(-nx * 6);
    rawY.set(-ny * 6);
  };

  const resetPortraitPan = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div className="mt-16 min-h-screen w-full overflow-x-clip bg-white text-[#0D0D0D]">
      {/* Band 1 — Monumental Athlete Dossier Cover */}
      <section className="w-full border-b-[4px] border-[#D31027] bg-white">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-10 lg:px-14">
          <div className="flex items-center justify-between border-b border-[#0D0D0D]/15 pt-5 pb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#0D0D0D]/60 sm:text-[11px]">
            <span>{ATHLETE.metaLocation}</span>
            <span className="hidden sm:inline">ATHLETE DOSSIER</span>
            <span>{ATHLETE.arc}</span>
          </div>

          <div className="grid grid-cols-1 items-end gap-8 py-8 sm:py-10 lg:grid-cols-12 lg:gap-12 lg:py-12">
            <div className="flex flex-col justify-between lg:col-span-7">
              <p className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#0D0D0D]/75">
                <span aria-hidden="true" className="h-[2px] w-8 bg-[#D31027]" />
                <span>PROFILE · {ATHLETE.handle.toUpperCase()}</span>
              </p>

              <h1 className="mt-4 font-iron text-[clamp(4.2rem,11.5vw,10.5rem)] uppercase leading-[0.86] tracking-[-0.02em] select-none">
                <span className="block overflow-hidden pb-[0.04em]">
                  <motion.span
                    initial={reduced ? false : { y: "105%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.72, ease: EASE }}
                    className="block text-[#0D0D0D]"
                  >
                    {ATHLETE.firstName}
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-[0.04em]">
                  <motion.span
                    initial={reduced ? false : { y: "105%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.72, delay: 0.08, ease: EASE }}
                    className="block text-[#D31027]"
                  >
                    {ATHLETE.secondName}
                  </motion.span>
                </span>
              </h1>

              <p className="mt-5 max-w-[38ch] text-balance font-flow text-xl leading-[1.32] text-[#0D0D0D]/80 sm:text-2xl">
                WFF National Overall Champion &amp; World Yoga Championship Gold Medalist based in Coimbatore, India.
              </p>

              <dl className="mt-8 divide-y divide-[#0D0D0D]/15 border-t border-[#0D0D0D]/15">
                {SPEC_ROWS.map((row) => (
                  <div key={row.label} className="flex items-baseline justify-between gap-4 py-3 font-mono text-[11px] uppercase tracking-[0.16em]">
                    <dt className="shrink-0 text-[#0D0D0D]/55">{row.label}</dt>
                    <dd className="text-right font-bold text-[#0D0D0D]">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-5">
              <motion.div
                onMouseMove={handlePortraitMove}
                onMouseLeave={resetPortraitPan}
                initial={reduced ? false : { clipPath: "inset(10% 0% 0% 0%)" }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                transition={{ duration: 0.8, ease: EASE }}
                className="relative aspect-[3/4] max-h-[620px] w-full overflow-hidden border border-[#0D0D0D]/12 bg-[#0B0B0F] will-change-[clip-path]"
              >
                <motion.div
                  style={{ x: panX, y: panY }}
                  initial={reduced ? false : { scale: 1.08 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.9, ease: EASE }}
                  className="absolute -inset-2 will-change-transform"
                >
                  {!failed ? (
                    <img
                      src={MEDIA.heroPortrait}
                      alt="RAMSUJIN athlete portrait"
                      loading="eager"
                      decoding="async"
                      onError={() => setFailed(true)}
                      className="h-full w-full object-cover object-top grayscale contrast-[1.12]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#0B0B0F] font-iron text-6xl text-white">
                      RS
                    </div>
                  )}
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 2 — Word-by-Word Scroll Manifesto */}
      <ScrollManifesto />

      {/* Band 3 — Sticky 3-Chapter Bio Monograph */}
      <BioChapters />

      {/* Band 4 — Opposing Dual Identity Band */}
      <DualIdentityBand />

      {/* Band 5 — Silent Athlete File & Verified Credits */}
      <AboutColophon />
    </div>
  );
}
