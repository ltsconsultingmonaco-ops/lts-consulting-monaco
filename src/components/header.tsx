import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/config/site";

const navItems = [
  { href: "#prestations", label: "Prestations" },
  { href: "#process", label: "Process" },
  { href: "#tarifs", label: "Tarifs" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 py-4 border-b border-gold-700/40 bg-ink-900">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-10">
        <Link href="/" className="flex items-center">
          <Image
            src="/logo-lts.png"
            alt={`${SITE.brand} logo`}
            width={520}
            height={140}
            className="h-16 w-auto object-contain md:h-20"
            priority
          />
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-sand-100 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-gold-300">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
