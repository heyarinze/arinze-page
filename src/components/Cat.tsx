"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const FUR = "#1b1613";
const FAR_FUR = "#332b27";
const WHITE = "#f8f5ed";
const EAR = "#7d5a50";
const NOSE = "#6a5d5a";
const GOLD = "#EDC143";

/** 0 content, 1 impatient, 2 irritated, 3 furious. She climbs one each time she's ignored. */
type Mood = 0 | 1 | 2 | 3;

const INTRO = ["hi, i'm Azula", "i'm Arinze's cat. you may admire me"];
const ASKS: Record<Mood, string[]> = {
  0: ["pet me?", "one head scratch?", "you may pet me now"],
  1: ["um. hello? pets?", "i said pet me", "still waiting..."],
  2: ["are you ignoring me?", "i can see you scrolling", "rude."],
  3: ["hisssss", "i'm telling Arinze", "this is MY living room"],
};
const THANKS = ["purrrr", "acceptable.", "again.", "prrrrrrp"];
const FORGIVEN = ["finally.", "...fine.", "forgiven."];

const INTRO_AT = 4_000;
const INTRO_FOR = 4_500;
const ASK_FOR = 6_000;
const REST = 12_000;
const CONTENT_FOR = 30_000; // how long a pet keeps her happy
const WALK_SPEED: Record<Mood, number> = { 0: 85, 1: 85, 2: 130, 3: 170 }; // pixels a second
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
        d={`M${left - 8} ${y}c2 -8.5 12 -8.5 15 1.5c-4 6.5 -12.5 5.5 -15 -1.5ZM${right + 8} ${y}c-2 -8.5 -12 -8.5 -15 1.5c4 6.5 12.5 5.5 15 -1.5Z`}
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

/** Heavy lids that tilt into a glare as she loses patience. */
function Lids({ left, right, y, mood }: { left: number; right: number; y: number; mood: Mood }) {
  if (mood === 0) return null;
  const [outer, inner] = { 1: [-2.5, -2.5], 2: [-4.5, -0.5], 3: [-6, 1] }[mood];
  return (
    <path
      d={`M${left - 9} ${y - 9}H${left + 8}V${y + inner}L${left - 9} ${y + outer}ZM${right + 9} ${y - 9}H${right - 8}V${y + inner}L${right + 9} ${y + outer}Z`}
      fill={FUR}
    />
  );
}

function Mouth({ x, y, mood }: { x: number; y: number; mood: Mood }) {
  if (mood === 3) {
    return (
      <g>
        <path d={`M${x - 5} ${y + 1}Q${x} ${y - 1} ${x + 5} ${y + 1}Q${x + 4} ${y + 7} ${x} ${y + 7}Q${x - 4} ${y + 7} ${x - 5} ${y + 1}Z`} fill="#a63a2c" />
        <path d={`M${x - 4} ${y + 0.8}l1 3l1 -3.3ZM${x + 4} ${y + 0.8}l-1 3l-1 -3.3Z`} fill="#fff" />
      </g>
    );
  }
  return (
    <path
      d={
        mood === 2
          ? `M${x} ${y}V${y + 1.5}M${x - 4.5} ${y + 4}Q${x} ${y} ${x + 4.5} ${y + 4}`
          : `M${x} ${y}C${x} ${y + 3} ${x - 4} ${y + 4} ${x - 5.5} ${y + 2}M${x} ${y}C${x} ${y + 3} ${x + 4} ${y + 4} ${x + 5.5} ${y + 2}`
      }
      stroke="#f0eee6"
      strokeWidth="0.8"
      opacity="0.6"
    />
  );
}

