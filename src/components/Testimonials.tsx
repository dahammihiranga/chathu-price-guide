
"use client";

import { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
} from "lucide-react";

import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const reduceMotion = useReducedMotion();
  const totalReviews = testimonials.length;

  // Automatically rotate reviews every 8 seconds.
  useEffect(() => {
    if (
      paused ||
      hovered ||
      focused ||
      reduceMotion ||
      totalReviews <= 1
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex(
        (previous) => (previous + 1) % totalReviews
      );
    }, 8000);

    return () => window.clearInterval(timer);
  }, [
    paused,
    hovered,
    focused,
    reduceMotion,
    totalReviews,
  ]);

  // Hide this section until actual reviews are added.
  if (totalReviews === 0) {
    return null;
  }

  const activeReview = testimonials[activeIndex];

  function nextReview() {
    setActiveIndex(
      (previous) => (previous + 1) % totalReviews
    );
  }

  function previousReview() {
    setActiveIndex(
      (previous) =>
        (previous - 1 + totalReviews) % totalReviews
    );
  }

  return (
    <section
      id="testimonials"
      className="bg-[#f8f3f0] px-6 py-24 text-[#2f2927] md:py-32"
    >
      <div className="mx-auto max-w-5xl text-center">
        {/* Section heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 25,
          }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0 : 0.8 }}
        >
          <p className="mb-6 text-[10px] font-medium uppercase tracking-[0.3em] text-muted">
            Kind Words
          </p>

          <h2 className="font-serif text-5xl font-light leading-tight md:text-7xl lg:text-8xl">
            Love notes from
            <span className="block italic">
              some of our couples.
            </span>
          </h2>

          <div className="mx-auto my-8 h-px w-16 bg-[#2f2927]/30" />
        </motion.div>

        {/* Testimonial carousel */}
        <div
          className="mx-auto max-w-3xl"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocusCapture={() => setFocused(true)}
          onBlurCapture={(event) => {
            if (
              !event.currentTarget.contains(
                event.relatedTarget
              )
            ) {
              setFocused(false);
            }
          }}
        >
          <span
            aria-hidden="true"
            className="block font-serif text-[120px] leading-[0.8] text-[#2f2927]/20"
          >
            &ldquo;
          </span>

          <div className="mt-4 min-h-[280px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeReview.id}
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 12,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: reduceMotion ? 0 : -12,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.35,
                }}
              >
                <blockquote className="font-serif text-2xl italic leading-relaxed md:text-4xl">
                  {activeReview.review}
                </blockquote>

                <div className="mx-auto my-8 h-px w-12 bg-[#2f2927]/30" />

                <p className="font-serif text-3xl font-medium">
                  {activeReview.couple}
                </p>

                <p className="mt-3 text-[10px] uppercase tracking-[0.25em] text-muted">
                  {activeReview.venue}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel controls */}
          {totalReviews > 1 && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
              <button
                type="button"
                onClick={previousReview}
                aria-label="Previous review"
                className="border border-[#2f2927]/30 p-3 transition-colors hover:bg-[#2f2927] hover:text-[#f8f3f0]"
              >
                <ArrowLeft size={18} strokeWidth={1.5} />
              </button>

              <div className="flex items-center gap-3">
                {testimonials.map((review, index) => (
                  <button
                    key={review.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`View review ${index + 1}`}
                    aria-current={
                      index === activeIndex
                        ? "true"
                        : undefined
                    }
                    className="flex h-6 w-6 items-center justify-center"
                  >
                    <span
                      className={`h-2 w-2 rounded-full transition-colors ${
                        index === activeIndex
                          ? "bg-[#2f2927]"
                          : "bg-[#2f2927]/20"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={nextReview}
                aria-label="Next review"
                className="border border-[#2f2927]/30 p-3 transition-colors hover:bg-[#2f2927] hover:text-[#f8f3f0]"
              >
                <ArrowRight size={18} strokeWidth={1.5} />
              </button>

              {!reduceMotion && (
                <button
                  type="button"
                  onClick={() => setPaused(!paused)}
                  aria-label={
                    paused
                      ? "Play automatic rotation"
                      : "Pause automatic rotation"
                  }
                  className="p-3"
                >
                  {paused ? (
                    <Play size={16} />
                  ) : (
                    <Pause size={16} />
                  )}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
