export default function Hero() {
  return (
    <section className="mx-auto flex min-h-[80vh] max-w-7xl flex-col items-center justify-center px-6 text-center">
      <p className="mb-4 rounded-full bg-[var(--secondary)] px-4 py-2 text-sm font-medium text-[var(--primary)]">
        AI-Powered Beauty Technology
      </p>

      <h1 className="mb-6 max-w-4xl text-6xl font-bold leading-tight">
        Never Guess Your
        <span className="text-[var(--primary)]">
          {" "}
          Foundation Shade{" "}
        </span>
        Again.
      </h1>

      <p className="mb-8 max-w-2xl text-lg text-gray-600">
        Upload your photo and let SkinToneIQ analyze your skin tone,
        undertone, and recommend your perfect foundation match across
        multiple beauty brands.
      </p>

      <div className="flex gap-4">
        <button className="rounded-full bg-[var(--primary)] px-8 py-4 text-white transition hover:opacity-90">
          Analyze My Skin
        </button>

        <button className="rounded-full border px-8 py-4 transition hover:bg-gray-100">
          Watch Demo
        </button>
      </div>
    </section>
  );
}