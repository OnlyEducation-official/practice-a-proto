type Material = {
  n: string;
  tag: string;
  swatch: string; // CSS style key
  name: React.ReactNode;
  small: string;
  note: string;
  src: string;
  loc: string;
  date: string;
};

const swatchBg: Record<string, string> = {
  s1: "repeating-linear-gradient(135deg, rgba(255,255,255,.07) 0 1px, transparent 1px 8px), #0a0a0a",
  s2: "repeating-linear-gradient(180deg, rgba(255,255,255,.08) 0 1px, transparent 1px 6px), #0a0a0a",
  s3: "radial-gradient(rgba(255,255,255,.16) 1px, transparent 1px) 0 0/8px 8px, #0a0a0a",
  s4: "linear-gradient(135deg, rgba(255,255,255,.16), rgba(255,255,255,.02)), #0a0a0a",
  s5: "repeating-linear-gradient(45deg, rgba(255,255,255,.1) 0 2px, transparent 2px 14px), #0a0a0a",
};

const materials: Material[] = [
  {
    n: "— 01",
    tag: "A · OAK",
    swatch: "s4",
    name: "European Oak",
    small: "Quercus robur · Untreated",
    note: "Twelve structural posts, milled from a single 80-year stand near Mikkeli. Surfaces hand-planed and finished with raw linseed.",
    src: "Suomen Tammi",
    loc: "Mikkeli · Finland",
    date: "Specified 03 / 2023",
  },
  {
    n: "— 02",
    tag: "B · SPRUCE",
    swatch: "s5",
    name: (
      <>
        <em className="italic text-muted-foreground">Slatted</em> Spruce
      </>
    ),
    small: "Picea abies · 72 beams",
    note: "Ceiling of 72 narrow beams at 60mm centres. Sawn green, kiln-dried, and oiled in situ once installed.",
    src: "Stora Enso",
    loc: "Värmland · Sweden",
    date: "Installed 06 / 2024",
  },
  {
    n: "— 03",
    tag: "C · CONCRETE",
    swatch: "s2",
    name: "Concrete Floor",
    small: "Scored · 4.5m grid",
    note: "Single pour, 220mm slab with hydronic heating. Scored on the structural grid; surface ground to 200-grit, then waxed.",
    src: "Steypustöðin",
    loc: "Reykjavík · IS",
    date: "Poured 09 / 2024",
  },
  {
    n: "— 04",
    tag: "D · LIMEWASH",
    swatch: "s3",
    name: (
      <>
        Limewash <em className="italic text-muted-foreground">Plaster</em>
      </>
    ),
    small: "NHL 3.5 · CLT substrate",
    note: "Three coats over a render coat. Pigmented with raw chalk; intentionally allowed to spot under weather.",
    src: "Kalkfärger",
    loc: "Gotland · Sweden",
    date: "Applied 08 / 2024",
  },
  {
    n: "— 05",
    tag: "E · GLASS",
    swatch: "s1",
    name: "Triple Glazing",
    small: "Low-iron · 12 panes",
    note: "Twelve 3.0 × 4.2 m panes on the east elevation. Argon-filled triple unit; visible light transmission 78%.",
    src: "Saint-Gobain",
    loc: "Compiègne · FR",
    date: "Glazed 11 / 2024",
  },
];

export function DetailMaterials() {
  return (
    <section className="relative border-b border-border px-6 py-[140px] lg:px-10">
      <div className="relative mx-auto max-w-[1440px]">
        <div className="mb-12 grid grid-cols-1 items-end gap-4 border-b border-border pb-3.5 lg:grid-cols-[auto_1fr] lg:gap-20">
          <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
            — <b className="font-medium text-foreground">06</b> / Materials &amp; Specification
          </span>
          <h2
            className="m-0 text-left font-serif font-light italic leading-none tracking-[-0.025em] lg:text-right"
            style={{ fontSize: "clamp(36px, 4vw, 64px)" }}
          >
            The <em className="italic">palette.</em>
          </h2>
        </div>

        <div className="flex flex-col">
          {materials.map((m) => (
            <div
              key={m.n}
              className="mat-row grid items-start gap-4 border-b border-border py-7 lg:grid-cols-[60px_240px_1fr_1.2fr_120px] lg:gap-8"
            >
              <span className="font-mono text-[11px] tracking-[0.24em] text-muted-foreground">
                {m.n}
              </span>
              <div className="relative h-20 overflow-hidden border border-[#404040]">
                <span
                  className="absolute inset-0"
                  style={{ background: swatchBg[m.swatch] }}
                />
                <span className="absolute bottom-2 left-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white/55">
                  {m.tag}
                </span>
              </div>
              <div>
                <div className="font-serif text-[28px] font-light leading-[1.05] tracking-[-0.02em] text-foreground">
                  {m.name}
                  <small className="mt-2 block font-mono text-[10px] font-normal uppercase tracking-[0.22em] text-muted-foreground">
                    {m.small}
                  </small>
                </div>
              </div>
              <p className="m-0 font-sans text-[13.5px] font-light leading-[1.7] text-neutral-300">
                {m.note}
              </p>
              <div className="text-right font-mono text-[10px] uppercase leading-[1.6] tracking-[0.22em] text-muted-foreground">
                <b className="block text-[11px] font-medium text-foreground">{m.src}</b>
                {m.loc}
                <br />
                {m.date}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
