import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import RibbonFlow from "@/components/RibbonFlow";

export const metadata: Metadata = {
  title: "About | Aria Wedding Produce",
  description: "Aria の理念とプロデュースチームをご紹介します。",
};

const members = [
  {
    name: "Mei Sakurai",
    jp: "櫻井 芽衣",
    role: "Lead Producer",
    image:
      "https://images.unsplash.com/photo-1778291165732-bca4de5c3b07?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Rina Aoi",
    jp: "葵 莉奈",
    role: "Floral Designer",
    image:
      "https://images.unsplash.com/photo-1613020092739-5d01102e080b?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Saki Murata",
    jp: "村田 沙希",
    role: "Stylist & Coordinator",
    image:
      "https://images.unsplash.com/photo-1732209988932-c01207dfbd45?auto=format&fit=crop&w=600&q=80",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="ABOUT US"
        title="About"
        lead="フェミニンな柔らかさと、確かなプロフェッショナリズム。わたしたちは幸福の演出家です。"
      />

      {/* Philosophy */}
      <section className="relative section-pad pt-8">
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="relative rounded-[14px] p-[3px]">
              <div className="absolute inset-0 rounded-[14px] bg-gradient-to-br from-rosegold-light via-champagne to-rosegold opacity-70" />
              <div className="relative overflow-hidden rounded-[12px]">
                <Image
                  src="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=80"
                  alt="花に囲まれた優美なテーブルコーディネート"
                  width={1000}
                  height={1100}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div>
              <p className="font-serif text-sm tracking-[0.42em] text-rosegold">
                OUR PHILOSOPHY
              </p>
              <h2 className="mt-6 font-serif text-4xl font-light leading-snug tracking-wide text-ink">
                ニュアンスに宿る、
                <br />
                <span className="text-gilt">本物の美しさを。</span>
              </h2>
              <div className="hairline my-8 w-24" />
              <p className="font-mincho text-base leading-[2.3] text-ink-soft">
                Aria は、おふたりの個性に静かに寄り添うウエディング・プロデュースチームです。
                派手な装飾ではなく、心がふるえる繊細な余韻を。
                光、香り、手ざわり、まなざし——
                そのすべてを丁寧に編みあげ、
                世界でただひとつの一日を仕立てます。
              </p>
              <p className="mt-6 font-mincho text-base leading-[2.3] text-ink-soft">
                シルクのドレスが風になびくような、やわらかな幸福感。
                それがわたしたちの目指す美しさです。
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Members */}
      <section className="relative section-pad">
        <RibbonFlow
          variant="section"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 w-full -translate-y-1/2"
        />
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="text-center font-serif text-4xl font-light tracking-wide text-ink">
              The Team
            </h2>
            <p className="mt-4 text-center font-mincho text-sm tracking-[0.2em] text-rosegold">
              わたしたちのチーム
            </p>
          </Reveal>

          <div className="mt-16 grid gap-10 sm:grid-cols-3">
            {members.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.12}>
                <div className="group text-center">
                  <div className="relative mx-auto h-56 w-56 overflow-hidden rounded-full p-[3px]">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-rosegold-light via-champagne to-rosegold opacity-70" />
                    <div className="relative h-full w-full overflow-hidden rounded-full">
                      <Image
                        src={m.image}
                        alt={m.jp}
                        width={400}
                        height={400}
                        className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                    </div>
                  </div>
                  <h3 className="mt-7 font-serif text-2xl tracking-wide text-ink">
                    {m.name}
                  </h3>
                  <p className="mt-1 font-mincho text-xs tracking-[0.2em] text-ink-soft">
                    {m.jp}
                  </p>
                  <p className="mt-3 font-serif text-sm tracking-[0.16em] text-rosegold">
                    {m.role}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
