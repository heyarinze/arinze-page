import { SectionHeader } from "./Glyph";

interface Extracurricular {
  role: string;
  org: string;
  orgLink: string;
  year: string;
  description?: string;
}

const extracurriculars: Extracurricular[] = [
  {
    role: "Judge, Anthropic Track",
    org: "Stanford TreeHacks",
    orgLink: "https://treehacks.com",
    year: "2026",
  },
  {
    role: "Fellow",
    org: "Thinking About Thinking",
    orgLink: "https://www.thinkingaboutthinking.org/",
    year: "2026",
  },
  {
    role: "Skoll Fellow",
    org: "Skoll Foundation",
    orgLink: "https://skoll.org",
    year: "2024",
  },
  {
    role: "Judge",
    org: "Africa Technology Expo",
    orgLink: "https://africatechnologyexpo.com",
    year: "2024",
  },
  {
    role: "Member, African Narrative Collective",
    org: "Africa No Filter",
    orgLink: "https://africanofilter.org",
    year: "2024",
  },
  {
    role: "Kekere Storyteller Prize Winner",
    org: "Africa No Filter",
    orgLink: "https://africanofilter.org/what-we-do/community/grantees/kekere-storytellers-fund-champions-2023-2024/",
    year: "2023",
  },
  {
    role: "RIVET 20 Young Changemaker",
    org: "RIVET",
    orgLink: "https://rivet.org",
    year: "2023",
  },
  {
    role: "Advisory Board Member",
    org: "Queer African Network",
    orgLink: "https://www.instagram.com/queerafricannetwork/?hl=en",
    year: "2023",
  },
  {
    role: "Judge (London)",
    org: "Princess Diana Awards",
    orgLink: "https://diana-award.org.uk/blog/thanking-our-2021-diana-award-judging-panel-this-volunteers-week",
    year: "2021",
  },
  {
    role: "Recipient",
    org: "The Diana Award",
    orgLink: "https://diana-award.org.uk",
    year: "2017",
  },
];

const accentColors = ["text-coral", "text-blue", "text-gold", "text-coral", "text-blue", "text-gold"];

export default function Extracurriculars() {
  return (
    <section className="max-w-5xl mx-auto px-6">
      <SectionHeader
        title="My Extracurriculars"
        glyph="⬡"
        id="extracurriculars"
        description="Side quests and recognition along the way"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {extracurriculars.map((item, i) => (
          <a
            key={`${item.org}-${item.role}`}
            href={item.orgLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group block relative"
          >
            {/* Plaque */}
            <div
              className={`border-2 border-ink/10 bg-cream/80 p-5 text-center transition-all
                group-hover:border-ink/20 group-hover:shadow-[0_2px_12px_rgba(0,0,0,0.06)]
                relative overflow-hidden`}
              style={{ transform: "rotate(-0.5deg)" }}
            >
              {/* Engraved role */}
              <p className="text-[0.6rem] uppercase tracking-[0.2em] text-ink mb-2">
                {item.role}
              </p>

              {/* Engraved org name */}
              <h3
                className={`font-display text-base font-semibold tracking-tight ${accentColors[i % accentColors.length]} group-hover:opacity-80 transition-opacity`}
                style={{
                  textShadow: "0 1px 0 rgba(255,255,255,0.6)",
                }}
              >
                {item.org}
              </h3>

              {/* Year engraving */}
              {item.year && (
                <p className="mt-2 text-[0.55rem] uppercase tracking-[0.25em] text-ink-light/30 font-mono">
                  — {item.year} —
                </p>
              )}

              {/* Optional description */}
              {item.description && (
                <p className="mt-2 text-[0.6rem] leading-relaxed text-ink-light/50 font-mono normal-case tracking-normal">
                  {item.description}
                </p>
              )}

              {/* Subtle corner accents */}
              <span className="absolute top-1.5 left-1.5 text-[6px] text-ink-light/15 select-none">◆</span>
              <span className="absolute top-1.5 right-1.5 text-[6px] text-ink-light/15 select-none">◆</span>
              <span className="absolute bottom-1.5 left-1.5 text-[6px] text-ink-light/15 select-none">◆</span>
              <span className="absolute bottom-1.5 right-1.5 text-[6px] text-ink-light/15 select-none">◆</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
