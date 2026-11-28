"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

import { useActiveSection } from "@/hooks/useActiveSection";
import { getWhatsAppUrl } from "@/data/site";
import Image from "next/image";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Packages", href: "#packages" },
  { name: "Special Services", href: "#services" },
  { name: "Gallery", href: "#gallery" },
  { name: "FAQs", href: "#faq" },
  { name: "Contact", href: "#contact" },
];

const sectionIds = navigation.map((item) => item.href.slice(1));

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const activeSection = useActiveSection(sectionIds);
  const reduceMotion = useReducedMotion();

  const whatsappUrl = getWhatsAppUrl(
    "Hello Chathu Wedding Planners! I would love to discuss my wedding requirements.",
  );

  // Close the mobile menu when Escape is pressed.
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Close the mobile menu when switching to desktop.
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1280px)");

    function handleResize() {
      if (mediaQuery.matches) {
        setMenuOpen(false);
      }
    }

    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#2f2927]/10 bg-[#f8f3f0] text-[#2f2927]">
      <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between gap-6 px-6 lg:px-10">
        {/* Brand logo */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center gap-3"
        >
          {/* Logo image */}
          <Image
            src="/images/branding/logo.png"
            alt=""
            width={60}
            height={60}
            className="h-10 w-10 object-contain sm:h-14 sm:w-14"
          />

          {/* Logo text */}
          <div className="flex flex-col items-start">
            <span className="font-logo block text-[36px] leading-none text-[#2f2927] sm:text-[42px]">
              Chathu
            </span>

            <span className="mt-2 block whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.32em] text-[#a6816b]">
              Wedding Planners
            </span>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Desktop navigation"
          className="hidden items-center gap-6 xl:flex"
        >
          {navigation.map((item) => {
            const isActive = activeSection === item.href.slice(1);

            return (
              <a
                key={item.name}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`elegant-link whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.12em] transition-colors ${
                  isActive
                    ? "text-[#2f2927] after:scale-x-100"
                    : "text-muted hover:text-[#2f2927]"
                }`}
              >
                {item.name}
              </a>
            );
          })}
        </nav>

        {/* Desktop contact button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="luxury-button hidden shrink-0 items-center gap-2 border border-[#2f2927] px-5 py-3 text-[10px] font-medium uppercase tracking-widest transition-colors hover:bg-[#2f2927] hover:text-[#f8f3f0] xl:inline-flex"
        >
          Get in Touch
          <ArrowUpRight size={14} />
        </a>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="relative z-20 flex h-11 w-11 shrink-0 items-center justify-center border border-[#2f2927]/20 xl:hidden"
        >
          {menuOpen ? (
            <X size={25} strokeWidth={1.5} />
          ) : (
            <Menu size={25} strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* Mobile navigation */}
      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : -10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: reduceMotion ? 0 : -10,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.25,
              ease: "easeInOut",
            }}
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-80px)] overflow-y-auto border-t border-[#2f2927]/10 bg-[#f8f3f0] px-6 pb-8 pt-4 shadow-xl xl:hidden"
          >
            {navigation.map((item) => {
              const isActive = activeSection === item.href.slice(1);

              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive ? "location" : undefined}
                  className={`flex min-h-14 items-center justify-between border-b border-[#2f2927]/10 py-4 font-serif text-2xl transition-colors ${
                    isActive
                      ? "font-semibold text-[#2f2927]"
                      : "text-muted hover:text-[#2f2927]"
                  }`}
                >
                  {item.name}

                  <ArrowUpRight size={17} strokeWidth={1.3} />
                </a>
              );
            })}

            {/* Mobile contact button */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="luxury-button mt-7 flex w-full items-center justify-center gap-3 bg-[#2f2927] px-6 py-4 text-[11px] font-medium uppercase tracking-widest text-[#f8f3f0]"
            >
              Get in Touch
              <ArrowUpRight size={16} />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
