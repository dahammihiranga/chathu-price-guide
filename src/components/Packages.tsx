
"use client";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import PackageCard from "@/components/PackageCard";
import { weddingPackages } from "@/data/packages";

export default function Packages() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="packages"
      className="relative overflow-hidden bg-[#2f2927] px-6 py-24 text-[#f8f3f0] md:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
          }}
          className="mx-auto mb-16 max-w-4xl text-center"
        >
          <p className="mb-6 text-[10px] font-medium uppercase tracking-[0.3em] text-[#f8f3f0]/65">
            The Investment Collection
          </p>

          <h2 className="font-serif text-5xl font-light leading-tight md:text-7xl lg:text-8xl">
            Find your perfect
            <span className="block italic">
              experience.
            </span>
          </h2>

          <div className="mx-auto my-8 h-px w-16 bg-[#f8f3f0]/30" />

          <p className="mx-auto max-w-xl text-sm leading-8 text-[#f8f3f0]/70">
            Three thoughtfully curated wedding planning
            experiences, designed to bring your dream
            celebration to life.
          </p>
        </motion.div>

        {/* Package cards */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3 lg:gap-5 xl:gap-8">
          {weddingPackages.map((weddingPackage, index) => (
            <PackageCard
              key={weddingPackage.id}
              weddingPackage={weddingPackage}
              index={index}
            />
          ))}
        </div>

        {/* Additional information */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
          }}
          className="mx-auto mt-16 max-w-2xl text-center"
        >
          <div className="mx-auto mb-8 h-10 w-px bg-[#f8f3f0]/30" />

          <p className="font-serif text-3xl italic md:text-4xl">
            Every wedding is unique.
            <br />
            Every detail matters.
          </p>

          <p className="mt-6 text-xs leading-7 text-[#f8f3f0]/60">
            All package investments are for wedding planning
            and coordination services. Third-party vendor
            services are quoted separately.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
