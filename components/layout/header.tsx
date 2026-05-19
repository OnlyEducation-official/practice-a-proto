"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/shared/logo";

const navItems = [
  { label: "Home", href: "#", active: true },
  { label: "Architect", href: "/projects/architect" },
  { label: "Interior", href: "/projects/interior" },
  { label: "Planning", href: "/projects/planning" },
  { label: "Landscape", href: "/projects/landscape" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    document.addEventListener("scroll", onScroll, { passive: true });
    return () => document.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-[60] flex items-center justify-between border-b px-6 lg:px-10 ${
        scrolled
          ? "border-border bg-black/55 py-4 backdrop-blur-md backdrop-saturate-150"
          : "border-transparent py-5"
      }`}
    >
      <Logo />

      <nav
        aria-label="Primary"
        className="hidden items-center gap-9 lg:flex"
      >
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className={`nav-link font-sans text-[11px] font-normal uppercase tracking-[0.24em] text-foreground ${
              item.active ? "active" : ""
            }`}
          >
            {item.label}
          </a>
        ))}
        <a
          href="#"
          className="ml-2 border border-foreground px-3.5 py-2.5 font-sans text-[10px] uppercase tracking-[0.24em] text-foreground"
        >
          Enquire ↗
        </a>
      </nav>
    </header>
  );
}
