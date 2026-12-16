"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import CurrencySelect from "./CurrencySelect";

const links = [
  { href: "/", label: "Dashboard" },
  { href: "/transactions", label: "Transactions" },
  { href: "/rules", label: "Rules" },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <header className="navbar">
      <span className="brand">FraudLens</span>
      <nav aria-label="Main">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className={pathname === l.href ? "active" : ""} aria-current={pathname === l.href ? "page" : undefined}>
            {l.label}
          </Link>
        ))}
      </nav>
      <CurrencySelect />
    </header>
  );
}
