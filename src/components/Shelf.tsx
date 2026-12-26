import { type CSSProperties } from "react";
import { getRecentReads, GOODREADS_SHELF } from "@/lib/goodreads";
import Bookshelf from "./Bookshelf";
import { SectionHeader } from "./Glyph";

const games = [
  { name: "Cyberpunk 2077", logo: "/games/cyberpunk.png", link: "https://www.cyberpunk.net/", glow: "#fff200", maxH: 62 },
  { name: "Tears of the Kingdom", logo: "/games/zelda.png", link: "https://www.zelda.com/tears-of-the-kingdom/", glow: "#48f0b0", maxH: 86 },
  { name: "Fortnite", logo: "/games/fortnite.svg", link: "https://www.fortnite.com/", glow: "#2ad4ff", invert: true, maxH: 34 },
];

export default async function Shelf() {
  const books = await getRecentReads();

  return (
    <section className="max-w-5xl mx-auto px-6">
      <SectionHeader title="My Shelf" glyph="✦" id="shelf" description="What I'm reading, listening to, and playing" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Recent reads, live from Goodreads */}
        <div>
          <h3 className="font-display text-xl font-semibold text-ink mb-4 flex items-center gap-2">
            <span className="text-coral glyph text-sm">❋</span>
            Recent Reads
          </h3>
          <Bookshelf books={books} />
          <a
            href={GOODREADS_SHELF}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-xs font-semibold text-ink hover:text-coral transition-colors"
          >
            More on Goodreads →
          </a>
        </div>

        <div className="flex flex-col gap-10">
          {/* Spotify Embed */}
          <div>
            <h3 className="font-display text-xl font-semibold text-ink mb-4 flex items-center gap-2">
              <span className="text-blue glyph text-sm">◎</span>
              On Repeat
            </h3>
            <div className="sketch sketch-shade bg-paper p-2.5">
              <iframe
                className="block"
                style={{ borderRadius: 12 }}
                src="https://open.spotify.com/embed/playlist/2PTMvCdD7glCTeOTRJD9u6?utm_source=generator&si=2f18f04474a147aa"
                width="100%"
                height="352"
                frameBorder="0"
                allowFullScreen
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                title="Spotify Playlist"
              />
            </div>
          </div>

          {/* Current Games */}
          <div>
            <h3 className="font-display text-xl font-semibold text-ink mb-4 flex items-center gap-2">
              <span className="text-purple glyph text-sm">⬢</span>
              Current Games
            </h3>
            <div className="sketch sketch-2 sketch-shade p-6 bg-[#1a1a1a] flex flex-col items-center justify-around gap-6 min-h-[300px]">
              {games.map((g) => (
                <a
                  key={g.name}
                  href={g.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={g.name}
                  className={`game-tile ${g.invert ? "invert-logo" : ""} flex h-20 w-full items-center justify-center`}
                  style={{ "--glow": g.glow } as CSSProperties}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={g.logo}
                    alt={`${g.name} logo`}
                    className="max-w-[78%] object-contain"
                    style={{ maxHeight: g.maxH }}
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
