"use client";
import Link from "next/link";

export default function Header() {
  return (
    <header className="
      fixed top-0 left-0 right-0 z-50
      bg-gradient-to-r from-purple-800/30 via-black/40 to-black/60
      backdrop-blur-xl border-b border-white/10
      p-4 shadow-lg
    ">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link
          href="/"
          className="text-3xl font-extrabold tracking-widest text-white hover:text-purple-400 transition"
        >
          STORYBIT
        </Link>

        <nav className="space-x-6 text-gray-300 text-lg font-medium">
          <Link
            href="/"
            className="hover:text-white hover:underline underline-offset-4 transition"
          >
            Home
          </Link>

          <Link
            href="/browse"
            className="hover:text-white hover:underline underline-offset-4 transition"
          >
            Browse
          </Link>
        </nav>
      </div>
    </header>
  );
}

