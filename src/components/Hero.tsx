"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import aboutData from "@/data/about.json";
import { Glyph } from "./Glyph";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/arinzeobiezue" },
  { label: "Substack", href: "https://heyarinze.substack.com" },
  { label: "X", href: "https://www.x.com/heyarinze" },
  { label: "Threads", href: "https://www.threads.com/@heyarinze" },
  { label: "TikTok", href: "https://www.tiktok.com/@helloarinze" },
];

const roleWords = [
  { text: "writer", color: "text-blue" },
  { text: "designer", color: "text-coral" },
  { text: "builder", color: "text-gold" },
];

function FlashingWords() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % roleWords.length);
    }, 600);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {roleWords.map((word, i) => (
        <span key={word.text}>
          {i > 0 && ", "}
          <span
            className={`font-bold transition-colors duration-200 ${
              i === activeIndex ? word.color : "text-ink"
            }`}
          >
            {word.text}
          </span>
        </span>
      ))}
    </>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-[85vh] flex flex-col justify-center max-w-5xl mx-auto px-6 pt-24"
    >
      <div className="flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-8 lg:gap-14">
        {/* Scattered decorative glyphs */}
        <div className="relative min-w-0 md:flex-1">
          <span className="absolute -top-8 -left-2 text-gold/30 text-2xl glyph select-none hidden sm:block">
            ✦
          </span>
          <span className="absolute top-2 -right-4 text-blue/20 text-lg glyph select-none hidden sm:block">
            ⬡
          </span>

          {/* Name — levitating above the rest */}
          <h1 className="font-display text-5xl sm:text-7xl font-extrabold tracking-tight text-ink leading-[1.1] animate-float">
            Arinze
            <br />
            Obiezue
            <span className="inline-block text-coral ml-2">
              <Glyph symbol="◆" className="text-2xl sm:text-3xl" />
            </span>
          </h1>

          {/* Tagline */}
          <p className="mt-6 text-sm sm:text-base text-ink-light tracking-wide max-w-lg">
            <span className="text-coral glyph mr-1">▲</span>
            <FlashingWords />
          </p>

          {/* Social icons */}
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-widest text-ink-light/50 hover:text-coral transition-colors"
              >
                {s.label} <span className="text-[10px]">→</span>
              </a>
            ))}
          </div>

          {/* Intro paragraph */}
          <div className="mt-8 max-w-xl relative">
            <span className="margin-note hidden xl:block">welcome</span>
            <p className="text-sm leading-relaxed text-ink-light">
              Welcome to my digital living room. This is where I share some of
              what I&apos;m building, reading, listening to, and thinking about.
              Pull up a chair — look around. Everything here, like me, is a work
              in progress. Views are mine.
            </p>
          </div>

          {/* Scroll hint */}
          <div className="mt-16 flex items-center gap-2 text-ink-light/40">
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <span className="text-sm animate-bounce">↓</span>
          </div>
        </div>

        {/* Sketch portrait */}
        <div className="animate-float relative shrink-0 w-44 h-[14.7rem] md:w-72 md:h-96 lg:w-[22rem] lg:h-[29.4rem]">
          <Image
            src={aboutData.photo}
            alt="Sketch portrait of Arinze Obiezue"
            fill
            priority
            className="object-contain"
            sizes="(min-width: 1024px) 352px, (min-width: 768px) 288px, 176px"
          />
        </div>
      </div>
    </section>
  );
}
