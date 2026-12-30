import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useSpring } from "framer-motion";

const OFFSET_X = 28;
const OFFSET_Y = -48;
const EASE = [0.22, 1, 0.36, 1];

export default function HonorsCursorPlate({ honor, pointerX, pointerY, visible }) {
  const reduced = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);
  const [failed, setFailed] = useState({});

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const springX = useSpring(pointerX, { stiffness: 240, damping: 28, mass: 0.45 });
  const springY = useSpring(pointerY, { stiffness: 240, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (!finePointer) return;
    const getDims = () => {
      const vw = window.innerWidth;
      const w = vw >= 1280 ? 280 : 250;
      return { vw, vh: window.innerHeight, w, h: Math.round(w * 1.25) };
    };
    const clampX = (x) => {
      const { vw, w } = getDims();
      const preferred = x + OFFSET_X;
      return Math.min(Math.max(16, preferred > vw - w - 16 ? x - w - OFFSET_X : preferred), Math.max(16, vw - w - 16));
    };
    const clampY = (y) => {
      const { vh, h } = getDims();
      return Math.min(Math.max(80, y + OFFSET_Y), Math.max(80, vh - h - 16));
    };

    const unsubX = pointerX.on("change", (v) => springX.set(clampX(v)));
    const unsubY = pointerY.on("change", (v) => springY.set(clampY(v)));
    return () => {
      unsubX();
      unsubY();
    };
  }, [finePointer, pointerX, pointerY, springX, springY]);

  if (!finePointer) return null;

  const show = Boolean(visible && honor);

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      initial={false}
      animate={{ opacity: show ? 1 : 0, scale: show ? 1 : 0.96 }}
      transition={{ duration: 0.22, ease: EASE }}
      className="pointer-events-none fixed top-0 left-0 z-40 hidden aspect-[4/5] w-[250px] overflow-hidden bg-[#0D0D0D] lg:block xl:w-[280px] will-change-transform"
    >
      <AnimatePresence mode="sync">
        {honor && (
          <motion.div
            key={honor.id}
            initial={reduced ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={reduced ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.34, ease: EASE }}
            className="absolute inset-0 will-change-[clip-path]"
          >
            {!failed[honor.id] ? (
              <img
                src={honor.image}
                alt=""
                decoding="async"
                onError={() => setFailed((p) => ({ ...p, [honor.id]: true }))}
                style={{ objectPosition: honor.imgPos || "50% 20%" }}
                className="h-full w-full object-cover object-top grayscale contrast-[1.12]"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#0D0D0D] font-iron text-5xl text-white">
                {honor.year}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