function SittingCat({ happy, mood }: { happy: boolean; mood: Mood }) {
  return (
    <svg viewBox="0 0 130 152" className="block w-16 overflow-visible md:w-24" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 148l5-7M30 149l5-7M38 150l5-7M46 150l5-7M54 150l5-7M62 150l5-7M70 150l5-7M78 150l5-7M86 149l5-7M94 148l5-7" stroke="var(--ink)" opacity="0.45" />
      <g className="cat-solid">
        <g className="cat-tail">
          <path d="M84 133C104 140 119 130 115 113C112 102 118 95 123 101" stroke="var(--chalk, transparent)" strokeWidth="9.5" />
          <path d="M84 133C104 140 119 130 115 113C112 102 118 95 123 101" stroke={FUR} strokeWidth="7.5" />
        </g>
        <path className="cat-fur" d="M47 50C46 66 36 78 33 98C30 118 34 132 37 139C38 142 42 143 46 143H84C96 142 98 114 90 98C83 82 74 68 73 50Z" fill={FUR} />
        <path className="cat-fur" d="M42 145C36 145 36 137 43 137H54C60 138 60 145 55 145ZM64 145C59 145 59 138 65 137H76C83 137 83 145 77 145Z" fill={FUR} stroke="#f0eee6" strokeOpacity="0.45" strokeWidth="0.8" />
        <path d="M59.5 103C59 116 59 126 59 136M82 106C74 110 71 124 75 133M47 74l-4 7M73 74l3 7M40 100l-2 9M44 104l-2 9M86 100l3 8" stroke="#f0eee6" strokeWidth="0.9" opacity="0.5" />
        <path d="M51 56C50 64 52 70 54 75L56 72L58 81L60.5 75L63 80L64.5 72L67 74C69 69 70 63 69 56Z" fill={WHITE} />
        <g className="cat-ear cat-ear-left" style={{ transformOrigin: "47px 24px" }}>
          <path className="cat-fur" d="M38 33C35 21 33 8 36 1C44 3 53 9 58 17Z" fill={FUR} />
          <path d="M39 7C38 13 40 20 43 25L53 17C49 12 44 8 39 7Z" fill={EAR} />
          <path d="M36 25C33 14 32 5 34 -1C41 0 49 5 55 11" stroke="var(--ink)" strokeWidth="0.8" />
        </g>
        <g className="cat-ear cat-ear-right" style={{ transformOrigin: "73px 24px" }}>
          <path className="cat-fur" d="M82 33C85 21 87 8 84 1C76 3 67 9 62 17Z" fill={FUR} />
          <path d="M81 7C82 13 80 20 77 25L67 17C71 12 76 8 81 7Z" fill={EAR} />
          <path d="M84 25C87 14 88 5 86 -1C79 0 71 5 65 11" stroke="var(--ink)" strokeWidth="0.8" />
        </g>
        <path className="cat-fur" d="M39 40C37 32 39 26 41 23C45 17 53 15 60 15C67 15 75 17 79 23C81 26 83 32 81 40C80 52 70 60 60 60C50 60 40 52 39 40Z" fill={FUR} />
      </g>
      {/* A second, looser pen line */}
      <path d="M38 41C36 32 38 27 40 23M80 24C82 28 84 33 82 42M31 98C28 118 32 131 34 140M92 97C99 112 100 134 90 143" stroke="var(--ink)" strokeWidth="0.8" />
      {mood === 3 && (
        <path className="cat-fur" d="M46 60L37 62L43 69L33 72L39 79L29 83L35.5 89L27 95L33 100ZM74 60L83 62L77 69L87 72L81 79L92 83L85 89L97 95L90 100Z" fill={FUR} />
      )}
      <Eyes left={50} right={70} y={38} happy={happy} />
      {!happy && <Lids left={50} right={70} y={38} mood={mood} />}
      <path d="M58 47.5H62L60 50Z" fill={NOSE} />
      <Mouth x={60} y={50} mood={mood} />
      <path d="M45 49L26 46M45 51.5L27 54M75 49L94 46M75 51.5L93 54" stroke="var(--ink)" strokeWidth="0.8" />
    </svg>
  );
}

