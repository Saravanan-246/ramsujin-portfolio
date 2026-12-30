import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

const SPRING = { stiffness: 120, damping: 24, mass: 0.5 };

function CrownPlate({ honor, className, reduced }) {
  const plateRef = useRef(null);
  const [failed, setFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: plateRef,
    offset: ["start 92%", "end 20%"],
  });
  const s = useSpring(scrollYProgress, SPRING);
  const frameClip = useTransform(s, [0, 0.45], reduced ? ["inset(0% 0% 0% 0%)", "inset(0% 0% 0% 0%)"] : ["inset(8% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]);
  const imgY = useTransform(s, [0, 1], reduced ? ["0%", "0%"] : ["-4%", "4%"]);

  return (
    <article ref={plateRef} className={`group flex flex-col ${className}`}>
      <motion.div
        style={{ clipPath: frameClip }}
        className="relative aspect-[16/10] w-full overflow-hidden border-y-[2px] border-[#D31027] bg-[#141418] will-change-[clip-path]"
      >
        <motion.div
          style={{ y: imgY }}
          className="relative -top-[6%] h-[112%] w-full will-change-transform"
        >
          {!failed ? (
            <img
              src={honor.image}
              alt={`${honor.title} — ${honor.result}`}
              loading="lazy"
              decoding="async"
              onError={() => setFailed(true)}
              style={{ objectPosition: honor.imgPos || "50% 20%" }}
              className="h-full w-full object-cover object-top grayscale contrast-[1.12] transition-all duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#141418] font-iron text-6xl text-white">
              {honor.year}
            </div>
          )}
        </motion.div>
      </motion.div>

      <div className="mt-5 flex items-center justify-between gap-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF3B4E]">
        <span className="tabular-nums">{honor.year}</span>
        <span>{honor.category}</span>
      </div>

      <h2 className="mt-2 font-iron text-3xl uppercase leading-[0.9] text-white lg:text-4xl xl:text-5xl">
        {honor.title}
      </h2>

      <p className="mt-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-white/90">
        {honor.result}
      </p>

      <p className="mt-2 max-w-[44ch] font-flow text-lg leading-[1.32] text-white/75">
        {honor.note}
      </p>
    </article>
  );
}

export default function CrownPair({ honors }) {
  const reduced = useReducedMotion();
  const bandRef = useRef(null);

  const apex = honors
    .filter((h) => h.isApex)
    .sort((a, b) => (a.category === "BODYBUILDING" ? -1 : b.category === "BODYBUILDING" ? 1 : 0))
    .slice(0, 2);

  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ["start 85%", "end 45%"],
  });
  const s = useSpring(scrollYProgress, SPRING);
  const dividerScaleY = useTransform(s, [0, 1], reduced ? [1, 1] : [0.1, 1]);

  if (apex.length < 2) return null;

  return (
    <section
      ref={bandRef}
      aria-label="Apex championship titles"
      className="w-full bg-[#0B0B0F] px-5 py-14 text-white sm:px-10 sm:py-20 lg:px-14"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="flex items-center justify-between border-b border-white/15 pb-4 font-mono text-[11px] uppercase tracking-[0.22em]">
          <span className="font-bold text-[#FF3B4E]">APEX TITLES</span>
          <span className="text-white/60">NATIONAL · WORLD</span>
        </div>

        <div className="relative mt-8 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-0">
          <motion.span
            aria-hidden="true"
            style={{ scaleY: dividerScaleY }}
            className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 origin-top bg-white/15 md:block will-change-transform"
          />
          <CrownPlate honor={apex[0]} className="md:pr-10" reduced={Boolean(reduced)} />
          <CrownPlate honor={apex[1]} className="md:pl-10" reduced={Boolean(reduced)} />
        </div>
      </div>
    </section>
  );
}
