import Link from "next/link";
import { siteConfig } from "@/lib/data/practices";

export function Navbar() {
  return (
    <header className="border-b border-zinc-200 bg-zinc-50">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-5 md:px-10 lg:px-12"
        aria-label="Principal"
      >
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-zinc-900 md:text-xl"
        >
          {siteConfig.name}
        </Link>

        <div className="flex items-center gap-6 md:gap-10">
          <p className="hidden text-sm font-light text-zinc-600 sm:block">
            {siteConfig.location}
          </p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-sm font-medium text-zinc-900 underline-offset-4 hover:underline"
          >
            {siteConfig.email}
          </a>
        </div>
      </nav>
    </header>
  );
}