function Leg({ x, y, far, step }: { x: number; y: number; far?: boolean; step: 1 | 2 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        className={`cat-fur cat-leg cat-leg-${step}`}
        d="M-8 -8C-8 10 -3.5 20 -3.5 42L-7.5 45.5C-9 48 -7 49 -5 49H1.5C3.5 49 3.5 47 3.2 45C3.5 26 8 12 8 -8Z"
        fill={far ? FAR_FUR : FUR}
      />
    </g>
  );
}

function WalkingCat({ happy, mood }: { happy: boolean; mood: Mood }) {
  return (
    <svg viewBox="0 0 176 124" className="block w-24 overflow-visible md:w-36" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M46 123l4-4M62 123l4-4M78 123l4-4M94 123l4-4M110 123l4-4M126 123l4-4M142 123l4-4" stroke="var(--ink)" opacity="0.35" />
      <g className="cat-solid cat-stride">
        <Leg x={68} y={70} step={2} far />
        <Leg x={126} y={70} step={1} far />
        <g className="cat-tail">
          <path d="M140 54C156 50 163 34 157 18C154 8 161 2 167 7" stroke="var(--chalk, transparent)" strokeWidth="9" />
          <path d="M140 54C156 50 163 34 157 18C154 8 161 2 167 7" stroke={FUR} strokeWidth="7" />
        </g>
        <Leg x={56} y={70} step={1} />
        <Leg x={138} y={70} step={2} />
        <path className="cat-fur" d="M34 40C46 36 56 42 70 47C92 53 112 43 130 46C146 48 152 62 146 74C138 80 126 73 114 69C100 72 88 74 74 77C58 82 48 76 40 60Z" fill={FUR} />
        <path d="M78 55l-4 7M86 57l-4 7M94 56l-4 7M126 55l4 7M118 55l3 7M56 58C52 64 52 70 55 76" stroke="#f0eee6" strokeWidth="0.9" opacity="0.5" />
        <path d="M38 52L42 60L43.5 58L47 66L48.5 62L52 67C53 60 52 54 48 48Z" fill={WHITE} />
        <path d="M80 77L83 70L87 72L90 65.5L94 68.5L98 63.5L102 66L106 62L113 69.5C102 72.5 90 75.5 80 77Z" fill={WHITE} />
        <path className="cat-fur" d="M35 48L40 60C42 65 44 69 47 73M72 78.5C86 77.5 101 73.5 115 69.5" stroke={FUR} strokeWidth="1.8" />
        <g className="cat-ear cat-ear-left" style={{ transformOrigin: "20px 23px" }}>
          <path className="cat-fur" d="M11 32C8 20 6 8 9 0C17 2 25 8 30 16Z" fill={FUR} />
          <path d="M12 6C11 12 13 19 16 24L25 16C21 11 17 7 12 6Z" fill={EAR} />
        </g>
        <g className="cat-ear cat-ear-right" style={{ transformOrigin: "42px 23px" }}>
          <path className="cat-fur" d="M50 32C53 20 55 8 52 0C44 2 37 8 32 16Z" fill={FUR} />
          <path d="M49 6C50 12 48 19 45 24L37 16C40 11 44 7 49 6Z" fill={EAR} />
        </g>
        <path className="cat-fur" d="M12 38C10 30 12 25 14 22C18 16 25 14 31 14C37 14 44 16 48 22C51 28 51 34 50 38C48 49 40 55 31 55C21 55 14 48 12 38Z" fill={FUR} />
        {mood === 3 && (
          <path className="cat-fur" d="M62 46L68 38L71 47L77 40L80 49L86 41L89 49L95 41L98 49L104 40L108 47L114 38L118 46L124 38L129 47L129 52L64 52Z" fill={FUR} />
        )}
        <path d="M50 38C48 49 40 55 31 55" stroke="#f0eee6" strokeWidth="0.8" opacity="0.4" />
        <Eyes left={21} right={41} y={36} happy={happy} />
        {!happy && <Lids left={21} right={41} y={36} mood={mood} />}
        <path d="M29 45H33L31 47.5Z" fill={NOSE} />
        {mood >= 2 && !happy && <Mouth x={31} y={47} mood={mood} />}
        <path d="M17 46L2 44M17 48.5L3 51" stroke="var(--ink)" strokeWidth="0.8" />
      </g>
    </svg>
  );
}

