
"use client";

import { useEffect, useState } from "react";

export function useActiveSection(sectionIds: string[]) {
  const [activeSection, setActiveSection] =
    useState("home");

  useEffect(() => {
    let frame = 0;

    function updateActiveSection() {
      const offset = 150;
      let currentSection = sectionIds[0] ?? "home";

      for (const id of sectionIds) {
        const element = document.getElementById(id);

        if (
          element &&
          element.getBoundingClientRect().top <= offset
        ) {
          currentSection = id;
        }
      }

      setActiveSection(currentSection);
    }

    function handleScroll() {
      window.cancelAnimationFrame(frame);

      frame = window.requestAnimationFrame(
        updateActiveSection
      );
    }

    updateActiveSection();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [sectionIds]);

  return activeSection;
}
