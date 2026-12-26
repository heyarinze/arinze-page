"use client";

import { useEffect, useRef, useState } from "react";
import { SectionHeader } from "./Glyph";
import shelfData from "@/data/shelf.json";

export default function Essays() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="max-w-5xl mx-auto px-6">
      <SectionHeader title="My Writing" glyph="▲" id="thoughts" description="Some ideas and experiences I made time to flesh out" />

      <div className="carousel-fade flex gap-5 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-6 -mx-6 px-6">
        {shelfData.published.map((item, i) => (
          <div
            key={item.title}
            className={`snap-start shrink-0 w-[260px] ${visible ? "card-enter" : "opacity-0"}`}
            style={{ animationDelay: `${i * 90}ms` }}
          >
            <div className="card-bob" style={{ animationDelay: `${700 + i * 90}ms` }}>
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-[170px] flex-col px-6 py-5 rounded-lg transition-all duration-200
                  bg-white/[0.35] backdrop-blur-[8px]
                  border border-white/50
                  shadow-[0_1px_8px_rgba(0,0,0,0.04),inset_0_1px_0_rgba(255,255,255,0.6)]
                  hover:bg-white/[0.5] hover:border-white/70
                  hover:shadow-[0_8px_28px_rgba(0,0,0,0.10),inset_0_1px_0_rgba(255,255,255,0.8)]
                  hover:-translate-y-1"
                style={{ transform: `rotate(${i % 2 === 0 ? "-0.5" : "0.4"}deg)` }}
              >
                <span className="text-[0.6rem] uppercase tracking-[0.15em] text-gold font-medium mb-2">
                  {item.type}
                </span>
                <h3 className="text-sm font-medium text-ink leading-snug group-hover:text-gold transition-colors line-clamp-3">
                  {item.title}
                </h3>
                <span className="mt-auto inline-block text-xs text-ink-light/40 group-hover:text-gold group-hover:translate-x-1 transition-all">
                  Read →
                </span>
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Newsletter card */}
      <div className="mt-14 flex justify-center">
        <div
          className="relative w-full max-w-xl border-2 border-ink px-6 py-9 sm:px-10 text-center text-ink shadow-[6px_6px_0_var(--color-ink)]"
          style={{
            background: "linear-gradient(160deg, #F2C14E 0%, #EF8E45 55%, #E8573A 100%)",
            transform: "rotate(-0.6deg)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://substackcdn.com/image/fetch/$s_!K4oA!,w_170,c_limit,f_auto,q_auto:best,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc6af6c5c-d582-4069-901d-99d22b74f35a_1280x1280.png"
            alt="Arinze's Notes logo"
            width={60}
            height={60}
            className="mx-auto rounded-xl border-2 border-ink"
          />
          <h3 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            Arinze&apos;s Notes
          </h3>
          <p className="mt-3 mx-auto max-w-sm text-base leading-relaxed text-balance">
            On adulting in the age of AI, modern loneliness, and late-stage capitalism
          </p>
          <a
            href="https://heyarinze.substack.com/subscribe"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block bg-ink px-8 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-cream transition-transform hover:-translate-y-0.5"
          >
            Subscribe →
          </a>
          <p className="mt-4 text-xs font-medium">Join 1,000+ subscribers</p>
        </div>
      </div>
    </section>
  );
}
