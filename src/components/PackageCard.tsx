"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Plus, Minus, Check, ArrowUpRight } from "lucide-react";

import type { WeddingPackage } from "@/data/packages";
import { getWhatsAppUrl } from "@/data/site";

interface PackageCardProps {
  weddingPackage: WeddingPackage;
  index: number;
}

export default function PackageCard({
  weddingPackage,
  index,
}: PackageCardProps) {
  const [expanded, setExpanded] = useState(false);
  const reduceMotion = useReducedMotion();

  const formattedPrice =
    weddingPackage.price !== null
      ? new Intl.NumberFormat("en-LK").format(weddingPackage.price)
      : null;

  const offer = weddingPackage.offer_price;
  const hasOffer =
    formattedPrice !== null &&
    typeof offer === "number" &&
    offer >= 0 &&
    offer < weddingPackage.price!;
  const displayedPrice = hasOffer
    ? new Intl.NumberFormat("en-LK").format(offer!)
    : formattedPrice;

  const whatsappUrl = getWhatsAppUrl(
    `Hello Chathu Wedding Planners! I would love to know more about your ${weddingPackage.name} package and discuss my wedding requirements.`,
  );

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: reduceMotion ? 0 : 30,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.7,
        delay: reduceMotion ? 0 : index * 0.15,
      }}
      className="group flex flex-col border border-[#f8f3f0]/20 bg-[#f8f3f0] p-7 text-[#2f2927] transition-shadow duration-500 hover:shadow-2xl lg:p-9 xl:min-h-[680px]"
    >
      {/* Package number and subtitle */}
      <div className="flex items-center justify-between gap-4 border-b border-[#2f2927]/15 pb-6">
        <span className="font-serif text-5xl font-light text-[#2f2927]/40">
          {weddingPackage.number}.
        </span>

        <span className="max-w-[150px] text-right text-[9px] font-medium uppercase leading-5 tracking-[0.18em] text-muted">
          {weddingPackage.subtitle}
        </span>
      </div>

      {/* Package title */}
      <h3 className="mt-8 font-serif text-4xl font-medium leading-[1.05] lg:min-h-[84px] lg:text-[42px]">
        {weddingPackage.name}
      </h3>

      {/* Description */}
      <p className="mt-5 text-[13px] leading-7 text-muted">
        {weddingPackage.description}
      </p>

      {/* Bottom section */}
      <div className="mt-auto pt-10 lg:pt-16">
        {/* Price */}
        <div className="flex flex-col">
          <p className="mb-3 text-[9px] font-medium uppercase tracking-[0.25em] text-muted">
            Your Investment
          </p>

          {hasOffer && (
            <p className="mb-2 text-sm text-muted line-through">
              {weddingPackage.currency} {formattedPrice}
            </p>
          )}
          {formattedPrice !== null ? (
            <div className="flex items-baseline gap-2">
              <span className="text-xs font-medium tracking-widest">
                {weddingPackage.currency}
              </span>

              <span className="font-serif text-4xl font-medium sm:text-5xl">
                {displayedPrice}
              </span>
            </div>
          ) : (
            <p className="font-serif text-4xl font-medium">Upon Inquiry</p>
          )}
        </div>

        {/* Expandable package inclusions */}
        <div className="border-y border-[#2f2927]/15">
          <button
            type="button"
            onClick={() => setExpanded((previous) => !previous)}
            aria-expanded={expanded}
            aria-controls={`${weddingPackage.id}-features`}
            className="flex w-full items-center justify-between gap-4 py-5 text-left"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">
              What&apos;s Included
            </span>

            {expanded ? (
              <Minus size={17} strokeWidth={1.5} />
            ) : (
              <Plus size={17} strokeWidth={1.5} />
            )}
          </button>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                id={`${weddingPackage.id}-features`}
                initial={{
                  height: 0,
                  opacity: 0,
                }}
                animate={{
                  height: "auto",
                  opacity: 1,
                }}
                exit={{
                  height: 0,
                  opacity: 0,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.35,
                  ease: "easeInOut",
                }}
                className="overflow-hidden"
              >
                <ul className="space-y-4 pb-6 pt-1">
                  {weddingPackage.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check
                        size={15}
                        strokeWidth={1.5}
                        className="mt-1 shrink-0 text-[#2f2927]/60"
                      />

                      <span className="text-xs leading-6 text-muted">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* WhatsApp inquiry button */}
        <div className="pt-8">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-button flex w-full items-center justify-between gap-3 border border-[#2f2927] px-4 py-4 text-[10px] font-medium uppercase tracking-[0.12em] transition-colors duration-300 hover:bg-[#2f2927] hover:text-[#f8f3f0]"
          >
            Enquire About This Package
            <ArrowUpRight size={16} strokeWidth={1.5} className="shrink-0" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
