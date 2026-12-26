import savedBooks from "@/data/books.json";

export type Book = {
  title: string;
  author: string;
  cover: string;
  link: string;
  /** Out of 5, in halves. Null when the book isn't rated. */
  rating: number | null;
};

const USER_ID = "46208340";
const BOOK_COUNT = 9;
const REFRESH_SECONDS = 60 * 60;

export const GOODREADS_SHELF = `https://www.goodreads.com/review/list/${USER_ID}-arinze-obiezue?shelf=read`;

// Goodreads retired its API and shelf RSS feeds; the embeddable widget is the
// public source that's left. It answers with a script holding the shelf's HTML.
// Leave widget_id out: Goodreads locks a widget_id to the first settings it sees.
const WIDGET_URL = `https://www.goodreads.com/review/custom_widget/${USER_ID}.reads?${new URLSearchParams({
  shelf: "read",
  sort: "date_read",
  order: "d",
  num_books: String(BOOK_COUNT),
  cover_size: "medium",
  show_author: "1",
  show_cover: "1",
  show_rating: "1",
  show_title: "1",
})}`;

const ENTITIES: Record<string, string> = { amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", nbsp: " " };

function decode(text: string) {
  return text
    .replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi, (whole, hex, dec, name) => {
      if (hex) return String.fromCodePoint(parseInt(hex, 16));
      if (dec) return String.fromCodePoint(Number(dec));
      return ENTITIES[name] ?? whole;
    })
    .replace(/\s+/g, " ")
    .trim();
}

export function parseWidget(script: string): Book[] {
  const html = script.replace(/\\(.)/g, (_, c) => (c === "n" ? "\n" : c));

  return html
    .split(/<div class="gr_custom_each_container_\d*">/)
    .slice(1)
    .flatMap((entry) => {
      const title = entry.match(/<a title="([^"]*)"/)?.[1];
      const link = entry.match(/href="(https:\/\/www\.goodreads\.com\/review\/show\/\d+)/)?.[1];
      const cover = entry.match(/src="(https:\/\/[\w.-]+\.gr-assets\.com\/[^"]*)"/)?.[1];
      if (!title || !link || !cover) return [];

      const author = entry.match(/\/author\/show\/[^>]*>([^<]*)</)?.[1] ?? "";
      const full = entry.match(/red_star_active/g)?.length ?? 0;
      const half = entry.includes("red_star_50pct") ? 0.5 : 0;

      return [
        {
          title: decode(title),
          author: decode(author),
          link,
          cover: cover.replace(/\._S[XY]+\d+_/, "._SY475_"),
          rating: full + half || null,
        },
      ];
    });
}

export async function getRecentReads(): Promise<Book[]> {
  try {
    const res = await fetch(WIDGET_URL, {
      next: { revalidate: REFRESH_SECONDS },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Goodreads answered ${res.status}`);
    const books = parseWidget(await res.text());
    if (books.length === 0) throw new Error("Goodreads returned no books");
    return books.slice(0, BOOK_COUNT);
  } catch (error) {
    // On the live site, let the refresh fail: Next.js keeps serving the last good
    // page. A build has no earlier page to keep, so it uses the saved list.
    const live = process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build";
    if (live) throw error;
    console.warn("Goodreads unavailable, using saved books:", error);
    return savedBooks;
  }
}
