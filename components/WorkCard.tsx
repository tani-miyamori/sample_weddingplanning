import Image from "next/image";
import type { Work } from "@/lib/works";

export default function WorkCard({ work }: { work: Work }) {
  return (
    <figure className="group relative overflow-hidden rounded-[12px]">
      <div className="absolute inset-0 rounded-[12px] bg-gradient-to-br from-rosegold-light/40 via-transparent to-champagne/40 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
      <div className="overflow-hidden rounded-[12px]">
        <Image
          src={work.image}
          alt={work.subtitle}
          width={900}
          height={1100}
          className="aspect-[4/5] w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
      </div>

      <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/55 via-ink/0 to-transparent p-6 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
        <p className="font-serif text-[0.7rem] tracking-[0.3em] text-champagne-soft">
          {work.location.toUpperCase()}
        </p>
        <figcaption className="mt-1 font-serif text-2xl tracking-wide text-white">
          {work.title}
        </figcaption>
        <p className="mt-1 font-mincho text-xs text-blush-soft">
          {work.subtitle}
        </p>
      </div>
    </figure>
  );
}
