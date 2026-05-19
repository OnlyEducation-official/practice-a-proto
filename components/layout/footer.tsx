import { Logo } from "@/components/shared/logo";
import Link from "next/link";

const footNav = [
  { label: "Home", num: "01", href: "/" },
  { label: "Architecture", num: "02", href: "/projects/architecture" },
  { label: "Interior", num: "03", italic: true, href: "/projects/interior" },
  { label: "Planning", num: "04", href: "/projects/planning" },
  { label: "Landscape", num: "05", href: "/projects/landscape" },
];

export function Footer() {
  return (
    <div className="px-6 pb-10 pt-20 lg:px-10">
      <div className="relative mx-auto max-w-[1440px]">
        <footer className="relative overflow-hidden rounded-[22px] border border-foreground bg-background p-7 lg:rounded-[32px] lg:p-12">
          {/* dashed inner ring */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[14px] rounded-[14px] border border-dashed border-foreground/15 lg:rounded-[22px]"
          />

          <div className="relative grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
            {/* MAP HERO */}
            <div
              className="relative min-h-[360px] overflow-hidden rounded-[18px] border border-foreground/50"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))",
              }}
              aria-label="Studio location map"
            >
              <span className="absolute left-3.5 top-3.5 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/55">
                — LOCATED
              </span>
              <span className="absolute right-3.5 top-3.5 text-right font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/55">
                SE1 / LDN
              </span>

              <svg
                viewBox="0 0 600 440"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute inset-0 h-full w-full"
              >
                <path d="M0 90 L600 130" stroke="rgba(255,255,255,.18)" />
                <path d="M0 200 L600 240" stroke="rgba(255,255,255,.18)" />
                <path d="M0 320 L600 350" stroke="rgba(255,255,255,.18)" />
                <path d="M0 50 L600 30" stroke="rgba(255,255,255,.1)" />
                <path d="M120 0 L150 440" stroke="rgba(255,255,255,.18)" />
                <path d="M300 0 L325 440" stroke="rgba(255,255,255,.18)" />
                <path d="M460 0 L490 440" stroke="rgba(255,255,255,.18)" />
                <path
                  d="M60 40 L540 40 L540 400 L60 400 Z"
                  stroke="rgba(255,255,255,.22)"
                  fill="none"
                  strokeDasharray="4 5"
                />
                <rect
                  x="180"
                  y="80"
                  width="100"
                  height="100"
                  stroke="rgba(255,255,255,.32)"
                  fill="rgba(255,255,255,.05)"
                />
                <rect
                  x="340"
                  y="240"
                  width="120"
                  height="120"
                  stroke="rgba(255,255,255,.32)"
                  fill="rgba(255,255,255,.05)"
                />
                <rect
                  x="80"
                  y="260"
                  width="80"
                  height="80"
                  stroke="rgba(255,255,255,.22)"
                  fill="none"
                />
                <path
                  d="M0 380 C 150 360, 280 420, 600 400"
                  stroke="rgba(255,255,255,.18)"
                  fill="none"
                  strokeWidth="1.5"
                />
              </svg>
              <span className="map-pin" style={{ left: "48%", top: "42%" }} />
              <span className="absolute bottom-3.5 left-3.5 rounded-full border border-foreground/30 bg-black/35 px-2.5 py-1.5 font-mono text-[10px] tracking-[0.18em] text-foreground/60">
                51.504° N · 0.086° W
              </span>
            </div>

            {/* RIGHT STACK */}
            <div className="flex flex-col justify-between gap-8 pl-2">
              <div className="flex items-start justify-between gap-6">
                <Logo markSize="md" />
                <div className="flex flex-col gap-1.5 text-right font-sans text-[13px] font-light leading-[1.5] text-neutral-400">
                  <b className="mb-1.5 block font-mono text-[10px] font-normal uppercase tracking-[0.24em] text-muted-foreground">
                    visit · post
                  </b>
                  <span>Practice Architecture</span>
                  <span>Unit 4 / Bermondsey Yard</span>
                  <span>London SE1 3UW</span>
                  <span className="mt-1 font-serif text-[22px] font-light tracking-[-0.01em] text-foreground">
                    +44 20 7946 0102
                  </span>
                </div>
              </div>

              <nav className="flex flex-col" aria-label="Footer">
                <div className="mb-3.5 flex items-center gap-2.5 border-b border-foreground/20 pb-3.5 font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground before:h-px before:w-4 before:bg-muted-foreground before:content-['']">
                  Studio · Pages
                </div>

                {footNav.map((item, i) => (
                  <Link
                    key={item.label}
                    href={item.href || "/"}
                    className={`foot-nav-link flex items-baseline justify-between border-b border-foreground/10 py-3.5 font-serif text-[28px] font-light leading-none tracking-[-0.02em] text-foreground transition-opacity hover:opacity-70 sm:text-[34px] ${
                      i === footNav.length - 1 ? "border-b-0" : ""
                    }`}
                  >
                    {item.italic ? (
                      <em className="italic font-light text-muted-foreground">
                        {item.label}
                      </em>
                    ) : (
                      item.label
                    )}

                    <span className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground">
                      ↗ {item.num}
                    </span>
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          <div className="relative mt-9 flex items-center justify-between gap-3 border-t border-foreground/20 pt-[18px] font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
            <span>© 2026 PRACTICE ARCHITECTURE</span>
            <span className="absolute left-1/2 -translate-x-1/2 text-center">
              ALL RIGHTS RESERVED
            </span>
            <span>↑ BACK TO TOP</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
