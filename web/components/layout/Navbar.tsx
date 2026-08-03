import Link from "next/link";
import { APP_NAME, NAV_LINKS } from "@/lib/constants";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight text-[var(--primary)]"
        >
          {APP_NAME}
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.title}>
              <Link
                href={link.href}
                className="text-gray-700 transition hover:text-[var(--primary)]"
              >
                {link.title}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button className="rounded-full px-5 py-2 hover:bg-gray-100">
            Login
          </button>

          <button className="rounded-full bg-[var(--primary)] px-6 py-2 text-white transition hover:opacity-90">
            Sign Up
          </button>
        </div>
      </nav>
    </header>
  );
}