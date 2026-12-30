import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MEDIA } from "../../data/media";

const CURTAIN_EASE = [0.76, 0, 0.24, 1];
const SEAM_EASE = [0.22, 1, 0.36, 1];
const SETTLE_EASE = [0.16, 1, 0.3, 1];

// Exact 4-beat door timeline: 0 -> 0.22 hold -> 0.56 crack -> 0.68 hold -> 1.02 exit
const DOOR_DURATION_S = 1.02;
const DOOR_TIMES = [0, 0.22 / 1.02, 0.56 / 1.02, 0.68 / 1.02, 1];
const DOOR_EASES = ["linear", CURTAIN_EASE, "linear", CURTAIN_EASE];

const PEEL_DELAY_S = 0.98;
const PEEL_DURATION_S = 0.5;
const PEEL_START_MS = 980;
const SAFETY_MS = 2200;

export default function Preloader({ onRevealStart, onComplete }) {
  const reduced = Boolean(useReducedMotion());
  const [imgFailed, setImgFailed] = useState(false);
  const [peeling, setPeeling] = useState(false);
  const [isLg] = useState(
    () => typeof window !== "undefined" && Boolean(window.matchMedia?.("(min-width: 1024px)").matches)
  );

  const revealRef = useRef(onRevealStart);
  const completeRef = useRef(onComplete);
  const completedRef = useRef(false);

  useEffect(() => {
    revealRef.current = onRevealStart;
    completeRef.current = onComplete;
  }, [onRevealStart, onComplete]);

  const finishOnce = useRef(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    completeRef.current?.();
  });

  useEffect(() => {
    const done = finishOnce.current;

    if (reduced) {
      revealRef.current?.();
      const timer = window.setTimeout(done, 220);
      return () => window.clearTimeout(timer);
    }

    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const peelTimer = window.setTimeout(() => {
      setPeeling(true);
      revealRef.current?.();
    }, PEEL_START_MS);

    // Hard safety guard so the site can never stay locked in a background tab
    const safetyTimer = window.setTimeout(done, SAFETY_MS);

    return () => {
      window.clearTimeout(peelTimer);
      window.clearTimeout(safetyTimer);
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
    };
  }, [reduced]);

  if (reduced) {
    return (
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="pointer-events-none fixed inset-0 z-[100] h-[100dvh] w-full bg-[#08080A]"
      />
    );
  }

  const crack = isLg ? "28%" : "52%";

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] h-[100dvh] w-full overflow-hidden select-none touch-none ${
        peeling ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Bottom Layer — Full-Bleed Portrait Curtain + 4px #D31027 Trailing Blade */}
      <motion.div
        initial={{ y: "0%" }}
        animate={{ y: "-102%" }}
        transition={{ duration: PEEL_DURATION_S, delay: PEEL_DELAY_S, ease: CURTAIN_EASE }}
        onAnimationComplete={() => finishOnce.current()}
        className="absolute inset-0 bg-[#08080A] will-change-transform"
      >
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="font-iron text-[clamp(5rem,18vw,14rem)] leading-none text-white/[0.12] select-none">
            RS
          </span>
        </div>

        {!imgFailed && (
          <motion.img
            src={MEDIA.heroPortrait}
            alt=""
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            onError={() => setImgFailed(true)}
            initial={{ scale: 1.09 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.0, delay: 0.22, ease: SETTLE_EASE }}
            className="relative z-10 h-full w-full object-cover object-top grayscale contrast-[1.16] brightness-[0.96] will-change-transform"
          />
        )}

        <div
          style={{
            backgroundImage: "linear-gradient(0deg, rgba(8,8,10,0.42) 0%, transparent 22%)",
          }}
          className="pointer-events-none absolute inset-0 z-20"
        />

        <span className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[4px] w-full bg-[#D31027]" />
      </motion.div>

      {/* Middle Layer — Left Championship Red Door (carries RAM) */}
      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: ["0%", "0%", `-${crack}`, `-${crack}`, "-102%"] }}
        transition={{
          duration: DOOR_DURATION_S,
          times: DOOR_TIMES,
          ease: DOOR_EASES,
        }}
        className="absolute top-0 left-0 flex h-full w-[calc(50%+1px)] items-center justify-end bg-[#D31027] pr-2 will-change-transform sm:pr-4 lg:pr-6"
      >
        <span className="font-iron text-[clamp(2.1rem,11.5vw,4.2rem)] uppercase leading-[0.88] tracking-[-0.02em] whitespace-nowrap text-white select-none md:text-[clamp(4.4rem,10.5vw,9.2rem)]">
          RAM
        </span>
      </motion.div>

      {/* Middle Layer — Right Championship Red Door (carries SUJIN) */}
      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: ["0%", "0%", crack, crack, "102%"] }}
        transition={{
          duration: DOOR_DURATION_S,
          times: DOOR_TIMES,
          ease: DOOR_EASES,
        }}
        className="absolute top-0 right-0 flex h-full w-[calc(50%+1px)] items-center justify-start bg-[#D31027] pl-2 will-change-transform sm:pl-4 lg:pl-6"
      >
        <span className="font-iron text-[clamp(2.1rem,11.5vw,4.2rem)] uppercase leading-[0.88] tracking-[-0.02em] whitespace-nowrap text-white select-none md:text-[clamp(4.4rem,10.5vw,9.2rem)]">
          SUJIN
        </span>
      </motion.div>

      {/* Top Layer — Thin White Vertical Center Seam (draws 0->0.22s, fades 0.22->0.34s) */}
      <motion.span
        initial={{ scaleY: 0, opacity: 1 }}
        animate={{ scaleY: 1, opacity: 0 }}
        transition={{
          scaleY: { duration: 0.22, ease: SEAM_EASE },
          opacity: { duration: 0.12, delay: 0.22, ease: "easeOut" },
        }}
        className="pointer-events-none absolute top-0 left-1/2 h-full w-[2px] -translate-x-1/2 origin-center bg-white/85 will-change-transform"
      />
    </div>
  );
}
