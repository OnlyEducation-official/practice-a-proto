type Plate = {
  n: string;
  caption: string;
  meta: string;
  corner: string;
  cornerBr: string;
  body: string;
  span: number; // 12-col span
  ratio: string;
};

const plates: Plate[] = [
  {
    n: "01.",
    caption: "East elevation, harbour at dawn",
    meta: "5:4 · 3000×2400",
    corner: "— PLATE 01 / EAST ELEVATION",
    cornerBr: "5:4 · DAWN",
    body: "IMG · 3000×2400",
    span: 7,
    ratio: "5 / 4",
  },
  {
    n: "02.",
    caption: "Reading hall, looking south",
    meta: "4:5",
    corner: "— 02",
    cornerBr: "4:5",
    body: "IMG · INTERIOR",
    span: 5,
    ratio: "4 / 5",
  },
  {
    n: "03.",
    caption: "Oak post, base detail",
    meta: "3:4",
    corner: "— 03 / DETAIL",
    cornerBr: "3:4",
    body: "IMG · POST · DETAIL",
    span: 4,
    ratio: "3 / 4",
  },
  {
    n: "04.",
    caption: "Slatted spruce ceiling",
    meta: "3:4",
    corner: "— 04",
    cornerBr: "3:4",
    body: "IMG · CEILING",
    span: 4,
    ratio: "3 / 4",
  },
  {
    n: "05.",
    caption: "December dusk, 14:42",
    meta: "3:4",
    corner: "— 05",
    cornerBr: "3:4 · DUSK",
    body: "IMG · DUSK",
    span: 4,
    ratio: "3 / 4",
  },
  {
    n: "06.",
    caption: "Full-bleed panorama — night, looking east across the bay",
    meta: "16:9 · panorama",
    corner: "— PLATE 06 / NIGHT",
    cornerBr: "16:9 · CINEMA",
    body: "IMG · 5760×3240 · PANORAMA",
    span: 12,
    ratio: "16 / 9",
  },
  {
    n: "07.",
    caption: "North approach from old harbour",
    meta: "4:3",
    corner: "— 07 / NORTH",
    cornerBr: "4:3",
    body: "IMG · CONTEXT",
    span: 6,
    ratio: "4 / 3",
  },
  {
    n: "08.",
    caption: "Working model, 1:50 — oak & basswood",
    meta: "4:3",
    corner: "— 08",
    cornerBr: "4:3 · MODEL",
    body: "IMG · 1:50 MODEL",
    span: 6,
    ratio: "4 / 3",
  },
];

export function DetailGallery() {
  return (
    <section className="relative border-b border-border px-6 py-[140px] lg:px-10">
      <div className="relative mx-auto max-w-[1440px]">
        <div className="mb-12 grid grid-cols-1 items-baseline gap-4 border-b border-border pb-3.5 lg:grid-cols-[auto_1fr_auto] lg:gap-8">
          <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
            — <b className="font-medium text-foreground">04</b> / Photography
          </span>
          <h2
            className="m-0 font-serif font-light leading-none tracking-[-0.025em]"
            style={{ fontSize: "clamp(36px, 4vw, 64px)" }}
          >
            Selected <em className="font-light italic">views.</em>
          </h2>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            12 Plates · MMXXV
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-6 lg:grid-cols-12">
          {plates.map((p) => (
            <figure
              key={p.n}
              className="relative m-0"
              style={{ gridColumn: `span ${p.span}` }}
            >
              <div
                className="ph relative w-full"
                style={{ aspectRatio: p.ratio }}
              >
                <span className="ph-corner">{p.corner}</span>
                <span className="ph-corner br">{p.cornerBr}</span>
                <span className="ph-x" />
                {p.body}
              </div>
              <figcaption className="mt-2.5 flex items-baseline justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                <b className="font-medium text-foreground">{p.n}</b>
                <em className="not-italic text-[#737373]">{p.caption}</em>
                <span>{p.meta}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DetailPullQuote() {
  return (
    <section className="relative border-b border-border px-6 py-[140px] text-center lg:px-10">
      <span className="pointer-events-none absolute left-1/2 top-8 h-12 w-px -translate-x-1/2 bg-white/50" />
      <div className="relative mx-auto max-w-[1440px]">
        <div className="mb-16 font-mono text-[10px] uppercase tracking-[0.32em] text-muted-foreground">
          — Essay / Marginal Note
        </div>
        <blockquote
          className="mx-auto m-0 max-w-[1080px] font-serif font-light italic leading-[1.05] tracking-[-0.025em]"
          style={{ fontSize: "clamp(36px, 5.5vw, 82px)" }}
        >
          <span className="italic text-muted-foreground">&ldquo;</span>What we did not
          <br />
          do is more important
          <br />
          than <em className="italic">what we did.</em>
          <span className="italic text-muted-foreground">&rdquo;</span>
        </blockquote>
        <div className="mt-16 inline-flex flex-col items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.28em] text-muted-foreground before:mb-2.5 before:h-px before:w-6 before:bg-muted-foreground before:content-['']">
          <b className="font-serif text-[18px] font-normal italic tracking-[-0.01em] text-foreground normal-case">
            Maren Holt
          </b>
          <span>Founding Principal · 2025</span>
        </div>
      </div>
    </section>
  );
}
