
"use client";

import Image from "next/image";
import { MessageCircle, ArrowUpRight } from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  siteConfig,
  getWhatsAppUrl,
} from "@/data/site";

export default function Contact() {
  const reduceMotion = useReducedMotion();

  const whatsappUrl = getWhatsAppUrl(
    "Hello Chathu Wedding Planners! I have gone through your wedding planning price guide and would love to discuss my wedding requirements with you."
  );

  return (
    <section
      id="contact"
      className="relative flex min-h-[650px] items-center justify-center overflow-hidden bg-[#2f2927] px-6 py-24 text-[#f8f3f0] md:min-h-[750px]"
    >
      {/* Background photograph */}
      <Image
        src="/images/weddings/contact.png"
        alt="A beautiful wedding celebration"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Background overlay */}
      <div className="absolute inset-0 bg-[#2f2927]/65" />

      <div className="absolute inset-0 bg-gradient-to-t from-[#2f2927]/80 to-transparent" />

      {/* Decorative border */}
      <div className="pointer-events-none absolute inset-5 border border-[#f8f3f0]/25 md:inset-10" />

      {/* Contact content */}
      <motion.div
        initial={{
          opacity: 0,
          y: reduceMotion ? 0 : 30,
        }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: reduceMotion ? 0 : 0.9,
        }}
        className="relative z-10 mx-auto max-w-5xl text-center"
      >
        <p className="mb-8 text-[10px] font-medium uppercase tracking-[0.3em]">
          Your Forever Begins Here
        </p>

        <h2 className="font-serif text-5xl font-light leading-tight md:text-7xl lg:text-8xl">
          Let&apos;s create something
          <span className="block italic">
            unforgettable.
          </span>
        </h2>

        <div className="mx-auto my-8 h-px w-16 bg-[#f8f3f0]/50" />

        <p className="mx-auto max-w-xl text-sm leading-8 text-[#f8f3f0]/85">
          Your dream wedding begins with a conversation.
          We would love to hear your story and be a part
          of your beautiful journey.
        </p>

        {/* WhatsApp button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="luxury-button mt-10 inline-flex items-center justify-center gap-3 border border-[#f8f3f0] bg-[#f8f3f0] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#2f2927] transition-colors duration-300 hover:bg-transparent hover:text-[#f8f3f0] md:px-9"
        >
          <MessageCircle
            size={19}
            strokeWidth={1.5}
            className="shrink-0"
          />

          Let&apos;s Talk About Your Wedding

          <ArrowUpRight
            size={15}
            className="shrink-0"
          />
        </a>

        {/* Contact number */}
        <a
          href={`tel:${siteConfig.whatsappNumber.startsWith("94") ? "+" : ""}${siteConfig.whatsappNumber}`}
          className="mt-7 block text-sm tracking-[0.15em] transition-opacity hover:opacity-60"
        >
          {siteConfig.phone}
        </a>

        <p className="mt-12 font-serif text-4xl italic">
          With love, Chathu
        </p>
      </motion.div>
    </section>
  );
}
