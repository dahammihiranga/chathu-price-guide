"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] md:min-h-screen items-center justify-center overflow-hidden bg-foreground pt-20"
    >
      {/* Background photograph */}
      <motion.div
        initial={{ scale: reduceMotion ? 1 : 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: reduceMotion ? 0 : 2.5 }}
        className="absolute inset-0"
      >
        <Image
          src="/images/weddings/hero.png"
          alt="A beautiful wedding by Chathu Wedding Planners"
          fill
          preload
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#2f2927]/35" />

      <div className="absolute inset-0 bg-gradient-to-t from-[#2f2927]/80 via-transparent to-[#2f2927]/20" />

      {/* Decorative border */}
      <div className="pointer-events-none absolute inset-x-5 bottom-5 top-24 border border-background/30 md:inset-x-10 md:bottom-10 md:top-28" />

      {/* Hero content */}
      <motion.div
        initial={{
          opacity: 0,
          y: reduceMotion ? 0 : 30,
        }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduceMotion ? 0 : 1.2,
          delay: reduceMotion ? 0 : 0.3,
        }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 text-center text-[#f8f3f0]"
      >
        <p className="mb-8 text-[10px] font-medium uppercase tracking-[0.35em] md:text-xs">
          The Exclusive Investment Guide
        </p>

        <div className="mx-auto mb-8 h-12 w-px bg-background/60" />

        <h1 className="font-serif text-[clamp(2.75rem,6vw,7rem)] font-light leading-[1.05]">
          <span className="block md:whitespace-nowrap">
            Beautiful weddings.
          </span>

          <span className="mt-2 block italic md:whitespace-nowrap">
            Effortlessly yours.
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-xl text-xs leading-7 tracking-wide md:text-sm">
          Thoughtfully planned. Beautifully executed.
          <br />
          Your Dream Wedding, Our Responsibility.
        </p>

        <a
          href="#packages"
          className="luxury-button mt-10 inline-flex items-center gap-4 border border-background bg-background px-8 py-4 text-[10px] font-medium uppercase tracking-[0.2em] text-foreground transition-colors duration-300 hover:bg-transparent hover:text-background"
        >
          Explore Our Packages
          <ArrowDown size={14} />
        </a>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        animate={reduceMotion ? {} : { y: [0, 8, 0] }}
        transition={{
          duration: 2,
          repeat: reduceMotion ? 0 : Infinity,
        }}
        className="absolute bottom-12 left-1/2 hidden -translate-x-1/2 text-background md:block"
      >
        <ArrowDown size={20} strokeWidth={1} />
      </motion.div>
    </section>
  );
}
