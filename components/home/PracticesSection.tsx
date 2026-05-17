import { practices } from "@/lib/data/practices";
import { PracticeCard } from "@/components/home/PracticeCard";

export function PracticesSection() {
  return (
    <section
      aria-labelledby="practices-heading"
      className="border-t border-zinc-200 bg-zinc-50"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
            Nuestras Prácticas
          </p>
          <h2
            id="practices-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900 md:text-4xl lg:text-5xl"
          >
            Seis caminos de aprendizaje en el territorio
          </h2>
          <p className="mt-6 text-lg font-light leading-relaxed text-zinc-600">
            Cada práctica es un panel independiente: imagen, relato breve y una
            invitación a profundizar. Sin efectos ni distracciones — solo
            contenido claro para leer y explorar.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10 lg:gap-12">
          {practices.map((practice) => (
            <PracticeCard key={practice.slug} practice={practice} />
          ))}
        </div>
      </div>
    </section>
  );
}
