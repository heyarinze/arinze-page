"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const sections = [
  { id: "about", label: "About", glyph: "△", color: "#E8A117" },
  { id: "thoughts", label: "Writing", glyph: "▲", color: "#2EA043" },
  { id: "map", label: "Homes", glyph: "◎", color: "#E8573A" },
  { id: "career", label: "Path", glyph: "❖", color: "#0F766E" },
  { id: "work", label: "Creations", glyph: "◆", color: "#D4A017" },
  { id: "extracurriculars", label: "Extracurriculars", glyph: "⬡", color: "#2563EB" },
  { id: "shelf", label: "Shelf", glyph: "✦", color: "#7C3AED" },
];

/** Tracks whether the page has been scrolled and which section is being read. */
export function useSectionSpy() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 80);

      // The current section is the last one whose heading has passed 40% of the screen
      const line = window.innerHeight * 0.4;
      let current = "home";
      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return { scrolled, active };
}

export default function SideNav({ visible, active }: { visible: boolean; active: string }) {
  return (
    <nav
      aria-label="Sections"
      className={`hidden md:flex fixed left-1.5 top-1/2 z-50 w-9 -translate-y-1/2 flex-col items-center gap-1 rounded-full border border-ink/10 bg-cream/90 py-2 backdrop-blur-sm transition-[translate,opacity,visibility] duration-300 motion-reduce:transition-none ${
        visible ? "translate-x-0 opacity-100" : "invisible -translate-x-16 opacity-0"
      }`}
    >
      <a href="#home" aria-label="Home" className="mb-1 block transition-opacity hover:opacity-80">
        <Image src="/favicon.ico" alt="" width={24} height={24} className="rounded-sm" />
      </a>

      {sections.map(({ id, label, glyph, color }) => {
        const isActive = id === active;
        return (
          <a
            key={id}
            href={`#${id}`}
            aria-label={label}
            aria-current={isActive ? "location" : undefined}
            className="group relative flex w-full flex-col items-center py-1.5"
            style={isActive ? { color } : undefined}
          >
            <span
              className={`glyph text-sm leading-none transition-opacity ${
                isActive ? "" : "text-ink opacity-45 group-hover:opacity-100"
              }`}
            >
              {glyph}
            </span>

            {isActive ? (
              <span className="mt-2 rotate-180 text-[0.65rem] font-semibold uppercase leading-none tracking-[0.15em] text-ink [writing-mode:vertical-rl]">
                {label}
              </span>
            ) : (
              <span className="pointer-events-none absolute left-full top-1/2 ml-2 -translate-y-1/2 whitespace-nowrap bg-ink px-2 py-1 text-[0.65rem] uppercase tracking-widest text-cream opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                {label}
              </span>
            )}
          </a>
        );
      })}
    </nav>
  );
}
