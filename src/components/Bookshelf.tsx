import type { Book } from "@/lib/goodreads";

const PER_SHELF = 3;

function stars(rating: number) {
  return "★".repeat(Math.floor(rating)) + (rating % 1 ? "½" : "");
}

export default function Bookshelf({ books }: { books: Book[] }) {
  const shelves = Array.from({ length: Math.ceil(books.length / PER_SHELF) }, (_, i) =>
    books.slice(i * PER_SHELF, (i + 1) * PER_SHELF)
  );

  return (
    <div className="bookcase">
      {shelves.map((shelf) => (
        <ul key={shelf[0].link} className="bookcase-shelf">
          {shelf.map((book) => (
            <li key={book.link} className="min-w-0 flex justify-center">
              <a
                href={book.link}
                target="_blank"
                rel="noopener noreferrer"
                className="book"
                aria-label={`${book.title} by ${book.author}${book.rating ? `, rated ${book.rating} out of 5` : ""}`}
              >
                <span className="book-cover">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={book.cover} alt="" loading="lazy" />
                </span>
                <span className="book-note" aria-hidden="true">
                  <span className="block font-semibold">{book.title.split(": ")[0]}</span>
                  <span className="block">{book.author}</span>
                  {book.rating && <span className="block text-gold">{stars(book.rating)}</span>}
                </span>
              </a>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
