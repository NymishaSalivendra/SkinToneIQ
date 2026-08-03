export default function Navbar() {
  return (
    <nav className="w-full border-b bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <h1 className="text-2xl font-bold text-[var(--primary)]">
          SkinToneIQ
        </h1>

        <div className="hidden gap-8 md:flex">
          <a href="#">About</a>
          <a href="#">Features</a>
          <a href="#">Brands</a>
          <a href="#">Contact</a>
        </div>

        <button className="rounded-full bg-[var(--primary)] px-5 py-2 text-white transition hover:opacity-90">
          Sign In
        </button>
      </div>
    </nav>
  );
}