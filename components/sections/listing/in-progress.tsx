type Row = {
  year: string;
  phase: string;
  titlePre?: string;
  titleEm?: string;
  titlePost?: string;
  small: string;
  meta: string;
  pct: number;
  pctLabel: string;
};

const rows: Row[] = [
  {
    year: "2026",
    phase: "SCHEMATIC",
    titlePre: "Kasai Hall ",
    titleEm: "—",
    titlePost: " East Wing",
    small: "Tokyo · Japan · Phase II Cultural Block",
    meta: "An extension to the original 2024 hall — a sunken theatre, a courtyard of plum trees, and a reading garden facing south.",
    pct: 42,
    pctLabel: "Design Dev.",
  },
  {
    year: "2026",
    phase: "CONSTRUCTION",
    titleEm: "Maritime",
    titlePost: " Library",
    small: "Ravenna · Italy · Civic / Public",
    meta: "A reading room cantilevered over the Adriatic — concrete, weathered copper and a continuous southern terrace.",
    pct: 78,
    pctLabel: "On Site",
  },
  {
    year: "2027",
    phase: "DESIGN DEV.",
    titlePre: "Glen Almond ",
    titleEm: "Bothy",
    small: "Perthshire · Scotland · Residential",
    meta: "A single-room dwelling built from local granite — a deliberately small house for a long writer's retreat.",
    pct: 26,
    pctLabel: "Planning",
  },
  {
    year: "2027",
    phase: "CONCEPT",
    titlePre: "Kallisto ",
    titleEm: "Observatory",
    small: "Crete · Greece · Research / Civic",
    meta: "A research station for the Hellenic Astronomical Society — twelve concrete vaults aligned to the equinoctial sky.",
    pct: 12,
    pctLabel: "Brief",
  },
  {
    year: "2028",
    phase: "FEASIBILITY",
    titleEm: "Vinland",
    titlePost: " Vineyard",
    small: "Nova Scotia · Canada · Landscape / Residence",
    meta: "A working vineyard at the limit of the growing zone — earthworks first, buildings second, a quiet refusal of the picturesque.",
    pct: 6,
    pctLabel: "Site Studies",
  },
];

export function InProgressStrip() {
  return (
    <section className="drafting-grid relative overflow-hidden border-t border-border px-6 lg:px-10">
      <div className="relative mx-auto max-w-[1440px] pb-24 pt-28">
        <div className="mb-16 grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <h2
            className="m-0 font-serif font-light italic leading-[0.9] tracking-[-0.04em]"
            style={{ fontSize: "clamp(48px, 9vw, 140px)" }}
          >
            <span className="mb-7 block font-mono text-[11px] font-normal not-italic uppercase tracking-[0.32em] text-muted-foreground">
              — 04 / On The Drawing Board
            </span>
            In <em className="italic">Progress.</em>
          </h2>
          <div className="flex max-w-[380px] flex-col gap-3.5 pb-3.5 lg:justify-self-end">
            <span className="h-px w-12 bg-foreground/60" />
            <p className="m-0 font-sans text-[14px] font-light leading-[1.75] text-neutral-300">
              A short index of unfinished work — drawings still in motion, sites
              still under negotiation, models still on tables. Status updated
              quarterly.
            </p>
          </div>
        </div>

        <div className="relative">
          {rows.map((r, i) => (
            <article
              key={i}
              className={`progress-row relative grid items-start gap-5 border-t border-border py-8 lg:grid-cols-[120px_1fr_1.2fr_160px_60px] lg:gap-9 ${
                i === rows.length - 1 ? "border-b border-border" : ""
              }`}
            >
              <div className="pt-4 font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                <b className="mb-1.5 block text-[13px] font-medium text-foreground">
                  {r.year}
                </b>
                {r.phase}
              </div>
              <h3
                className="progress-title m-0 font-serif font-light leading-none tracking-[-0.025em] text-foreground"
                style={{ fontSize: "clamp(28px, 3.8vw, 56px)" }}
              >
                {r.titlePre}
                {r.titleEm && <em className="italic">{r.titleEm}</em>}
                {r.titlePost}
                <small className="mt-3.5 block font-mono text-[10px] font-normal uppercase tracking-[0.24em] text-muted-foreground">
                  {r.small}
                </small>
              </h3>
              <div className="pt-4 font-sans text-[13px] font-light leading-[1.7] text-neutral-300">
                {r.meta}
              </div>
              <div className="pt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                <b className="mb-1 block text-[13px] font-medium text-foreground">
                  {r.pct < 10 ? `0${r.pct}%` : `${r.pct}%`}
                </b>
                {r.pctLabel}
                <div className="relative mt-2.5 h-px overflow-hidden bg-border">
                  <i
                    className="absolute left-0 top-0 block h-full bg-foreground"
                    style={{ width: `${r.pct}%` }}
                  />
                </div>
              </div>
              <span className="pt-4 text-right font-mono text-[13px] text-foreground/60">
                ↗
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
