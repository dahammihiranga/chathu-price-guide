"use client";

import { motion, useReducedMotion } from "motion/react";

import PackageCard from "@/components/PackageCard";
import { useEffect, useState } from "react";
import type { WeddingPackage } from "@/data/packages";

export default function Packages() {
  const reduceMotion = useReducedMotion();
  const [weddingPackages, setPackages] = useState<WeddingPackage[] | null>(
    null,
  );
  const [error, setError] = useState(false);
  useEffect(() => {
    const controller = new AbortController();

    const guide = new URLSearchParams(window.location.search).get("guide");

    const packagesUrl =
      guide !== null
        ? `/api/packages?guide=${encodeURIComponent(guide)}`
        : "/api/packages";

    fetch(packagesUrl, {
      cache: "no-store",
      signal: controller.signal,
    })
      .then(async (response) => {
        if (response.status === 401 || response.status === 403) {
          window.location.replace("/expired");
          return;
        }

        if (!response.ok) {
          throw new Error("Unable to load packages");
        }
        const data = await response.json();
        if (!Array.isArray(data.packages)) throw new Error("Invalid response");
        setPackages(data.packages);
      })
      .catch(() => {
        if (!controller.signal.aborted) setError(true);
      });
    return () => controller.abort();
  }, []);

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
            <span className="block italic">experience.</span>
          </h2>

          <div className="mx-auto my-8 h-px w-16 bg-[#f8f3f0]/30" />

          <p className="mx-auto max-w-xl text-sm leading-8 text-[#f8f3f0]/70">
            Thoughtfully curated wedding planning experiences, designed to bring
            your dream celebration to life.
          </p>
        </motion.div>

        {error && (
          <p role="alert" className="text-center">
            Package prices are temporarily unavailable. Please contact us for
            details.
          </p>
        )}
        {!error && weddingPackages === null && (
          <p role="status" className="text-center">
            Loading packages…
          </p>
        )}
        {weddingPackages?.length === 0 && (
          <p className="text-center">
            Please contact us for our current packages.
          </p>
        )}
        {/* Package cards */}
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2 xl:grid-cols-4">
          {weddingPackages?.map((weddingPackage, index) => (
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
            All package investments are for wedding planning and coordination
            services. Third-party vendor services are quoted separately.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
