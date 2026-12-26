import { Fragment } from "react";
import { SectionHeader } from "./Glyph";
import SwipeRow from "./SwipeRow";

interface Role {
  org: string;
  title: string;
  period: string;
  kind: "work" | "study";
  logo?: string;
  logoBg?: string;
  logoClass?: string;
  mono?: string;
  note?: string;
  rotation: string;
}

// Newest first
const roles: Role[] = [
  {
    org: "Anthropic",
    title: "Youth Culture Marketing",
    period: "2026–present",
    kind: "work",
    logo: "/logos/anthropic.webp",
    rotation: "1deg",
  },
  {
    org: "Stanford GSB",
    title: "MBA",
    period: "2024–2026",
    kind: "study",
    logo: "/logos/gsb.jpeg",
    logoBg: "#a1011f",
    logoClass: "h-full w-full",
    rotation: "-0.8deg",
  },
  {
    org: "Future Africa",
    title: "Early-Stage Investor",
    period: "2022–2024",
    kind: "work",
    logo: "/logos/futureafrica.jpg",
    rotation: "0.7deg",
  },
  {
    org: "Kenga Media",
    title: "Co-Founder & Publisher",
    period: "2022 • Hiatus",
    kind: "work",
    logo: "/logos/kenga.png",
    logoBg: "#000000",
    logoClass: "h-full w-full",
    rotation: "-1deg",
  },
  {
    org: "Schwarzman Scholars",
    title: "Global Affairs (AI Policy) at Tsinghua University",
    period: "2021–2022",
    kind: "study",
    logo: "/logos/schwarzman.jpeg",
    logoClass: "h-full w-full",
    rotation: "1.3deg",
  },
  {
    org: "EarlyAdmit",
    title: "Co-Founder & Chief Product Officer",
    period: "2020–2023",
    kind: "work",
    logo: "/logos/earlyadmit.jpeg",
    logoClass: "h-full w-[84%]",
    note: "Acquired",
    rotation: "-0.6deg",
  },
  {
    org: "Meta",
    title: "Content Designer",
    period: "2020–2021",
    kind: "work",
    logo: "/logos/meta.png",
    logoClass: "h-full w-full",
    rotation: "1deg",
  },
  {
    org: "African Leadership University",
    title: "Business",
    period: "2015–2020",
    kind: "study",
    logo: "/logos/alu.png",
    note: "Valedictorian",
    rotation: "-1.2deg",
  },
];

export default function WorkHistory() {
  return (
    <section className="max-w-6xl mx-auto px-6">
      <SectionHeader
        title="My Path"
        glyph="❖"
        id="career"
        description="What I've been up to"
      />

      <SwipeRow label="of my path" className="flex items-center pt-4 pb-8" tabPosition="top-[calc(50%-0.5rem)]">
        {roles.map((role, i) => (
          <Fragment key={role.org}>
            {/* Arrow connector */}
            {i > 0 && (
              <span data-card className="shrink-0 px-1.5 sm:px-2 text-coral/50 text-xl select-none" aria-hidden="true">
                <span className="card-in block">←</span>
              </span>
            )}

            <div data-card className="shrink-0 snap-start w-[12.5rem]">
              <div className="card-in relative">
                {/* Tape strip */}
                <div
                  className="absolute -top-2 left-1/2 z-20 w-12 h-4 bg-cream/90 border border-ink/50 rounded-[2px_1px_3px_1px]"
                  style={{ transform: `translateX(-50%) rotate(${i % 2 === 0 ? 2 : -2}deg)` }}
                />

                {/* Card */}
                <div
                  className={`sketch ${["", "sketch-2", "sketch-3"][i % 3]} sketch-shade pt-6 pb-4 px-5 text-center
                    bg-paper transition-all duration-300 hover:-translate-y-1`}
                  style={{ transform: `rotate(${role.rotation})` }}
                >
                  {/* Logo */}
                  <div
                    className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-[10px_12px_9px_13px] border-[1.5px] border-ink overflow-hidden"
                    style={{ backgroundColor: role.logoBg ?? "#ffffff" }}
                  >
                    {role.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={role.logo}
                        alt={`${role.org} logo`}
                        className={`${role.logoClass ?? "h-8 w-8"} object-contain`}
                      />
                    ) : (
                      <span className="font-display text-base font-bold text-ink">
                        {role.mono}
                      </span>
                    )}
                  </div>

                  {/* Period */}
                  <p className={`text-[0.65rem] uppercase tracking-[0.18em] font-mono ${role.kind === "study" ? "text-gold" : "text-coral"}`}>
                    {role.period}
                  </p>

                  {/* Org */}
                  <h3 className="font-display text-base tracking-tight text-ink mt-1.5 leading-tight">
                    {role.org}
                  </h3>

                  {/* Title */}
                  <p className="text-[0.7rem] text-ink-light leading-snug mt-1 min-h-[2.2rem]">
                    {role.title}
                  </p>

                  {/* Divider */}
                  <div className="sketch-line w-10 mx-auto my-1.5 opacity-40" />

                  {/* Kind tag */}
                  <div className="flex items-center justify-center text-[0.55rem] uppercase tracking-[0.18em] font-mono">
                    <span className="text-ink-light/40">
                      {role.kind === "study" ? "School" : "Work"}
                    </span>
                  </div>

                  {/* Note ribbon */}
                  {role.note && (
                    <p className={`mt-2 text-[0.5rem] uppercase tracking-[0.2em] font-mono font-semibold ${role.kind === "study" ? "text-blue" : "text-coral"}`}>
                      — {role.note} —
                    </p>
                  )}
                </div>
              </div>
            </div>
          </Fragment>
        ))}
      </SwipeRow>
    </section>
  );
}
