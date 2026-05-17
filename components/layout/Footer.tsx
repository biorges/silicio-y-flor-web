import Link from "next/link";
import { siteConfig } from "@/lib/data/practices";

const policyLinks = [
  { href: "/politicas/salvaguarda", label: "Política de Salvaguarda" },
  { href: "/politicas/privacidad", label: "Privacidad" },
  { href: "/politicas/derechos-infancias", label: "Derechos de las Infancias" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-4xl px-6 py-16 md:px-10 lg:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
          Salvaguarda y ética
        </p>

        <nav
          className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8"
          aria-label="Políticas"
        >
          {policyLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-zinc-600 underline-offset-4 hover:text-zinc-900 hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <p className="mt-10 text-sm leading-relaxed text-zinc-600">
          En Silicio &amp; Flor, la inteligencia artificial se utiliza como un
          espejo interactivo de soporte pedagógico: acompaña preguntas, amplía
          miradas y facilita el diálogo en el taller. No sustituye la autoría,
          la voz ni las decisiones creativas de las niñas y los niños. Toda
          producción compartida respeta su agencia y el cuidado comunitario.
        </p>

        <p className="mt-8 text-xs leading-relaxed text-zinc-500">
          Contenido bajo{" "}
          <a
            href="https://creativecommons.org/licenses/by-nc-nd/4.0/deed.es"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-700 underline-offset-4 hover:underline"
          >
            Licencia Creative Commons CC BY-NC-ND 4.0
          </a>
          . {siteConfig.name} · {siteConfig.location} · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