/**
 * Azula, Arinze's cat. She introduces herself, then sits in the corner blinking, asks for pets,
 * and now and then struts across the page. Ignore her and she gets crosser, until she's petted.
 */
export default function Cat() {
  const catRef = useRef<HTMLButtonElement>(null);
  const walkRef = useRef<Animation | null>(null);
  const strokeRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const [walking, setWalking] = useState<"left" | "right" | null>(null);
  const [asking, setAsking] = useState<string | null>(null);
  const [thanks, setThanks] = useState<string | null>(null);
  const [pets, setPets] = useState(0);
  const [mood, setMood] = useState<Mood>(0);
  const ignoredRef = useRef(0);
  const lastPetRef = useRef(0);

  const pet = useCallback(() => {
    strokeRef.current = 0;
    setAsking(null);
    const words = ignoredRef.current >= 2 ? FORGIVEN : THANKS;
    setThanks(words[Math.floor(Math.random() * words.length)]);
    setMood(0);
    ignoredRef.current = 0;
    lastPetRef.current = Date.now();
    setPets((n) => n + 1);
    walkRef.current?.pause();
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setThanks(null);
      strokeRef.current = 0;
      walkRef.current?.play();
    }, 2600);
  }, []);

  // Her day: say hello, then ask, rest, strut, rest, repeat
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let gone = false;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wait = (ms: number) => new Promise<void>((done) => (timer = setTimeout(done, ms)));

    const temper = () => Math.min(ignoredRef.current, 3) as Mood;
    const say = async (words: string, ms: number) => {
      setAsking(words);
      await wait(ms);
      setAsking(null);
    };

    const walk = async (facing: "left" | "right", from: number, to: number) => {
      const cat = catRef.current;
      if (!cat || gone) return;
      setWalking(facing);
      const step = cat.animate([{ translate: `${from}px 0` }, { translate: `${to}px 0` }], {
        duration: (Math.abs(to - from) / WALK_SPEED[temper()]) * 1000,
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
      await wait(INTRO_AT);
      for (const line of INTRO) await say(line, INTRO_FOR);
      await wait(REST / 2);

      for (let turn = 0; !gone; turn++) {
        // Nobody's ignoring her if she was just petted, or the page isn't on screen
        while (!gone && (document.hidden || Date.now() - lastPetRef.current < CONTENT_FOR)) await wait(1000);

        const now = temper();
        const askedAt = Date.now();
        setMood(now);
        await say(ASKS[now][turn % ASKS[now].length], ASK_FOR);
        if (lastPetRef.current < askedAt) ignoredRef.current++;
        await wait(REST);

        // Cross cats pace
        const restless = temper() >= 2 || turn % 2 === 1;
        if (restless && !calm.matches && !document.hidden) await strut();
        await wait(REST / 2);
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
      aria-label="Pet Azula, Arinze's cat"
      data-mood={mood}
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
          className={`sketch sketch-sm cat-says absolute bottom-full mb-2 whitespace-nowrap bg-paper px-3 py-1 font-cursive text-xl font-bold leading-tight ${
            mood === 3 ? "cat-hiss text-coral" : "text-ink"
          } ${walking ? "left-0" : "right-0"}`}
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
        {walking ? <WalkingCat happy={happy} mood={mood} /> : <SittingCat happy={happy} mood={mood} />}
      </span>
    </button>
  );
}
