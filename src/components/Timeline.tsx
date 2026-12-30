"use client";

import { useState } from "react";
import { SectionHeader } from "./Glyph";
import SwipeRow from "./SwipeRow";

const places = [
  { city: "Oakland", country: "USA", years: "2026–present", isCurrent: true, rotation: "1.2deg" },
  { city: "Stanford", country: "USA", years: "2024–2026", rotation: "-0.8deg" },
  { city: "Lagos", country: "Nigeria", years: "2024", rotation: "0.5deg" },
  { city: "Nairobi", country: "Kenya", years: "2022–2024", rotation: "-1deg" },
  { city: "Accra", country: "Ghana", years: "2021–2022", rotation: "1.5deg" },
  { city: "London", country: "UK", years: "2020–2021", rotation: "-0.5deg" },
  { city: "Enugu", country: "Nigeria", years: "2020", rotation: "0.8deg" },
  { city: "Grand Baie", country: "Mauritius", years: "2016–2020", rotation: "1deg" },
  { city: "Aba", country: "Nigeria", years: "1998–2015", rotation: "-1.5deg" },
];

/** Where they live now: a map pin standing on the line, sending out a double beep. */
function GpsPin() {
  return (
    <svg className="gps absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 overflow-visible" viewBox="-32 -32 64 64" aria-hidden="true">
      <circle className="gps-ring fill-none stroke-coral" r="21" strokeWidth="2" />
      <circle className="gps-ring gps-ring-2 fill-none stroke-coral" r="21" strokeWidth="2" />
      <path
        className="fill-coral stroke-ink"
        d="M0 1C-2.600-5.200-9.200-9.600-9-17.200-8.800-22.600-4.800-26.200.2-26.100 5.400-26 9.200-22.200 9.100-17 9-9.600 2.400-5 0 1Z"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle className="gps-light fill-cream stroke-ink" cy="-17" r="3.4" strokeWidth="1.3" />
    </svg>
  );
}

function CompassRing() {
  return (
    <svg
      className="absolute -inset-3.5 pointer-events-none"
      viewBox="0 0 48 48"
    >
      {/* Outer ring */}
      <circle cx="24" cy="24" r="20" fill="none" stroke="var(--color-ink)" strokeWidth="0.5" opacity="0.2" />
      {/* Inner ring */}
      <circle cx="24" cy="24" r="16" fill="none" stroke="var(--color-ink)" strokeWidth="0.3" opacity="0.1" />
      {/* Cardinal ticks — N */}
      <line x1="24" y1="4" x2="24" y2="8" stroke="var(--color-ink)" strokeWidth="0.6" opacity="0.3" />
      {/* S */}
      <line x1="24" y1="40" x2="24" y2="44" stroke="var(--color-ink)" strokeWidth="0.6" opacity="0.3" />
      {/* E */}
      <line x1="40" y1="24" x2="44" y2="24" stroke="var(--color-ink)" strokeWidth="0.6" opacity="0.3" />
      {/* W */}
      <line x1="4" y1="24" x2="8" y2="24" stroke="var(--color-ink)" strokeWidth="0.6" opacity="0.3" />
      {/* Ordinal ticks — NE */}
      <line x1="37.3" y1="10.7" x2="39.1" y2="8.9" stroke="var(--color-ink)" strokeWidth="0.4" opacity="0.15" />
      {/* SE */}
      <line x1="37.3" y1="37.3" x2="39.1" y2="39.1" stroke="var(--color-ink)" strokeWidth="0.4" opacity="0.15" />
      {/* SW */}
      <line x1="10.7" y1="37.3" x2="8.9" y2="39.1" stroke="var(--color-ink)" strokeWidth="0.4" opacity="0.15" />
      {/* NW */}
      <line x1="10.7" y1="10.7" x2="8.9" y2="8.9" stroke="var(--color-ink)" strokeWidth="0.4" opacity="0.15" />
      {/* N label */}
      <text x="24" y="3" textAnchor="middle" fontSize="3" fill="var(--color-ink)" opacity="0.25" fontFamily="var(--font-mono)">N</text>
    </svg>
  );
}

