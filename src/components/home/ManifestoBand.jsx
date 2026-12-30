import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

const WORDS = [
  { t: "They", accent: false },
  { t: "said", accent: false },
  { t: "heavy", accent: true },
  { t: "muscle", accent: true },
  { t: "cannot", accent: false },
  { t: "bend.", accent: true },
  { t: "Nine", accent: true },
  { t: "years", accent: false },
  { t: "across", accent: false },
  { t: "iron", accent: true },
  { t: "and", accent: false },
  { t: "yoga", accent: true },
  { t: "proved", accent: false },
  { t: "them", accent: false },
  { t: "wrong.", accent: true },
];

const FIGURES = [
  { value: "2017–2026", label: "NINE YEAR ARC" },
  { value: "06", label: "MAJOR TITLES" },
  { value: "WFF '24", label: "OVERALL CHAMPION" },
  { value: "WORLD '25", label: "YOGA GOLD" },
];

function ScrollWord({ word, progress, start, end, reduced }) {
  const opacity = useTransform(progress, [start, end], reduced ? [1, 1] : [0.24, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={`mr-[0.26em] inline-block text-white ${
        word.accent
          ? "font-iron uppercase not-italic tracking-[-0.01em]"
          : "font-flow italic font-normal"
      }`}
    >
      {word.t}
    </motion.span>
  );
}

export default function ManifestoBand() {
  const reduced = useReducedMotion();
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.7", "end 0.9"],
  });

  return (
    <section
      ref={sectionRef}
      aria-label="Athlete statement"
      className={`relative w-full overflow-x-clip bg-[#D31027] text-white ${
        reduced ? "h-auto" : "h-[165svh] sm:h-[180svh]"
      }`}
    >
      <div
        className={`flex w-full flex-col justify-between px-5 sm:px-10 lg:px-16 ${
          reduced
            ? "py-16 sm:py-24"
            : "sticky top-16 h-[calc(100svh-4rem)] py-12 sm:py-16"
        }`}
      >
        <div className="mx-auto flex h-full w-full max-w-[1600px] flex-col justify-between">
          <p className="my-auto max-w-5xl py-6 text-[clamp(2.1rem,5vw,4.8rem)] leading-[1.06] text-white">
            {WORDS.map((word, idx) => {
              const start = (idx / WORDS.length) * 0.76;
              const end = Math.min(1, start + 0.16);
              return (
                <ScrollWord
                  key={`${word.t}-${idx}`}
                  word={word}
                  progress={scrollYProgress}
                  start={start}
                  end={end}
                  reduced={Boolean(reduced)}
                />
              );
            })}
          </p>

          <div className="border-t border-white/25 pt-6 sm:pt-8">
            <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
              {FIGURES.map((fig) => (
                <div key={fig.value}>
                  <p className="font-iron text-3xl uppercase leading-none text-white sm:text-4xl lg:text-5xl">
                    {fig.value}
                  </p>
                  <p className="mt-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white/80 sm:text-[11px]">
                    {fig.label}
                  </p>
                </div>
              ))}
            </div>

            <Link
              to="/honors"
              className="mt-7 inline-flex min-h-[44px] items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-white underline underline-offset-4 transition-opacity hover:opacity-80"
            >
              <span>VIEW ALL HONORS</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
