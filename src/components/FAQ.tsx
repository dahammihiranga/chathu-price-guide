
"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import { faqs } from "@/data/faq";
import { getWhatsAppUrl } from "@/data/site";

export default function FAQ() {
  const [activeId, setActiveId] =
    useState<number | null>(null);

  const reduceMotion = useReducedMotion();

  return (
    <section
      id="faq"
      className="bg-[#f8f3f0] px-6 py-24 text-[#2f2927] md:py-32"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 25,
          }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
          }}
          className="mb-16 text-center"
        >
          <p className="mb-6 text-[10px] font-medium uppercase tracking-[0.3em] text-muted">
            Good to Know
          </p>

          <h2 className="font-serif text-5xl font-light leading-tight md:text-7xl lg:text-8xl">
            A few little
            <span className="block italic">
              details.
            </span>
          </h2>

          <div className="mx-auto my-8 h-px w-16 bg-[#2f2927]/30" />

          <p className="mx-auto max-w-xl text-sm leading-8 text-muted">
            Everything you might want to know before
            beginning your wedding planning journey
            with us.
          </p>
        </motion.div>

        {/* FAQ accordion */}
        <div className="mx-auto max-w-3xl border-t border-[#2f2927]/20">
          {faqs.map((faq) => {
            const isOpen = activeId === faq.id;

            return (
              <div
                key={faq.id}
                className="border-b border-[#2f2927]/20"
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-button-${faq.id}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                    onClick={() =>
                      setActiveId(
                        isOpen ? null : faq.id
                      )
                    }
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="font-serif text-2xl font-medium leading-snug md:text-3xl">
                      {faq.question}
                    </span>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#2f2927]/20">
                      {isOpen ? (
                        <Minus
                          size={17}
                          strokeWidth={1.5}
                        />
                      ) : (
                        <Plus
                          size={17}
                          strokeWidth={1.5}
                        />
                      )}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${faq.id}`}
                      role="region"
                      aria-labelledby={`faq-button-${faq.id}`}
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
                        duration: reduceMotion ? 0 : 0.3,
                        ease: "easeInOut",
                      }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 pr-4 text-sm leading-8 text-muted">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-muted">
            Still have something you would like to ask?
          </p>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block border-b border-[#2f2927] pb-1 text-xs font-medium uppercase tracking-widest"
          >
            We would love to hear from you
          </a>
        </div>
      </div>
    </section>
  );
}
