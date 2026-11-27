"use client";

import { motion, useReducedMotion } from "motion/react";

export default function Welcome() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="about" className="bg-background px-6 py-24 md:py-36">
      <motion.div
        initial={{
          opacity: 0,
          y: reduceMotion ? 0 : 25,
        }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: reduceMotion ? 0 : 0.9 }}
        className="mx-auto max-w-5xl text-center"
      >
        <p className="mb-6 text-[10px] font-medium uppercase tracking-[0.3em] text-muted">
          A Personal Note From Us
        </p>

        <h2 className="font-serif text-4xl font-light leading-tight md:text-6xl lg:text-7xl">
          Every love story deserves
          <span className="block italic">something extraordinary.</span>
        </h2>

        <div className="mx-auto my-10 h-px w-16 bg-foreground/30" />

        <p className="text-sm leading-8 text-muted md:text-base md:leading-9">
          Your wedding is more than just a celebration. It is a collection of
          beautiful moments, emotions and memories that will stay with you
          forever.
        </p>

        <p className="mt-6 text-sm leading-8 text-muted md:text-base md:leading-9">
          At Chathu Wedding Planners, we believe that every couple deserves to
          experience their special day without stress. From the smallest details
          to the most meaningful moments, we are here to bring your dream
          wedding to life.
        </p>

        <p className="mt-12 font-serif text-4xl italic">With love, Chathu</p>

        <p className="mt-3 text-[10px] uppercase tracking-[0.25em] text-muted">
          Founder & Wedding Planner
        </p>
      </motion.div>
    </section>
  );
}
