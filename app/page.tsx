import Link from "next/link";
import Hero from "@/components/Hero";
import ConceptSection from "@/components/ConceptSection";
import WorkCard from "@/components/WorkCard";
import Reveal from "@/components/Reveal";
import RibbonFlow from "@/components/RibbonFlow";
import { works } from "@/lib/works";

const services = [
  {
    no: "01",
    title: "Concept Design",
    jp: "コンセプト設計",
    body: "おふたりの物語をひもとき、世界にひとつの世界観を描きます。",
  },
  {
    no: "02",
    title: "Total Coordination",
    jp: "トータルコーディネート",
    body: "会場装花から衣裳、光と香りまで。細部まで繊細に整えます。",
  },
  {
    no: "03",
    title: "Day Produce",
    jp: "当日プロデュース",
    body: "最高の一日を、心を込めて。感動の余韻まで寄り添います。",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <ConceptSection />

      {/* Services */}
      <section className="relative section-pad">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="text-center font-serif text-sm tracking-[0.42em] text-rosegold">
              WHAT WE DO
            </p>
            <h2 className="mt-6 text-center font-serif text-4xl font-light tracking-wide text-ink">
              幸福を形にする、三つの約束
            </h2>
          </Reveal>

          <div className="mt-20 grid gap-10 md:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.no} delay={i * 0.12}>
                <div className="group h-full rounded-2xl border border-rosegold/12 bg-milk/60 p-9 backdrop-blur-sm transition-all duration-700 hover:border-rosegold/30 hover:shadow-[0_30px_60px_-40px_rgba(183,110,121,0.5)]">
                  <span className="font-serif text-5xl font-light text-gilt">
                    {s.no}
                  </span>
                  <h3 className="mt-6 font-serif text-2xl tracking-wide text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-1 font-mincho text-xs tracking-[0.2em] text-rosegold">
                    {s.jp}
                  </p>
                  <div className="hairline my-6 w-full" />
                  <p className="font-mincho text-sm leading-loose text-ink-soft">
                    {s.body
                      .split("。")
                      .filter(Boolean)
                      .map((line, i) => (
                        <span key={i} className="block">
                          {line}。
                        </span>
                      ))}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Works 抜粋 */}
      <section className="relative section-pad">
        <RibbonFlow
          variant="section"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 w-full -translate-y-1/2"
        />
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="flex flex-col items-center text-center">
              <p className="font-serif text-sm tracking-[0.42em] text-rosegold">
                SELECTED WORKS
              </p>
              <h2 className="mt-6 font-serif text-4xl font-light tracking-wide text-ink">
                おふたりの物語の、その先へ
              </h2>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {works.slice(0, 3).map((work, i) => (
              <Reveal key={work.id} delay={i * 0.1}>
                <WorkCard work={work} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-14 text-center">
              <Link
                href="/works"
                className="group font-serif text-sm tracking-[0.18em] text-rosegold transition-colors hover:text-rosegold-deep"
              >
                すべての実績を見る
                <span className="ml-2 inline-block transition-transform duration-500 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="relative section-pad">
        <div className="mx-auto max-w-3xl overflow-hidden rounded-[20px] border border-rosegold/15 bg-gradient-to-br from-blush-soft via-milk to-champagne-soft px-8 py-20 text-center shadow-[0_40px_80px_-50px_rgba(183,110,121,0.5)]">
          <Reveal>
            <h2 className="font-serif text-4xl font-light leading-snug tracking-wide text-ink">
              さあ、<span className="text-gilt">最高の一日</span>の
              <br />
              準備をはじめましょう。
            </h2>
            <p className="mx-auto mt-8 max-w-md font-mincho text-sm leading-loose text-ink-soft">
              ご相談・資料請求は無料です。
              まずはおふたりの想いをお聞かせください。
            </p>
            <Link
              href="/contact"
              className="mt-12 inline-block rounded-full bg-gradient-to-r from-rosegold-deep via-rosegold to-rosegold-light px-10 py-4 font-serif text-sm tracking-[0.18em] text-white shadow-[0_12px_30px_-12px_rgba(183,110,121,0.6)] transition-transform duration-500 hover:scale-[1.03]"
            >
              ご相談はこちら
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
