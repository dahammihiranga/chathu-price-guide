
"use client";

import { MessageCircle } from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import { getWhatsAppUrl } from "@/data/site";

export default function FloatingWhatsApp() {
  const reduceMotion = useReducedMotion();

  const whatsappUrl = getWhatsAppUrl(
    "Hello Chathu Wedding Planners! I would love to discuss my wedding requirements with you."
  );

  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: reduceMotion ? 1 : 0.8,
      }}
      animate={{
        opacity: 1,
        scale: 1,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.5,
        delay: reduceMotion ? 0 : 1.5,
      }}
      className="group fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-5 z-40 md:bottom-8 md:right-8"
    >
      <div className="pointer-events-none absolute right-full top-1/2 mr-4 hidden -translate-y-1/2 whitespace-nowrap border border-[#2f2927]/10 bg-[#f8f3f0] px-4 py-3 text-[11px] font-medium text-[#2f2927] opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 md:block">
        Let&apos;s talk about your wedding!
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Chathu Wedding Planners on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full border border-[#f8f3f0]/40 bg-[#2f2927] text-[#f8f3f0] shadow-xl transition-colors duration-300 hover:bg-[#f8f3f0] hover:text-[#2f2927] md:h-16 md:w-16"
      >
        <MessageCircle
          size={28}
          strokeWidth={1.5}
        />
      </a>
    </motion.div>
  );
}
