import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

const TOKENS = [
  { text: "From" },
  { text: "IRON", accent: true },
  { text: "foundations" },
  { text: "in" },
  { text: "COIMBATORE", accent: true },
  { text: "to" },
  { text: "winning" },
  { text: "WFF" },
  { text: "OVERALL", accent: true },
  { text: "on" },
  { text: "stage," },
  { text: "then" },
  { text: "World" },
  { text: "YOGA", accent: true },
  { text: "GOLD", accent: true },
  { text: "—" },
  { text: "proving" },
  { text: "peak" },
  { text: "bodybuilding" },
  { text: "mass" },
  { text: "and" },
  { text: "championship" },
  { text: "mobility" },
  { text: "share" },
  { text: "one" },
  { text: "body." },
];

function ManifestoWord({ token, index, total, progress }) {
  const start = (index / total) * 0.88;
  const end = Math.min(1, start + 0.16);
  const opacity = useTransform(progress, [start, end], [0.18, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className={
        token.accent
          ? "mr-[0.26em] inline-block font-iron uppercase tracking-[0.01em] text-[#FF3B4E] will-change-[opacity]"
          : "mr-[0.26em] inline-block font-flow text-white will-change-[opacity]"
      }
    >
      {token.text}
    </motion.span>
  );
}

export default function ScrollManifesto() {
  const reduced = useReducedMotion();
  const runwayRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 24, mass: 0.4 });

  if (reduced) {
    return (
      <section aria-label="Athlete statement" className="w-full bg-[#0B0B0F] px-5 py-24 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-8 flex items-center gap-5 border-b border-white/15 pb-4">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#FF3B4E]">
              STATEMENT
            </span>
            <span className="h-[2px] flex-1 bg-[#D31027]" />
          </div>
          <p className="max-w-[26ch] text-[clamp(1.95rem,4.3vw,3.9rem)] leading-[1.12]">
            {TOKENS.map((token, idx) => (
              <span
                key={`${token.text}-${idx}`}
                className={
                  token.accent
                    ? "mr-[0.26em] inline-block font-iron uppercase tracking-[0.01em] text-[#FF3B4E]"
                    : "mr-[0.26em] inline-block font-flow text-white"
                }
              >
                {token.text}
              </span>
            ))}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={runwayRef}
      aria-label="Athlete statement"
      className="relative min-h-[165svh] w-full bg-[#0B0B0F] sm:min-h-[190svh]"
    >
      <div className="sticky top-16 flex min-h-[calc(100svh-4rem)] w-full flex-col justify-center px-5 py-12 sm:px-10 lg:px-14">
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="mb-8 flex items-center gap-5">
            <span className="shrink-0 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#FF3B4E]">
              STATEMENT
            </span>
            <div className="h-[2px] flex-1 bg-white/15">
              <motion.span
                aria-hidden="true"
                style={{ scaleX: smooth }}
                className="block h-full w-full origin-left bg-[#D31027] will-change-transform"
              />
            </div>
          </div>

          <p className="max-w-[26ch] text-[clamp(1.95rem,4.3vw,3.9rem)] leading-[1.14]">
            {TOKENS.map((token, idx) => (
              <ManifestoWord
                key={`${token.text}-${idx}`}
                token={token}
                index={idx}
                total={TOKENS.length}
                progress={smooth}
              />
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
