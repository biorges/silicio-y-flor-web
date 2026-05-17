import Image from "next/image";
import { heroImage, siteConfig } from "@/lib/data/practices";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="bg-white">
      <div className="relative w-full">
        <div className="relative aspect-[16/9] w-full min-h-[320px] md:aspect-[21/9] md:min-h-[420px] lg:min-h-[520px]">
          <Image
            src={heroImage.src}
            alt={heroImage.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-6 py-16 md:px-10 md:py-24 lg:px-12 lg:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
          {siteConfig.tagline}
        </p>
        <h1
          id="hero-heading"
          className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-zinc-900 md:text-5xl lg:text-6xl lg:leading-[1.05]"
        >
          {siteConfig.heroTitle}
        </h1>
        <p className="mt-8 max-w-2xl text-lg font-light leading-relaxed text-zinc-600 md:text-xl">
          Laboratorio de aprendizaje comunitario en {siteConfig.location}. Un
          espacio donde la tecnología dialoga con el territorio, el cuerpo y el
          cuidado mutuo.
        </p>
      </div>
    </section>
  );
}
