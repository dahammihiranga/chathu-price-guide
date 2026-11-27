
"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from "lucide-react";

import { galleryImages } from "@/data/gallery";

export default function Gallery() {
  const [activeIndex, setActiveIndex] =
    useState<number | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const reduceMotion = useReducedMotion();

  const totalImages = galleryImages.length;
  const isOpen = activeIndex !== null;

  function openGallery(index: number) {
    setActiveIndex(index);
    dialogRef.current?.showModal();
  }

  function closeGallery() {
    dialogRef.current?.close();
    setActiveIndex(null);
  }

  function nextImage() {
    setActiveIndex((previous) =>
      previous === null
        ? null
        : (previous + 1) % totalImages
    );
  }

  function previousImage() {
    setActiveIndex((previous) =>
      previous === null
        ? null
        : (previous - 1 + totalImages) % totalImages
    );
  }

  // Lock background scrolling while the gallery is open.
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <section
      id="gallery"
      className="bg-[#2f2927] px-6 py-24 text-[#f8f3f0] md:py-32 lg:px-12"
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
          <p className="mb-6 text-[10px] font-medium uppercase tracking-[0.3em] opacity-60">
            Moments We Cherish
          </p>

          <h2 className="font-serif text-5xl font-light leading-tight md:text-7xl lg:text-8xl">
            Real love.
            <span className="block italic">
              Beautiful memories.
            </span>
          </h2>

          <div className="mx-auto my-8 h-px w-16 bg-[#f8f3f0]/30" />

          <p className="mx-auto max-w-xl text-sm leading-8 opacity-70">
            A glimpse into the beautiful celebrations
            we have had the privilege of bringing to life.
          </p>
        </motion.div>

        {/* Editorial gallery grid */}
        <div className="grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[240px] md:auto-rows-[260px] md:grid-cols-3 md:gap-4 lg:auto-rows-[320px]">
          {galleryImages.map((image, index) => (
            <motion.button
              key={image.id}
              type="button"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: reduceMotion ? 0 : 0.8,
                delay: reduceMotion ? 0 : index * 0.08,
              }}
              onClick={() => openGallery(index)}
              aria-label={`View ${image.alt}`}
              className={`group relative overflow-hidden bg-[#f8f3f0]/10 ${image.layout}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 50vw, 66vw"
                className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
              />

              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/25">
                <Maximize2
                  size={24}
                  strokeWidth={1.5}
                  className="opacity-0 transition-opacity group-hover:opacity-100"
                />
              </div>
            </motion.button>
          ))}
        </div>

        <p className="mt-12 text-center font-serif text-3xl italic opacity-80">
          Every celebration tells a different story.
        </p>
      </div>

      {/* Full-screen lightbox */}
      <dialog
        ref={dialogRef}
        aria-label="Wedding photograph gallery"
        onClose={() => setActiveIndex(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            nextImage();
          }

          if (event.key === "ArrowLeft") {
            event.preventDefault();
            previousImage();
          }
        }}
        className="fixed inset-0 m-0 h-[100dvh] max-h-none w-screen max-w-none overflow-hidden bg-[#2f2927] p-0 text-[#f8f3f0] backdrop:bg-black/90"
      >
        {activeIndex !== null && (
          <div className="relative flex h-full w-full items-center justify-center">
            {/* Close button */}
            <button
              type="button"
              onClick={closeGallery}
              aria-label="Close gallery"
              className="absolute right-4 top-4 z-30 rounded-full bg-black/30 p-3 transition-colors hover:bg-black/60 md:right-8 md:top-8"
            >
              <X size={26} strokeWidth={1.5} />
            </button>

            {/* Previous image */}
            <button
              type="button"
              onClick={previousImage}
              aria-label="Previous photograph"
              className="absolute left-2 z-30 rounded-full bg-black/30 p-3 hover:bg-black/60 md:left-8"
            >
              <ChevronLeft size={28} />
            </button>

            {/* Active photograph */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.2,
                }}
                className="relative h-[80dvh] w-[85vw]"
              >
                <Image
                  src={galleryImages[activeIndex].src}
                  alt={galleryImages[activeIndex].alt}
                  fill
                  sizes="85vw"
                  className="object-contain"
                />
              </motion.div>
            </AnimatePresence>

            {/* Next image */}
            <button
              type="button"
              onClick={nextImage}
              aria-label="Next photograph"
              className="absolute right-2 z-30 rounded-full bg-black/30 p-3 hover:bg-black/60 md:right-8"
            >
              <ChevronRight size={28} />
            </button>

            {/* Image counter */}
            <div
              aria-live="polite"
              className="absolute bottom-6 text-xs tracking-[0.3em]"
            >
              {activeIndex + 1} / {totalImages}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
