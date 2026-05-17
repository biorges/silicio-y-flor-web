import Image from "next/image";
import Link from "next/link";
import type { Practice } from "@/lib/types";

type PracticeCardProps = {
  practice: Practice;
};

export function PracticeCard({ practice }: PracticeCardProps) {
  return (
    <article className="flex flex-col border border-zinc-200 bg-white">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-50">
        <Image
          src={practice.image}
          alt={practice.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col px-6 py-8 md:px-8 md:py-10">
        <h3 className="text-xl font-semibold tracking-tight text-zinc-900 md:text-2xl">
          {practice.title}
        </h3>
        <p className="mt-2 text-sm font-medium text-zinc-500">
          {practice.subtitle}
        </p>
        <p className="mt-5 flex-1 text-base font-light leading-relaxed text-zinc-600">
          {practice.description}
        </p>
        <Link
          href={`/${practice.slug}`}
          className="mt-8 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-zinc-900 underline-offset-4 hover:underline"
        >
          EXPLORE -&gt;
        </Link>
      </div>
    </article>
  );
}
