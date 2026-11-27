"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { specialServices } from "@/data/services";
import { getWhatsAppUrl } from "@/data/site";

export default function SpecialServices() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="bg-[#f8f3f0] px-6 py-24 text-[#2f2927] md:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 25,
          }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0 : 0.8 }}
          className="mx-auto mb-16 max-w-4xl text-center"
        >
          <p className="mb-6 text-[10px] font-medium uppercase tracking-[0.3em] text-muted">
            Beyond the Wedding Day
          </p>

          <h2 className="font-serif text-5xl font-light leading-tight md:text-7xl lg:text-8xl">
            More reasons
            <span className="block italic">to celebrate.</span>
          </h2>

          <div className="mx-auto my-8 h-px w-16 bg-[#2f2927]/30" />

          <p className="mx-auto max-w-xl text-sm leading-8 text-muted">
            Beautifully planned moments for every chapter of your love story and
            every meaningful celebration in your life.
          </p>
        </motion.div>

        {/* Service cards */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {specialServices.map((service, index) => {
            const whatsappUrl = getWhatsAppUrl(
              `Hello Chathu Wedding Planners! I would love to know more about your ${service.name} service.`,
            );

            return (
              <motion.article
                key={service.id}
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.7,
                  delay: reduceMotion ? 0 : index * 0.12,
                }}
                className="group flex h-full flex-col"
              >
                {/* Service photograph */}
                <div className="relative aspect-[3/4] overflow-hidden bg-[#2f2927]/10">
                  <Image
                    src={service.image}
                    alt={service.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-[#2f2927]/10 transition-colors duration-500 group-hover:bg-transparent" />

                  <span className="absolute bottom-4 left-4 bg-[#f8f3f0] px-3 py-2 font-serif text-xl">
                    0{index + 1}.
                  </span>
                </div>

                {/* Service information */}
                <div className="flex flex-1 flex-col pt-6">
                  <h3 className="font-serif text-3xl font-medium leading-tight lg:text-4xl">
                    {service.name}
                  </h3>

                  <p className="mt-4 flex-1 text-xs leading-7 text-muted">
                    {service.description}
                  </p>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 flex items-center justify-between gap-3 border-t border-[#2f2927]/20 pt-5 text-[10px] font-medium uppercase tracking-[0.15em] transition-opacity hover:opacity-60"
                  >
                    {service.priceLabel}

                    <ArrowUpRight size={16} strokeWidth={1.5} />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Pricing note */}
        <div className="mx-auto mt-16 max-w-2xl text-center">
          <div className="mx-auto mb-6 h-px w-16 bg-[#2f2927]/30" />

          <p className="text-xs leading-7 text-muted">
            Planning fees are customized based on your requirements. Decorations
            and other third-party services are quoted separately.
          </p>
        </div>
      </div>
    </section>
  );
}
