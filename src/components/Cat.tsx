"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const FUR = "#161616";
const FAR_FUR = "#2c2c2c";
const GOLD = "#F5B80C";

const ASKS = [
  "pet me?",
  "mrrp. pets, please",
  "you may pet me now",
  "less reading, more petting",
  "one head scratch?",
  "i know you see me",
];
const THANKS = ["purrrr", "acceptable.", "again.", "prrrrrrp", "you may stay"];

const FIRST_ASK = 8_000;
const ASK_FOR = 6_000;
const REST = 20_000;
const WALK_SPEED = 85; // pixels a second
const STROKE_TO_PET = 220; // pixels of mouse rubbing that count as a pet

/** Open gold eyes; when she's petted they close into happy curves. */
function Eyes({ left, right, y, happy }: { left: number; right: number; y: number; happy: boolean }) {
  if (happy) {
    return (
      <path
        d={`M${left - 6} ${y + 1}q6 -6 12 0M${right - 6} ${y + 1}q6 -6 12 0`}
        stroke={GOLD}
        strokeWidth="1.6"
      />
    );
  }
  return (
    <g className="cat-blink">
      <path
        d={`M${left - 8} ${y}c3 -7.5 11 -6.5 15 2c-5 5 -12 4 -15 -2ZM${right + 8} ${y}c-3 -7.5 -11 -6.5 -15 2c5 5 12 4 15 -2Z`}
        fill={GOLD}
      />
      <g className="cat-look">
        <ellipse cx={left} cy={y - 0.2} rx="1.9" ry="4.8" fill="#111" />
        <ellipse cx={right} cy={y - 0.2} rx="1.9" ry="4.8" fill="#111" />
        <circle cx={left + 1.4} cy={y - 2.4} r="0.9" fill="#fff" />
        <circle cx={right + 1.4} cy={y - 2.4} r="0.9" fill="#fff" />
      </g>
    </g>
  );
}

function SittingCat({ happy }: { happy: boolean }) {
  return (
    <svg viewBox="0 0 130 152" className="block w-16 md:w-24" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 148l5-7M30 149l5-7M38 150l5-7M46 150l5-7M54 150l5-7M62 150l5-7M70 150l5-7M78 150l5-7M86 149l5-7M94 148l5-7" stroke="#1a1a1a" opacity="0.45" />
      <g className="cat-solid">
        <path className="cat-tail" d="M84 133C104 140 119 130 115 113C112 102 118 95 123 101" stroke={FUR} strokeWidth="7.5" />
        <path d="M47 50C46 66 36 78 33 98C30 118 34 132 37 139C38 142 42 143 46 143H84C96 142 98 114 90 98C83 82 74 68 73 50Z" fill={FUR} />
        <path d="M42 145C36 145 36 137 43 137H54C60 138 60 145 55 145ZM64 145C59 145 59 138 65 137H76C83 137 83 145 77 145Z" fill={FUR} stroke="#f0eee6" strokeOpacity="0.45" strokeWidth="0.8" />
        <path d="M59.5 103C59 116 59 126 59 136M82 106C74 110 71 124 75 133M52 70l-4 7M57 72l-3 7M63 73l-1 6M69 72l2 6M40 100l-2 9M44 104l-2 9M86 100l3 8M54 62C58 65 63 65 67 62" stroke="#f0eee6" strokeWidth="0.9" opacity="0.5" />
        <path d="M39 40C37 32 39 26 41 23L39 4L54 16C58 15 62 15 66 16L81 4L79 23C81 26 83 32 81 40C80 52 70 60 60 60C50 60 40 52 39 40Z" fill={FUR} />
        <path d="M43 11L44 21L51 17ZM77 11L76 21L69 17Z" fill="#5b4038" />
      </g>
      {/* A second, looser pen line */}
      <path d="M38 41C36 32 38 27 40 23L37 3L54 15M66 15L83 3L80 24C82 28 84 33 82 42M31 98C28 118 32 131 34 140M92 97C99 112 100 134 90 143" stroke="#1a1a1a" strokeWidth="0.8" />
      <Eyes left={50} right={70} y={38} happy={happy} />
      <path d="M58 47.5H62L60 50Z" fill="#a8776b" />
      <path d="M60 50C60 53 56 54 54.5 52M60 50C60 53 64 54 65.5 52" stroke="#f0eee6" strokeWidth="0.8" opacity="0.6" />
      <path d="M45 49L26 46M45 51.5L27 54M75 49L94 46M75 51.5L93 54" stroke="#1a1a1a" strokeWidth="0.8" />
    </svg>
  );
}

function Leg({ x, y, far, step }: { x: number; y: number; far?: boolean; step: 1 | 2 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        className={`cat-leg cat-leg-${step}`}
        d="M-8 -8C-8 10 -3.5 20 -3.5 42L-7.5 45.5C-9 48 -7 49 -5 49H1.5C3.5 49 3.5 47 3.2 45C3.5 26 8 12 8 -8Z"
        fill={far ? FAR_FUR : FUR}
      />
    </g>
  );
}

