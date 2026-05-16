type Row = {
  year: string;
  status: string;
  title: React.ReactNode;
  meta: string;
  desc: string;
  indent: 1 | 2 | 3 | 4 | 5 | 6;
  watermark?: string;
  watermarkSide?: "right" | "left";
};

const rows: Row[] = [
  {
    year: "2025",
    status: "WINNER · OPEN",
    title: (
      <>
        <em className="italic font-light">Hafnarhús</em>
        <br />
        Pavilion
      </>
    ),
    meta: "Reykjavík · Iceland · Open Invitation",
    desc:
      "A timber lantern at the harbour's edge — a single room held by twelve oak posts, lit by the long arctic dusk.",
    indent: 1,
    watermark: "25",
    watermarkSide: "right",
  },
  {
    year: "2024",
    status: "SHORTLIST",
    title: (
      <>
        North Bank
        <br />
        Riverwalk Bridge
      </>
    ),
    meta: "London · UK · Open Competition",
    desc:
      "A pedestrian crossing read as a horizon line — concrete, weathered steel, and the surface of the Thames as floor.",
    indent: 2,
  },
  {
    year: "2024",
    status: "FINALIST",
    title: (
      <>
        Kasai
        <br />
        <em className="italic font-light">Cultural Hall</em>
      </>
    ),
    meta: "Tokyo · Japan · Invited",
    desc:
      "A civic room composed entirely of thresholds. Twelve doors, no walls, one continuous floor of polished stone.",
    indent: 3,
    watermark: "24",
    watermarkSide: "left",
  },
  {
    year: "2023",
    status: "FINALIST",
    title: (
      <>
        Sound Quarry
        <br />
        Concert House
      </>
    ),
    meta: "Carrara · Italy · International Open",
    desc:
      "A performance hall cut into the marble cliff — the geology becomes the acoustic instrument.",
    indent: 4,
  },
  {
    year: "2023",
    status: "HONOURABLE MENTION",
    title: (
      <>
        <em className="italic font-light">House on the</em>
        <br />
        Headland
      </>
    ),
    meta: "Connemara · Ireland · Open Ideas",
    desc:
      "A small dwelling that disappears against the cliff. Read from the sea it is rock; from the land, only sky.",
    indent: 5,
  },
  {
    year: "2022",
    status: "COMMENDED",
    title: (
      <>
        Five Yard
        <br />
        Studios
      </>
    ),
    meta: "Margate · UK · Open Competition",
    desc:
      "Five identical artist studios, each rotated nine degrees — together they describe an open palm to the sea.",
    indent: 6,
    watermark: "22",
    watermarkSide: "right",
  },
];

const indentMap: Record<Row["indent"], string> = {
  1: "lg:ml-0",
  2: "lg:ml-[96px]",
  3: "lg:ml-[48px]",
  4: "lg:ml-[172px]",
  5: "lg:ml-[24px]",
  6: "lg:ml-[128px]",
};

