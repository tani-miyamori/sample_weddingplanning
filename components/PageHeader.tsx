import RibbonFlow from "./RibbonFlow";
import Reveal from "./Reveal";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  lead?: string;
};

export default function PageHeader({ eyebrow, title, lead }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden px-6 pb-16 pt-24 text-center">
      <RibbonFlow
        variant="section"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full"
      />
      <Reveal>
        <p className="font-serif text-sm tracking-[0.42em] text-rosegold">
          {eyebrow}
        </p>
        <h1 className="mt-6 font-serif text-5xl font-light tracking-wide text-gilt">
          {title}
        </h1>
        {lead && (
          <p className="mx-auto mt-8 max-w-xl font-mincho text-base leading-loose text-ink-soft">
            {lead
              .split("。")
              .filter(Boolean)
              .map((line, i) => (
                <span key={i} className="block">
                  {line}。
                </span>
              ))}
          </p>
        )}
      </Reveal>
    </section>
  );
}
