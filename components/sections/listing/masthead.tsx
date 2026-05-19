"use client";

import Link from "next/link";

type Discipline = { label: string; count: string };

const disciplines: Discipline[] = [
  { label: "All", count: "41" },
  { label: "Residential", count: "12" },
  { label: "Commercial", count: "08" },
  { label: "Interior", count: "15" },
  { label: "Landscape", count: "06" },
];

type Props = {
  view: "grid" | "list";
  setView: (v: "grid" | "list") => void;
  active: string;
  setActive: (label: string) => void;
};

export function ListingMasthead({ view, setView, active, setActive }: Props) {
  return (
    <section className="relative px-6 lg:px-10">
      <div className="relative mx-auto max-w-[1440px] pb-20 pt-[160px]">
        {/* Breadcrumbs */}
        <div className="mb-12 flex items-center gap-3.5 font-mono text-[10.5px] uppercase tracking-[0.28em] text-muted-foreground">
          <Link href="/" className="hover:text-foreground">
            Practice
          </Link>
          <span className="opacity-50">/</span>
          <span className="text-foreground">Projects</span>
          <span className="opacity-50">/</span>
          <span style={{ color: "#737373" }}>Index · 2014—2026</span>
        </div>

        {/* Title row */}
        <div className="grid grid-cols-1 items-end gap-10 border-b border-border pb-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <h1
            className="m-0 font-serif font-light leading-[0.9] tracking-[-0.04em]"
            style={{ fontSize: "clamp(64px, 11vw, 176px)" }}
          >
            <span className="mb-9 block font-mono text-[11px] font-normal not-italic uppercase tracking-[0.32em] text-muted-foreground">
              — Index · 41 Works · 12 Countries
            </span>
            Projects{" "}
            <em className="font-light italic text-muted-foreground">
              &amp;
              <br />
              Places.
            </em>
          </h1>

          <div className="flex max-w-[380px] flex-col gap-4 pb-3.5 lg:justify-self-end">
            <span className="h-px w-12 bg-foreground/60" />
            <p className="m-0 font-sans text-[14px] font-light leading-[1.75] tracking-[0.005em] text-neutral-300">
              A working catalogue of completed and ongoing work — residential,
              civic, interior and landscape. Indexed by year, geography and
              discipline.
            </p>
            <div className="mt-2 flex gap-8 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              <span>
                <b className="mb-0.5 block font-serif text-[36px] font-light italic leading-none tracking-[-0.02em] text-foreground">
                  41
                </b>
                Built
              </span>
              <span>
                <b className="mb-0.5 block font-serif text-[36px] font-light italic leading-none tracking-[-0.02em] text-foreground">
                  06
                </b>
                Ongoing
              </span>
              <span>
                <b className="mb-0.5 block font-serif text-[36px] font-light italic leading-none tracking-[-0.02em] text-foreground">
                  12
                </b>
                Countries
              </span>
            </div>
          </div>
        </div>

        {/* Filter bar */}
        <div className="mt-0 flex flex-wrap items-center justify-between gap-8 border-b border-border py-5 font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-3 text-[#737373]">— Discipline /</span>
            {disciplines.map((d) => {
              const on = active === d.label;
              return (
                <button
                  key={d.label}
                  type="button"
                  onClick={() => setActive(d.label)}
                  className={`border px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.22em] transition-[color,border-color,background] duration-200 ${
                    on
                      ? "border-foreground bg-foreground text-background"
                      : "border-border text-muted-foreground hover:border-muted-foreground hover:text-foreground"
                  }`}
                >
                  {d.label}
                  <span className="ml-2 text-[9px] opacity-70">{d.count}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-6">
            <div className="flex border border-border" role="tablist" aria-label="View mode">
              <button
                type="button"
                onClick={() => setView("grid")}
                className={`border-none px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.22em] ${
                  view === "grid" ? "bg-foreground text-background" : "text-muted-foreground"
                }`}
              >
                ▦ Grid
              </button>
              <button
                type="button"
                onClick={() => setView("list")}
                className={`border-l border-border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.22em] ${
                  view === "list" ? "bg-foreground text-background" : "text-muted-foreground"
                }`}
              >
                ≡ List
              </button>
            </div>
            <div className="flex items-center gap-2.5">
              <span>Sort · Recent</span>
              <span className="inline-flex flex-col text-[8px] leading-[0.5] text-muted-foreground">
                <b>▲</b>
                <b>▼</b>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
