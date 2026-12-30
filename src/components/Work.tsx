import { SectionHeader } from "./Glyph";
import projects from "@/data/projects.json";

const accentColors = [
  "shadow-[inset_7px_0_0_var(--color-coral)]",
  "shadow-[inset_7px_0_0_var(--color-blue)]",
  "shadow-[inset_7px_0_0_var(--color-gold)]",
  "shadow-[inset_7px_0_0_var(--color-coral)]",
  "shadow-[inset_7px_0_0_var(--color-blue)]",
  "shadow-[inset_7px_0_0_var(--color-gold)]",
  "shadow-[inset_7px_0_0_var(--color-coral)]",
  "shadow-[inset_7px_0_0_var(--color-blue)]",
];

const glyphMarkers = ["◆", "✦", "▲", "◎", "◇", "❋", "⬡", "❖"];

export default function Work() {
  return (
    <section className="max-w-5xl mx-auto px-6">
      <SectionHeader title="My Creations" glyph="◆" id="work" description="A portfolio of things I've built with friends" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8">
        {projects.map((project, i) => {
          const hasAcquired = project.dateRange.includes("Acquired");
          const statusColor = (project as { statusColor?: string }).statusColor;

          return (
            <div
              key={project.title}
              className={`group sketch ${["", "sketch-2", "sketch-3"][i % 3]} sketch-shade ${accentColors[i % accentColors.length]} bg-paper py-5 pr-5 pl-7 transition-all`}
            >
              {/* Org & date */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-[0.65rem] uppercase tracking-widest text-soft">
                  <span className="glyph mr-1.5 text-ink group-hover:text-coral">{glyphMarkers[i % glyphMarkers.length]}</span>
                  {project.organization}
                </span>
                <span
                  className={`text-[0.65rem] uppercase tracking-widest ${
                    hasAcquired && statusColor === "coral"
                      ? "text-coral font-medium"
                      : "text-faint"
                  }`}
                >
                  {project.dateRange}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-display text-lg font-semibold text-ink mb-2 group-hover:text-coral transition-colors">
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="accent-link"
                  >
                    {project.title}
                  </a>
                ) : (
                  project.title
                )}
              </h3>

              {/* Description */}
              <p className="text-xs leading-relaxed text-ink-light">
                {project.description}
              </p>

              {/* Link arrow */}
              {project.link && (
                <span className="mt-3 inline-block text-xs text-faint group-hover:text-coral group-hover:translate-x-1 transition-all">
                  →
                </span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
