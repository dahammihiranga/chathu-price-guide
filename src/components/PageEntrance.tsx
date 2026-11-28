
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

const particles = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  x: 10 + ((i * 37) % 80),
  y: 10 + ((i * 23) % 80),
  size: 2 + (i % 3),
  delay: (i % 8) * 0.2,
  duration: 1.5 + (i % 4) * 0.3,
}));

export default function PageEntrance() {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 2800);

    return () => window.clearTimeout(timer);
  }, []);

  if (reduceMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{
            duration: 0.9,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#2f2927]"
        >
          {/* Pulsing background glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{
              opacity: [0.2, 0.8, 0.4],
              scale: [0.8, 1.3, 1],
            }}
            transition={{
              duration: 2.5,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "reverse",
            }}
            className="absolute h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(197,168,128,0.2),transparent_70%)]"
          />

          {/* Floating golden particles */}
          <div className="absolute inset-0">
            {particles.map((particle) => (
              <motion.span
                key={particle.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{
                  opacity: [0, 0.9, 0],
                  y: [15, -20],
                  scale: [0.5, 1.2, 0.5],
                }}
                transition={{
                  duration: particle.duration,
                  delay: particle.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  left: `${particle.x}%`,
                  top: `${particle.y}%`,
                  width: particle.size,
                  height: particle.size,
                }}
                className="absolute rounded-full bg-[#e5cba7] shadow-[0_0_10px_#e5cba7]"
              />
            ))}
          </div>

          {/* Central logo animation */}
          <div className="relative flex flex-col items-center">
            <div className="relative flex h-[280px] w-[280px] items-center justify-center md:h-[380px] md:w-[380px]">

              {/* Outer decorative ring */}
              <motion.div
                initial={{ opacity: 0, rotate: 0 }}
                animate={{ opacity: 1, rotate: 360 }}
                transition={{
                  opacity: { duration: 1 },
                  rotate: {
                    duration: 12,
                    repeat: Infinity,
                    ease: "linear",
                  },
                }}
                className="absolute inset-0 rounded-full border border-dashed border-[#c5a880]/20"
              />

              {/* Middle rotating ring */}
              <motion.div
                initial={{ opacity: 0, rotate: 360 }}
                animate={{ opacity: 1, rotate: 0 }}
                transition={{
                  opacity: { duration: 0.8 },
                  rotate: {
                    duration: 5,
                    repeat: Infinity,
                    ease: "linear",
                  },
                }}
                className="absolute inset-4 rounded-full border border-transparent border-t-[#c5a880]/70 border-b-[#c5a880]/20"
              />

              {/* Inner rotating ring */}
              <motion.div
                initial={{ opacity: 0, rotate: 0 }}
                animate={{ opacity: 1, rotate: 360 }}
                transition={{
                  opacity: { duration: 0.8 },
                  rotate: {
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                  },
                }}
                className="absolute inset-8 rounded-full border border-transparent border-t-[#ead5bb] border-b-[#c5a880]/40"
              />

              {/* Official logo */}
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.45,
                  filter: "blur(12px)",
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  filter: "blur(0px)",
                }}
                transition={{
                  duration: 1.5,
                  delay: 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative z-10"
              >
                {/* Logo breathing animation */}
                <motion.div
                  animate={{
                    scale: [1, 1.04, 1],
                  }}
                  transition={{
                    duration: 2,
                    delay: 1.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative"
                >
                  <Image
                    src="/images/branding/logo.png"
                    alt="Chathu Wedding Planners"
                    width={400}
                    height={400}
                    preload
                    className="h-40 w-40 object-contain drop-shadow-[0_0_20px_rgba(197,168,128,0.35)] md:h-56 md:w-56"
                  />

                  {/* Golden shine across the logo */}
                  <motion.div
                    initial={{
                      backgroundPosition: "200% center",
                      opacity: 0,
                    }}
                    animate={{
                      backgroundPosition: "-100% center",
                      opacity: [0, 0.9, 0],
                    }}
                    transition={{
                      duration: 1.3,
                      delay: 1.1,
                      ease: "easeInOut",
                    }}
                    style={{
                      maskImage:
                        "url('/images/branding/logo.png')",
                      maskSize: "contain",
                      maskPosition: "center",
                      maskRepeat: "no-repeat",
                      backgroundImage:
                        "linear-gradient(110deg, transparent 35%, rgba(255,230,190,0.8) 50%, transparent 65%)",
                      backgroundSize: "200% 100%",
                    }}
                    className="absolute inset-0"
                  />
                </motion.div>
              </motion.div>
            </div>

            {/* Golden loading line */}
            <div className="relative mt-8 h-px w-36 overflow-hidden bg-[#f8f3f0]/10 md:w-48">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: 2.5,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute inset-0 origin-left bg-gradient-to-r from-[#a68b7c] via-[#ead5bb] to-[#a68b7c]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