function WalkingCat({ happy }: { happy: boolean }) {
  return (
    <svg viewBox="0 0 176 124" className="block w-24 md:w-36" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M46 123l4-4M62 123l4-4M78 123l4-4M94 123l4-4M110 123l4-4M126 123l4-4M142 123l4-4" stroke="#1a1a1a" opacity="0.35" />
      <g className="cat-solid cat-stride">
        <Leg x={68} y={70} step={2} far />
        <Leg x={126} y={70} step={1} far />
        <path className="cat-tail" d="M140 54C156 50 163 34 157 18C154 8 161 2 167 7" stroke={FUR} strokeWidth="7" />
        <Leg x={56} y={70} step={1} />
        <Leg x={138} y={70} step={2} />
        <path d="M34 40C46 36 56 42 70 47C92 53 112 43 130 46C146 48 152 62 146 74C138 80 126 73 114 69C100 72 88 74 74 77C58 82 48 76 40 60Z" fill={FUR} />
        <path d="M78 55l-4 7M86 57l-4 7M94 56l-4 7M126 55l4 7M118 55l3 7M56 58C52 64 52 70 55 76" stroke="#f0eee6" strokeWidth="0.9" opacity="0.5" />
        <path d="M12 38C10 30 12 25 14 22L12 5L26 15C30 14 33 14 36 15L49 4L48 22C51 28 51 34 50 38C48 49 40 55 31 55C21 55 14 48 12 38Z" fill={FUR} />
        <path d="M16 12L17 20L23 16ZM45 11L45 20L39 16Z" fill="#5b4038" />
        <path d="M50 38C48 49 40 55 31 55" stroke="#f0eee6" strokeWidth="0.8" opacity="0.4" />
        <Eyes left={21} right={41} y={36} happy={happy} />
        <path d="M29 45H33L31 47.5Z" fill="#a8776b" />
        <path d="M17 46L2 44M17 48.5L3 51" stroke="#1a1a1a" strokeWidth="0.8" />
      </g>
    </svg>
  );
}

/** Sits in the corner blinking, asks for pets, and now and then struts across the page and back. */
export default function Cat() {
  const catRef = useRef<HTMLButtonElement>(null);
  const walkRef = useRef<Animation | null>(null);
  const strokeRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const [walking, setWalking] = useState<"left" | "right" | null>(null);
  const [asking, setAsking] = useState<string | null>(null);
  const [thanks, setThanks] = useState<string | null>(null);
  const [pets, setPets] = useState(0);

  const pet = useCallback(() => {
    strokeRef.current = 0;
    setAsking(null);
    setThanks(THANKS[Math.floor(Math.random() * THANKS.length)]);
    setPets((n) => n + 1);
    walkRef.current?.pause();
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setThanks(null);
      strokeRef.current = 0;
      walkRef.current?.play();
    }, 2600);
  }, []);

  // Her day: ask, rest, strut, rest, repeat
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let gone = false;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wait = (ms: number) => new Promise<void>((done) => (timer = setTimeout(done, ms)));

    const walk = async (facing: "left" | "right", from: number, to: number) => {
      const cat = catRef.current;
      if (!cat || gone) return;
      setWalking(facing);
      const step = cat.animate([{ translate: `${from}px 0` }, { translate: `${to}px 0` }], {
        duration: (Math.abs(to - from) / WALK_SPEED) * 1000,
        fill: "forwards",
      });
      walkRef.current = step;
      await step.finished.catch(() => {});
    };

    const strut = async () => {
      const far = -(document.documentElement.clientWidth - (catRef.current?.offsetWidth ?? 0) * 1.5 - 24);
      if (far > -80) return;
      await walk("left", 0, far);
      await walk("right", far, 0);
      if (gone) return;
      walkRef.current?.cancel();
      walkRef.current = null;
      setWalking(null);
    };

    const live = async () => {
      await wait(FIRST_ASK);
      for (let day = 0; !gone; day++) {
        setAsking(ASKS[day % ASKS.length]);
        await wait(ASK_FOR);
        setAsking(null);
        await wait(REST);
        if (!calm.matches && !document.hidden) await strut();
        await wait(REST);
      }
    };
    live();

    return () => {
      gone = true;
      clearTimeout(timer);
      clearTimeout(timerRef.current);
      walkRef.current?.cancel();
    };
  }, []);

  // Her pupils follow the pointer
  useEffect(() => {
    const look = (e: PointerEvent) => {
      const cat = catRef.current;
      if (!cat) return;
      const box = cat.getBoundingClientRect();
      const x = e.clientX - (box.left + box.width / 2);
      const y = e.clientY - (box.top + box.height / 4);
      const far = Math.max(Math.hypot(x, y), 120);
      cat.style.setProperty("--look-x", `${((x / far) * 2.6).toFixed(2)}px`);
      cat.style.setProperty("--look-y", `${((y / far) * 1.4).toFixed(2)}px`);
    };
    window.addEventListener("pointermove", look, { passive: true });
    return () => window.removeEventListener("pointermove", look);
  }, []);

  const words = thanks ?? asking;
  const happy = thanks !== null;

  return (
    <button
      ref={catRef}
      type="button"
      aria-label="Pet the cat"
      onClick={pet}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || happy) return;
        strokeRef.current += Math.abs(e.movementX) + Math.abs(e.movementY);
        if (strokeRef.current > STROKE_TO_PET) pet();
      }}
      onPointerLeave={() => (strokeRef.current = 0)}
      className="cat pointer-events-none fixed bottom-1 right-2 z-40 md:right-4"
    >
      {words && (
        <span
          aria-hidden="true"
          className={`sketch sketch-sm cat-says absolute bottom-full mb-2 whitespace-nowrap bg-paper px-3 py-1 font-cursive text-xl font-bold leading-tight text-ink ${
            walking ? "left-0" : "right-0"
          }`}
        >
          {words}
        </span>
      )}

      {happy && (
        <span key={pets} aria-hidden="true" className="absolute left-1/3 top-0 text-coral">
          <span className="cat-heart">♥</span>
          <span className="cat-heart">♥</span>
          <span className="cat-heart">♥</span>
        </span>
      )}

      <span className={`block ${walking === "right" ? "-scale-x-100" : ""}`}>
        {walking ? <WalkingCat happy={happy} /> : <SittingCat happy={happy} />}
      </span>
    </button>
  );
}
