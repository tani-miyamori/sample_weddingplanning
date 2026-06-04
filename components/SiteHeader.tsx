"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "Home", jp: "ホーム" },
  { href: "/works", label: "Works", jp: "実績" },
  { href: "/about", label: "About", jp: "私たち" },
  { href: "/contact", label: "Contact", jp: "ご相談" },
];

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-rosegold/10 bg-milk/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="group flex flex-col leading-none">
          <span className="font-serif text-2xl tracking-[0.18em] text-gilt">
            Aria
          </span>
          <span className="mt-1 text-[0.6rem] tracking-[0.45em] text-ink-soft">
            WEDDING PRODUCE
          </span>
        </Link>

        <nav className="flex items-center gap-7 sm:gap-9">
          {NAV.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group relative font-serif text-sm tracking-[0.12em] text-ink transition-colors hover:text-rosegold"
              >
                {item.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-px bg-gradient-to-r from-rosegold-light to-rosegold transition-all duration-500 ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
