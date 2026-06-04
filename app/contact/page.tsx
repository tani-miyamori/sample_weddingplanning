import ContactForm from "@/components/ContactForm";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";

// NOTE: metadata はクライアントフォームを内包する別コンポーネントに切り出すため Server で定義
export const metadata = {
  title: "Contact | Aria Wedding Produce",
  description: "Aria へのご相談・資料請求はこちらから。",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="GET IN TOUCH"
        title="Contact"
        lead="おふたりの想いをお聞かせください。ご相談・資料請求は無料です。"
      />

      <section className="section-pad pt-6">
        <div className="mx-auto grid max-w-5xl gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <div className="space-y-10">
              <div>
                <p className="font-serif text-sm tracking-[0.3em] text-rosegold">
                  STUDIO
                </p>
                <p className="mt-3 font-mincho text-sm leading-loose text-ink-soft">
                  〒150-0001
                  <br />
                  東京都渋谷区神宮前 0-0-0
                  <br />
                  Aria Atelier 2F
                </p>
              </div>
              <div className="hairline w-full" />
              <div>
                <p className="font-serif text-sm tracking-[0.3em] text-rosegold">
                  HOURS
                </p>
                <p className="mt-3 font-mincho text-sm leading-loose text-ink-soft">
                  平日 11:00 – 19:00
                  <br />
                  土日祝 10:00 – 18:00（火曜定休）
                </p>
              </div>
              <div className="hairline w-full" />
              <div>
                <p className="font-serif text-sm tracking-[0.3em] text-rosegold">
                  CONTACT
                </p>
                <p className="mt-3 font-mincho text-sm leading-loose text-ink-soft">
                  hello@aria-wedding.jp
                  <br />
                  03-0000-0000
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
