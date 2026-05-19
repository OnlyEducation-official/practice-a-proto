type Cell = { k: string; v: React.ReactNode; sub: string };

const cells: Cell[] = [
  { k: "Year", v: "2025", sub: "Commission 2022" },
  { k: "Type", v: "Pavilion", sub: "Civic / Reading" },
  { k: "Status", v: "Completed", sub: "Opened Oct 2025" },
  { k: "Location", v: "Reykjavík", sub: "Iceland · IS" },
  { k: "Area", v: "240 m²", sub: "2,583 sq ft" },
  {
    k: "Budget",
    v: <em className="italic text-muted-foreground">Undisclosed</em>,
    sub: "Public + Private",
  },
  { k: "Client", v: "City of Reykjavík", sub: "Public" },
  { k: "Awards", v: "RIBA · 2025", sub: "Shortlist" },
  { k: "Lead", v: "M. Holt", sub: "Principal" },
  { k: "Team", v: "07 people", sub: "2022 — 2025" },
  { k: "Engineer", v: "Verkís", sub: "Structural" },
  {
    k: "Photography",
    v: <em className="italic text-muted-foreground">Lárus Sigurðsson</em>,
    sub: "all rights",
  },
];

export function DetailDatasheet() {
  return (
    <section className="relative border-b border-border px-6 py-[90px] lg:px-10">
      <div className="relative mx-auto max-w-[1440px]">
        <div className="mb-9 flex items-center gap-3.5 font-mono text-[11px] uppercase tracking-[0.28em] text-muted-foreground before:h-px before:w-8 before:bg-muted-foreground before:content-['']">
          —
          <b className="font-medium text-foreground">02</b>
          <span>/ Project Datasheet · Specifications</span>
        </div>
        <div className="grid grid-cols-2 gap-8 border-y border-border py-8 sm:grid-cols-3 lg:grid-cols-6">
          {cells.map((c) => (
            <div key={c.k} className="flex flex-col gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                {c.k}
              </span>
              <span className="font-serif text-[24px] font-light leading-[1.05] tracking-[-0.015em] text-foreground">
                {c.v}
              </span>
              <span className="font-mono text-[10px] tracking-[0.18em] text-[#737373]">
                {c.sub}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
