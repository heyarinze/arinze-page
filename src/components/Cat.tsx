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
      <path d="M12 149l5-7M20 150l5-7M28 151l5-7M36 151l5-7M44 151l5-7M52 151l5-7M60 151l5-7M68 151l5-7M76 151l5-7M84 151l5-7M92 150l5-7M100 149l5-7" stroke="var(--ink)" opacity="0.45" />
      <g className="cat-solid">
        <g className="cat-tail">
          <path d="M92 136C112 143 127 132 122 115C119 104 124 96 130 102" stroke="var(--chalk, transparent)" strokeWidth="12" />
          <path d="M92 136C112 143 127 132 122 115C119 104 124 96 130 102" stroke={FUR} strokeWidth="10" />
        </g>
        {/* Raised fur, behind her body */}
        {mood === 3 && (
          <path className="cat-fur" d="M38 60L27 62L33 69L22 72L28 80L15 84L22 91L9 97L20 103L40 103L50 60ZM78 60L89 62L83 69L94 72L88 80L101 84L94 91L107 97L96 103L76 103L66 60Z" fill={FUR} />
        )}
        {/* Round haunches, soft shoulders */}
        <path className="cat-fur" d="M37 50C35 62 26 74 20 92C13 112 13 134 22 141C25 143.5 29 144 34 144H82C87 144 91 143.5 94 141C103 134 103 112 96 92C90 74 81 62 79 50Z" fill={FUR} />
        <path className="cat-fur" d="M28 146C20 146 19 137 27 136.500H36C43 137.5 43 146 37 146ZM88 146C96 146 97 137 89 136.500H80C73 137.5 73 146 79 146Z" fill={FUR} stroke="#f0eee6" strokeOpacity="0.4" strokeWidth="0.8" />
        <path className="cat-fur" d="M45 147C37.5 147 37.5 137.5 45 137H51C58 137.5 58 147 51.5 147ZM71 147C78.5 147 78.5 137.5 71 137H65C58 137.5 58 147 64.5 147Z" fill={FUR} stroke="#f0eee6" strokeOpacity="0.45" strokeWidth="0.8" />
        <path d="M58 116V136M22 131C18 116 25 104 37 105M94 131C98 116 91 104 79 105" stroke="#f0eee6" strokeWidth="0.9" opacity="0.4" />
        <path d="M43 57C40 66 42 74 46 80L49 76L51.5 87L55 80L58 88L61 80L64.5 87L67 76L70 80C74 74 76 66 73 57Z" fill={WHITE} />
        <g className="cat-ear cat-ear-left" style={{ transformOrigin: "44px 24px" }}>
          <path className="cat-fur" d="M33 35C30 22 28 9 31 2C40 4 51 10 56 18Z" fill={FUR} />
          <path d="M34.5 8C33.5 14 36 21 39.5 26L51 18C46 13 40 9 34.5 8Z" fill={EAR} />
          <path d="M31 27C28 15 27 6 29 0C37 1 46 6 52 12" stroke="var(--ink)" strokeWidth="0.8" />
        </g>
        <g className="cat-ear cat-ear-right" style={{ transformOrigin: "72px 24px" }}>
          <path className="cat-fur" d="M83 35C86 22 88 9 85 2C76 4 65 10 60 18Z" fill={FUR} />
          <path d="M81.5 8C82.5 14 80 21 76.5 26L65 18C70 13 76 9 81.5 8Z" fill={EAR} />
          <path d="M85 27C88 15 89 6 87 0C79 1 70 6 64 12" stroke="var(--ink)" strokeWidth="0.8" />
        </g>
        {/* Full cheeks */}
        <path className="cat-fur" d="M32 43C30 34 33 27 37 23C42 17 50 15 58 15C66 15 74 17 79 23C83 27 86 34 84 43C82 56 71 62 58 62C45 62 34 56 32 43Z" fill={FUR} />
      </g>
      {/* A second, looser pen line */}
      <path d="M31 44C29 34 31 28 35 23M81 23C85 28 88 35 85 45M18 92C11 112 10 132 18 141M98 92C104 107 106 122 102 133" stroke="var(--ink)" strokeWidth="0.8" />
      <Eyes left={47} right={69} y={39} happy={happy} />
      {!happy && <Lids left={47} right={69} y={39} mood={mood} />}
      <path d="M55.5 49H60.500L58 52Z" fill={NOSE} />
      <Mouth x={58} y={52} mood={mood} />
      <path d="M40 50.500L20 47M40 53L21 56M76 50.500L96 47M76 53L95 56" stroke="var(--ink)" strokeWidth="0.8" />
    </svg>
  );
}

