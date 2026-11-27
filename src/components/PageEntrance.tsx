
"use client";

import { motion, useReducedMotion } from "motion/react";

export default function PageEntrance() {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 1, y: "0%" }}
      animate={{ opacity: 0, y: "-100%" }}
      transition={{
        duration: 0.9,
        delay: 0.7,
        ease: [0.76, 0, 0.24, 1],
      }}
      className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-[#2f2927] text-[#f8f3f0] motion-reduce:hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="px-6 text-center"
      >
        <p className="font-serif text-5xl font-light tracking-[0.18em] sm:text-7xl">
          CHATHU
        </p>

        <p className="mt-3 text-[9px] tracking-[0.4em] sm:text-xs">
          WEDDING PLANNERS
        </p>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{
            duration: 0.6,
            ease: "easeInOut",
          }}
          className="mx-auto mt-8 h-px w-24 bg-[#f8f3f0]/50"
        />
      </motion.div>
    </motion.div>
  );
}