function StanfordTree() {
  return (
    <svg
      viewBox="0 0 32 32"
      className="w-5 h-5 inline-block ml-1 -mt-0.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ filter: "grayscale(100%)", opacity: 0.5 }}
    >
      <line x1="16" y1="28" x2="16" y2="14" />
      <polygon points="16,4 8,14 24,14" fill="currentColor" fillOpacity="0.12" />
      <polygon points="16,8 10,16 22,16" fill="currentColor" fillOpacity="0.08" />
      <polygon points="16,2 6,16 26,16" fill="none" />
    </svg>
  );
}

export default function Timeline() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="max-w-6xl mx-auto px-6">
      <SectionHeader
        title="My Homes"
        glyph="◎"
        id="map"
        description="The places that raised me"
      />

      <div className="relative">
        {/* Postcard carousel */}
        <SwipeRow label="homes" className="-mt-4 pt-4 pb-7" tabPosition="top-[7.9rem]">
          <div className="relative flex w-max gap-6">
            {/* Pen line the dots sit on */}
            <div className="sketch-line absolute top-[15px] left-0 right-0 opacity-40" />
            {places.map((place, i) => {
              const isHovered = hoveredIndex === i;

              return (
                <div
                  key={place.city}
                  data-card
                  className="shrink-0 cursor-default snap-start"
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <div className="card-in relative flex flex-col items-center">
                    {/* Dot (or GPS pin) on the wire + compass ring on hover */}
                    <div className="relative z-10 mb-4 flex h-9 w-9 items-center justify-center">
                      {isHovered && <CompassRing />}
                      {place.isCurrent ? (
                        <GpsPin />
                      ) : (
                        <div
                          className={`rounded-full border-[1.5px] border-ink bg-cream transition-all duration-300 ${isHovered ? "w-[13px] h-[13px]" : "w-[9px] h-[9px]"}`}
                        />
                      )}
                    </div>

                    {/* Tape strip */}
                    <div className="relative">
                      <div
                        className="absolute -top-2 left-1/2 z-20 w-12 h-4 bg-cream/90 border border-ink/50 rounded-[2px_1px_3px_1px]"
                        style={{ transform: `translateX(-50%) rotate(${i % 2 === 0 ? 2 : -2}deg)` }}
                      />

                      {/* Postcard */}
                      <div
                        className={`sketch ${["", "sketch-2", "sketch-3"][i % 3]} sketch-shade w-[10.5rem] sm:w-[11rem] pt-6 pb-4 px-5 text-center transition-all duration-300 bg-paper`}
                        style={{ transform: `rotate(${place.rotation})${isHovered ? " scale(1.05)" : ""}` }}
                      >
                        {/* City name */}
                        <p className={`text-base font-display tracking-tight leading-tight transition-colors duration-200 relative z-10 ${
                          place.isCurrent ? "font-semibold text-ink" : isHovered ? "text-ink font-medium" : "text-ink-light"
                        }`}>
                          {place.city}
                          {place.city === "Stanford" && <StanfordTree />}
                        </p>

                        {/* Country */}
                        <p className={`text-[0.75rem] uppercase tracking-[0.15em] font-mono mt-1.5 transition-colors duration-200 ${
                          isHovered ? "text-soft" : "text-faint"
                        }`}>
                          {place.country}
                        </p>

                        <div className="mx-auto my-2 h-px w-8 bg-ink/20" />

                        {/* Years */}
                        <p className={`text-[0.7rem] uppercase tracking-[0.15em] font-mono whitespace-nowrap transition-colors duration-200 ${
                          isHovered ? "text-ink" : "text-soft"
                        }`}>
                          {place.years}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </SwipeRow>
      </div>
    </section>
  );
}