function Leg({ x, y, far, step }: { x: number; y: number; far?: boolean; step: 1 | 2 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        className={`cat-fur cat-leg cat-leg-${step}`}
        d="M-12 -8C-12 9 -5.5 19 -5.5 40L-9.5 43.5C-12 47 -9.5 49 -7 49H2.5C5.5 49 5.8 47 5.3 44C5.5 27 12 12 12 -8Z"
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
          <path d="M145 56C161 52 168 35 162 19C159 9 166 3 172 8" stroke="var(--chalk, transparent)" strokeWidth="11.5" />
          <path d="M145 56C161 52 168 35 162 19C159 9 166 3 172 8" stroke={FUR} strokeWidth="9.5" />
        </g>
        <Leg x={56} y={70} step={1} />
        <Leg x={140} y={70} step={2} />
        {/* Raised fur, behind her body */}
        {mood === 3 && (
          <path className="cat-fur" d="M60 42L67 32L71 42L77 34L81 44L87 35L90 44L96 34L100 43L106 33L110 42L116 31L120 41L126 32L131 43L131 56L62 56Z" fill={FUR} />
        )}
        {/* A deep chest and a soft belly */}
        <path className="cat-fur" d="M34 40C46 34 57 38 71 41C92 45 112 38 131 42C150 45 158 61 153 76C148 89 131 88 116 86C101 90 85 90 71 88C53 90 42 79 37 62Z" fill={FUR} />
        <path d="M58 58C53 65 53 74 58 81M135 57C126 63 124 73 129 81" stroke="#f0eee6" strokeWidth="0.9" opacity="0.4" />
        <path d="M41 54L44 65L46.5 62L50 73L52.5 68L57 74C59 65 58 56 53 49Z" fill={WHITE} />
        <path d="M78 88.500L81 80L86 83L90 75.500L94.5 79L99 73L103.5 77L108 71.500L116 86C104 89.5 90 90 78 88.500Z" fill={WHITE} />
        <path d="M70 88C85 90 101 90 117 86" stroke={FUR} strokeWidth="1.8" />
        <path d="M70 88.700C85 90.7 101 90.7 117 86.7" stroke="var(--chalk, transparent)" strokeWidth="1" />
        <g className="cat-ear cat-ear-left" style={{ transformOrigin: "18px 23px" }}>
          <path className="cat-fur" d="M8 34C5 21 3 8 6 1C15 3 25 9 30 17Z" fill={FUR} />
          <path d="M9.5 7C8.5 13 11 20 14.5 25L25 17C21 12 15 8 9.5 7Z" fill={EAR} />
        </g>
        <g className="cat-ear cat-ear-right" style={{ transformOrigin: "44px 23px" }}>
          <path className="cat-fur" d="M54 34C57 21 59 8 56 1C47 3 37 9 32 17Z" fill={FUR} />
          <path d="M52.5 7C53.5 13 51 20 47.5 25L37 17C41 12 47 8 52.5 7Z" fill={EAR} />
        </g>
        <path className="cat-fur" d="M7 41C5 32 7 26 11 22C16 16 24 14 31 14C38 14 46 16 51 22C55 26 57 32 55 41C53 53 43 59 31 59C19 59 9 53 7 41Z" fill={FUR} />
        <path d="M55 41C53 53 43 59 31 59" stroke="#f0eee6" strokeWidth="0.8" opacity="0.4" />
        <Eyes left={20} right={42} y={37} happy={happy} />
        {!happy && <Lids left={20} right={42} y={37} mood={mood} />}
        <path d="M28.5 46.5H33.5L31 49.5Z" fill={NOSE} />
        {mood >= 2 && !happy && <Mouth x={31} y={49.5} mood={mood} />}
        <path d="M14 48L-3 46M14 50.5L-2 53" stroke="var(--ink)" strokeWidth="0.8" />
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