export function CompetitionsSection() {
  return (
    <section className="drafting-grid relative overflow-hidden border-t border-border px-6 lg:px-10">
      {/* Drafting corner ticks (hidden on mobile via responsive utility) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-10 top-[120px] z-[2] hidden h-[18px] w-[18px] border border-foreground/50 border-b-0 border-r-0 lg:block"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-10 top-[120px] z-[2] hidden h-[18px] w-[18px] border border-foreground/50 border-b-0 border-l-0 lg:block"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[100px] left-10 z-[2] hidden h-[18px] w-[18px] border border-foreground/50 border-r-0 border-t-0 lg:block"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[100px] right-10 z-[2] hidden h-[18px] w-[18px] border border-foreground/50 border-l-0 border-t-0 lg:block"
      />

      <div className="relative mx-auto max-w-[1440px] pb-32 pt-36 lg:pb-36 lg:pt-44">
        {/* Head */}
        <div className="relative mb-12 grid grid-cols-1 items-end gap-6 lg:mb-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <h2 className="m-0 font-serif italic font-light leading-[0.85] tracking-[-0.05em] text-[clamp(72px,12vw,196px)]">
            <span className="mb-7 block font-mono not-italic text-[11px] font-normal uppercase tracking-[0.3em] text-muted-foreground">
              — 04 / Competitions · 2014 — 2026
            </span>
            Competi-
            <br />
            tions
            <span className="font-light italic text-muted-foreground text-[0.7em]">.</span>
          </h2>
          <div className="flex max-w-[380px] flex-col gap-3.5 pb-3.5 lg:justify-self-end">
            <span className="h-px w-12 bg-foreground opacity-60" />
            <p className="m-0 font-sans text-sm font-light leading-[1.75] tracking-[0.005em] text-neutral-400">
              A continuing record of speculative work. Each entry an essay in matter
              and light — investigations made not to be built, but to learn what
              could be.
            </p>
            <p className="m-0 font-sans text-sm font-light leading-[1.75] tracking-[0.005em] text-neutral-400">
              Exhibited as drawings, not photographs.
            </p>
          </div>
        </div>

        {/* Technical strip */}
        <div
          aria-hidden="true"
          className="mb-20 flex flex-wrap items-center justify-between gap-6 border-y border-border py-3.5 font-mono text-[10.5px] uppercase tracking-[0.24em] text-muted-foreground lg:mb-24"
        >
          {[
            { label: "N 51°30′24″", rotated: true },
            { label: "W 0°05′09″", rotated: false },
            { label: "SHEET 01 / 06", rotated: true },
            { label: "SCALE 1 : 1", rotated: false },
            { label: "FOLIO · MMXXVI", rotated: true },
          ].map((s) => (
            <span
              key={s.label}
              className="inline-flex items-center gap-2.5 whitespace-nowrap"
            >
              <span
                className={`inline-block h-1.5 w-1.5 border border-muted-foreground ${
                  s.rotated ? "rotate-45" : ""
                }`}
              />
              {s.label}
            </span>
          ))}
        </div>

        {/* Wall */}
        <div className="relative flex flex-col">
          {/* Vertical INDEX rail (desktop only) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[-28px] top-[46%] hidden -translate-y-1/2 rotate-180 items-center gap-4 font-mono text-[10px] uppercase tracking-[0.5em] text-muted-foreground lg:flex"
            style={{ writingMode: "vertical-rl" }}
          >
            INDEX / 2014 — 2026
            <span className="block h-[60px] w-px bg-muted-foreground" />
          </div>

          {rows.map((row, idx) => (
            <article
              key={`${row.year}-${idx}`}
              className={`comp-row relative grid items-start gap-6 border-t border-border py-10 last:border-b lg:grid-cols-[160px_1fr_280px] lg:gap-12 ${indentMap[row.indent]}`}
            >
              {row.watermark && (
                <span
                  aria-hidden="true"
                  className={`watermark-stroke float-y pointer-events-none absolute z-[1] m-0 font-serif italic font-light leading-[0.8] tracking-[-0.05em] text-[clamp(180px,22vw,340px)] ${
                    row.watermarkSide === "left"
                      ? "left-[-60px] top-[-60px]"
                      : "right-[-30px] top-[-40px]"
                  }`}
                >
                  {row.watermark}
                </span>
              )}

              <div className="relative z-[2] flex flex-col gap-1.5 pt-5 font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground before:mb-1.5 before:block before:h-px before:w-4 before:bg-muted-foreground before:content-['']">
                <b className="text-sm font-medium tracking-[0.18em] text-foreground">
                  {row.year}
                </b>
                <i className="not-italic text-foreground/55">{row.status}</i>
              </div>

              <h3 className="comp-title relative z-[2] m-0 font-serif font-light leading-[0.95] tracking-[-0.025em] text-foreground text-[clamp(40px,5.6vw,84px)]">
                {row.title}
                <small className="mt-4 block font-mono text-[10px] font-normal uppercase tracking-[0.24em] text-muted-foreground">
                  {row.meta}
                </small>
              </h3>

              <p className="relative z-[2] m-0 col-span-full pt-1.5 font-sans text-[13px] font-light leading-[1.75] tracking-[0.005em] text-neutral-500 before:mb-3 before:block before:h-px before:w-6 before:bg-muted-foreground before:content-[''] lg:col-span-1 lg:pt-5">
                {row.desc}
              </p>
            </article>
          ))}
        </div>

        {/* Foot */}
        <div className="mt-20 grid grid-cols-1 items-center gap-5 border-t border-border pt-7 font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground lg:grid-cols-[auto_1fr_auto] lg:gap-10">
          <div>
            <b className="mr-4 align-[-14px] font-serif italic text-[64px] font-light leading-none tracking-[-0.02em] text-foreground">
              27
            </b>
            Entries since 2014
          </div>
          <div className="text-left lg:text-center">— 14 Prizes · 9 Exhibitions —</div>
          <a
            href="#"
            className="archive-link inline-flex items-center gap-3.5 border-b border-foreground pb-2 text-foreground"
          >
            View Complete Archive ↗
          </a>
        </div>
      </div>
    </section>
  );
}
