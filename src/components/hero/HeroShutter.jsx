import { useState } from "react";
import { motion } from "framer-motion";

const SHUTTER_EASE = [0.76, 0, 0.24, 1];
const SHUTTER_DURATION = 0.72;

/**
 * Twin vertical #D31027 shutter blades scoped strictly inside the Hero stage.
 * Parts center-outward once active, then unmounts to release composite layers.
 */
export default function HeroShutter({ active, delay = 0, reduced }) {
  const [done, setDone] = useState(Boolean(reduced));

  if (reduced || done) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-40 overflow-hidden"
    >
      <motion.div
        initial={{ y: "0%" }}
        animate={active ? { y: "-102%" } : { y: "0%" }}
        transition={{ duration: SHUTTER_DURATION, delay, ease: SHUTTER_EASE }}
        className="absolute inset-x-0 top-0 h-[50.5%] bg-[#D31027] will-change-transform"
      />
      <motion.div
        initial={{ y: "0%" }}
        animate={active ? { y: "102%" } : { y: "0%" }}
        transition={{ duration: SHUTTER_DURATION, delay, ease: SHUTTER_EASE }}
        onAnimationComplete={() => {
          if (active) setDone(true);
        }}
        className="absolute inset-x-0 bottom-0 h-[50.5%] bg-[#D31027] will-change-transform"
      />
    </div>
  );
}
