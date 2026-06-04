import Link from "next/link";
import RibbonFlow from "./RibbonFlow";

export default function SiteFooter() {
  return (
    <footer className="relative mt-[var(--spacing-section)] overflow-hidden bg-milk-deep">
      <RibbonFlow
        variant="ambient"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 w-full opacity-80"
      />

      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-col items-center text-center">
          <span className="font-serif text-4xl tracking-[0.16em] text-gilt">
            Aria
          </span>
          <p className="mt-5 max-w-md font-mincho text-sm leading-loose text-ink-soft">
            おふたりだけの物語を、いちばん美しいかたちで。
            <br />
            人生最高の一日を、心を込めてプロデュースいたします。
          </p>

          <div className="hairline my-10 w-40" />

          <nav className="flex flex-wrap justify-center gap-8 font-serif text-sm tracking-[0.12em] text-ink">
            <Link href="/" className="transition-colors hover:text-rosegold">
              Home
            </Link>
            <Link href="/works" className="transition-colors hover:text-rosegold">
              Works
            </Link>
            <Link href="/about" className="transition-colors hover:text-rosegold">
              About
            </Link>
            <Link
              href="/contact"
              className="transition-colors hover:text-rosegold"
            >
              Contact
            </Link>
          </nav>

          <p className="mt-12 text-[0.65rem] tracking-[0.3em] text-ink-soft">
            © {new Date().getFullYear()} ARIA WEDDING PRODUCE
          </p>
        </div>
      </div>
    </footer>
  );
}
