export default function Mantra() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-10 text-center">
      <h2 className="stamp sketch sketch-sm mb-6 text-ink-light">My life philosophy</h2>
      <p
        className="font-display text-lg sm:text-3xl lg:text-4xl font-normal italic tracking-tight text-ink/80 leading-tight select-none"
        style={{
          fontStyle: "italic",
        }}
      >
        <span className="inline-block text-ink/20 text-xs sm:text-lg lg:text-2xl align-middle mr-1.5 sm:mr-2 not-italic">◎</span>
        esse quam videri
        <span className="inline-block text-ink/20 text-xs sm:text-lg lg:text-2xl align-middle ml-1.5 sm:ml-2 not-italic">◎</span>
      </p>
      <p className="mt-2 text-[0.6rem] uppercase tracking-[0.3em] text-ink-light/40 font-mono">
        — to be, rather than to seem —
      </p>
    </section>
  );
}
