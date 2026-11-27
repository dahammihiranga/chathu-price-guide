
"use client";

import {
  motion,
  useScroll,
  useSpring,
} from "motion/react";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed left-0 right-0 top-20 z-[60] h-[2px] origin-left bg-[#a68b7c]"
    />
  );
}
