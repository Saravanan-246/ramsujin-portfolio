import { motion, useReducedMotion } from "framer-motion";

export default function RouteFallback() {
  const reduced = useReducedMotion();

  return (
    <div
      className="min-h-[100svh] w-full bg-white"
      role="status"
      aria-label="Loading page"
    >
      <div className="fixed inset-x-0 top-16 z-[70] h-[2px] overflow-hidden bg-black/10">
        {reduced ? (
          <div className="h-full w-1/2 bg-[#D31027]" />
        ) : (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
            className="h-full w-1/2 bg-[#D31027]"
          />
        )}
      </div>
    </div>
  );
}
