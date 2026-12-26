"use client";

import Image from "next/image";
import { useState } from "react";
import SideNav, { useSectionSpy } from "./SideNav";

const links = [
  { label: "Home", href: "#home", glyph: "◎", hoverColor: "hover:text-[#E8573A]" },
  { label: "About", href: "#about", glyph: "△", hoverColor: "hover:text-[#E8A117]" },
  { label: "Writing", href: "#thoughts", glyph: "▲", hoverColor: "hover:text-[#2EA043]" },
  { label: "Path", href: "#career", glyph: "❖", hoverColor: "hover:text-[#0F766E]" },
  { label: "Creations", href: "#work", glyph: "◆", hoverColor: "hover:text-[#D4A017]" },
  { label: "Extracurriculars", href: "#extracurriculars", glyph: "⬡", hoverColor: "hover:text-[#2563EB]" },
  { label: "Shelf", href: "#shelf", glyph: "✦", hoverColor: "hover:text-[#7C3AED]" },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const { scrolled, active } = useSectionSpy();

  return (
    <>
      <SideNav visible={scrolled} active={active} />
      {/* Top bar: always on phones; from md up it hands over to SideNav once you scroll */}
      <nav
        aria-label="Main"
        className={`fixed top-0 left-0 right-0 z-50 bg-cream/80 backdrop-blur-sm md:pl-12 xl:pl-0 transition-[transform,visibility] duration-300 motion-reduce:transition-none ${
          scrolled ? "md:-translate-y-full md:invisible" : ""
        }`}
      >
        <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
          <a
            href="#home"
            className="flex items-center hover:opacity-80 transition-opacity"
          >
            <Image
              id="nav-logo"
              src="/favicon.ico"
              alt="A.O."
              width={28}
              height={28}
              className="rounded-sm"
            />
          </a>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-3 min-[840px]:gap-5 lg:gap-6">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`group flex items-center gap-1.5 text-xs uppercase tracking-widest text-ink-light ${link.hoverColor} transition-colors`}
              >
                <span className="glyph text-[10px] opacity-40 group-hover:opacity-100 transition-opacity">
                  {link.glyph}
                </span>
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-ink p-1"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <span className="text-lg">{open ? "✕" : "☰"}</span>
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden bg-cream/95 backdrop-blur-sm px-6 pb-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block py-2 text-sm uppercase tracking-widest text-ink-light ${link.hoverColor} transition-colors`}
              >
                <span className="glyph text-xs mr-2 opacity-40">
                  {link.glyph}
                </span>
                {link.label}
              </a>
            ))}
          </div>
        )}
        <div className="sketch-line absolute inset-x-0 -bottom-[3px] opacity-40" aria-hidden="true" />
      </nav>
    </>
  );
}
