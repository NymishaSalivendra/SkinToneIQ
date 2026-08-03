export default function Hero() {
  return (
    <section className="mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center justify-center px-6 text-center">
      <span className="rounded-full bg-[var(--secondary)] px-4 py-2 text-sm font-semibold text-[var(--primary)]">
        AI-Powered Beauty Technology
      </span>

      <h1 className="mt-8 max-w-5xl text-6xl font-bold leading-tight">
        Never Guess Your{" "}
        <span className="text-[var(--primary)]">
          Foundation Shade
        </span>{" "}
        Again.
      </h1>

      <p className="mt-6 max-w-2xl text-lg text-gray-600">
        Upload your photos and let our AI analyze your skin tone,
        undertone, and lighting conditions to recommend your perfect
        foundation match across multiple beauty brands.
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <button className="rounded-full bg-[var(--primary)] px-8 py-4 text-white transition hover:opacity-90">
          Get My Shade Match
        </button>
      </div>
    </section>
  );
}