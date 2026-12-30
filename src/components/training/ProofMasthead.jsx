import { motion, useReducedMotion } from "framer-motion";

const SETTLE_EASE = [0.16, 1, 0.3, 1];
const DRAW_EASE = [0.22, 1, 0.36, 1];

export default function ProofMasthead({ totalCount }) {
  const reduced = Boolean(useReducedMotion());
  const formattedCount = String(totalCount).padStart(2, "0");

  return (
    <section
      aria-label="Documented proof header"
      className="w-full overflow-x-clip border-b-[4px] border-[#D31027] bg-white text-[#0D0D0D]"
    >
      <div className="mx-auto max-w-[1600px] px-5 pt-5 pb-8 sm:px-10 sm:pt-7 sm:pb-10 lg:px-14 lg:pb-12">
        {/* Top Hairline Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#0D0D0D]/15 pb-3 font-mono text-[10px] uppercase tracking-[0.22em] sm:text-[11px]">
          <span className="text-[#0D0D0D]/60">COIMBATORE · INDIA</span>
          <span className="hidden font-bold text-[#D31027] sm:inline">DOCUMENTED RESULTS</span>
          <span className="tabular-nums text-[#0D0D0D]/60">{formattedCount} RECORDS</span>
        </div>

        {/* Horizontal Poster Lockup */}
        <div className="mt-6 grid grid-cols-1 items-end gap-5 lg:grid-cols-12">
          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-3 lg:col-span-8">
            <h1 className="overflow-hidden pt-1 pb-1 font-iron text-[clamp(3.6rem,11.5vw,10rem)] uppercase leading-[0.88] tracking-[-0.025em] text-[#0D0D0D] select-none">
              <motion.span
                initial={reduced ? false : { y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.76, ease: SETTLE_EASE }}
                className="block will-change-transform"
              >
                PROOF
              </motion.span>
            </h1>

            <motion.span
              aria-hidden="true"
              initial={reduced ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: DRAW_EASE }}
              className="block h-[3px] w-16 shrink-0 origin-left bg-[#D31027] will-change-transform sm:w-24"
            />
          </div>

          <motion.p
            initial={reduced ? false : { opacity: 0.35, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: SETTLE_EASE }}
            className="border-t border-[#0D0D0D]/15 pt-4 font-flow text-xl leading-[1.3] text-[#0D0D0D]/80 text-balance will-change-transform sm:text-2xl lg:col-span-4 lg:border-t-0 lg:pt-0 lg:text-right"
          >
            Documented athlete and client transformations presented as unobstructed side-by-side records.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
