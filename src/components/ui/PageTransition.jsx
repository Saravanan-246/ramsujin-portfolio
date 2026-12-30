import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

export default function PageTransition({ children }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.38, ease: EASE }}
      className="relative"
    >
      {/* Crisp Full-Width Crimson Curtain Wipe */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.48, ease: [0.76, 0, 0.24, 1] }}
        className="pointer-events-none fixed inset-0 top-16 z-[60] origin-top bg-[#D31027]"
      />
      {children}
    </motion.div>
  );
}
