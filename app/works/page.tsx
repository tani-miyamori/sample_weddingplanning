import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import WorkCard from "@/components/WorkCard";
import Reveal from "@/components/Reveal";
import { works } from "@/lib/works";

export const metadata: Metadata = {
  title: "Works | Aria Wedding Produce",
  description: "Aria が手がけたウエディングの実績をご紹介します。",
};

export default function WorksPage() {
  return (
    <>
      <PageHeader
        eyebrow="OUR WORKS"
        title="Works"
        lead="ひと組ひと組に宿る、かけがえのない物語。これまでに紡いできた幸福の情景をご覧ください。"
      />

      <section className="section-pad pt-4">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {works.map((work, i) => (
              <Reveal key={work.id} delay={(i % 3) * 0.1}>
                <WorkCard work={work} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
