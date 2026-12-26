"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * A sideways-scrolling row, with hand-drawn tabs at its edges while there's more to see.
 * Children marked `data-card` slide their `.card-in` content in when they first appear.
 */
export default function SwipeRow({
  label,
  className = "",
  tabPosition = "top-1/2",
  children,
}: {
  /** What the row holds, for the tabs' screen reader names. */
  label: string;
  className?: string;
  /** Tailwind `top-*` class for the middle of the cards. */
  tabPosition?: string;
  children: ReactNode;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState({ left: false, right: true });

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;

    const update = () => {
      const left = row.scrollLeft > 8;
      const right = row.scrollLeft < row.scrollWidth - row.clientWidth - 8;
      setMore((prev) => (prev.left === left && prev.right === right ? prev : { left, right }));
    };

    const resize = new ResizeObserver(update);
    resize.observe(row);
    row.addEventListener("scroll", update, { passive: true });
    return () => {
      resize.disconnect();
      row.removeEventListener("scroll", update);
    };
  }, []);

  // Deal each card in the first time it comes into view, down the page or along the row
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const seen = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }, i) => {
            const card = target as HTMLElement;
            card.style.setProperty("--deal", `${i * 90}ms`);
            card.dataset.in = "";
            seen.unobserve(card);
          });
      },
      { threshold: 0.2 }
    );
    row.querySelectorAll("[data-card]").forEach((card) => seen.observe(card));
    return () => seen.disconnect();
  }, []);

  const slide = (direction: 1 | -1) => {
    const row = rowRef.current;
    if (!row) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollBy({ left: direction * row.clientWidth * 0.7, behavior: calm ? "auto" : "smooth" });
  };

  const tab = `absolute z-30 ${tabPosition} -translate-y-1/2 cursor-pointer transition-[opacity,visibility] duration-300`;
  const box = "sketch sketch-sm flex min-h-11 flex-col items-center justify-center bg-paper py-1 text-ink transition-colors hover:text-coral";

  return (
    <div className="relative -mx-6">
      <div ref={rowRef} className={`carousel-fade overflow-x-auto snap-x snap-mandatory scroll-px-6 scrollbar-hide px-6 ${className}`}>
        {children}
      </div>

      <button
        type="button"
        onClick={() => slide(-1)}
        aria-label={`Back through ${label}`}
        className={`${tab} left-2 xl:-left-8 ${more.left ? "" : "invisible opacity-0"}`}
      >
        <span className={`${box} w-9`}>
          <span className="text-lg leading-none">←</span>
        </span>
      </button>

      <button
        type="button"
        onClick={() => slide(1)}
        aria-label={`More ${label}`}
        className={`${tab} right-2 xl:-right-11 ${more.right ? "" : "invisible opacity-0"}`}
      >
        <span className={`${box} ${more.left ? "w-9" : "w-12"}`}>
          {!more.left && <span className="font-cursive text-lg font-bold leading-none">swipe</span>}
          <span className="swipe-nudge text-lg leading-none text-coral">→</span>
        </span>
      </button>
    </div>
  );
}
