import RibbonFlow from "./RibbonFlow";
import Reveal from "./Reveal";

export default function ConceptSection() {
  return (
    <section className="relative section-pad">
      {/* セクションの繋ぎ目を流れるリボン */}
      <RibbonFlow
        variant="section"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 w-full -translate-y-1/2"
      />

      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="font-serif text-sm tracking-[0.42em] text-rosegold">
            OUR CONCEPT
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="mt-10 font-serif text-4xl font-light leading-[1.4] tracking-wide text-ink sm:text-5xl">
            風に揺れるシルクのように、
            <br />
            <span className="text-gilt">やわらかく、たおやかに。</span>
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="hairline mx-auto my-14 w-24" />
        </Reveal>

        <Reveal delay={0.25}>
          <p className="font-mincho text-lg leading-[2.4] tracking-wide text-ink-soft">
            わたしたちが大切にしているのは、
            <br className="hidden sm:block" />
            おふたりの呼吸に寄り添うこと。
          </p>
        </Reveal>

        <Reveal delay={0.35}>
          <p className="mt-10 font-mincho text-base leading-[2.4] tracking-wide text-ink-soft">
            きらめく光、ふくらむ花の香り、頬をなでる風。
            その一瞬一瞬に宿る幸福を、繊細にすくいあげ、
            一生に一度の物語へと織りあげていきます。
            派手さよりも、心がふるえるような余韻を。
            ニュアンスのある美しさで、おふたりらしさを包み込みます。
          </p>
        </Reveal>
      </div>
    </section>
  );
}
