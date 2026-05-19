export function FeaturedProject() {
  return (
    <section className="relative px-6 lg:px-10">
      <div className="relative mx-auto max-w-[1440px] pb-32">
        <div className="mb-7 flex items-center gap-3.5 font-mono text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
          <span className="h-px w-6 bg-muted-foreground" />
          <b className="font-medium text-foreground">FEATURED · 01 / 41</b>
          <span style={{ color: "#737373" }}>— Spotlight Project of the Month</span>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div className="relative">
            <div
              className="ph relative h-full min-h-[420px] w-full lg:min-h-[520px]"
              style={{ aspectRatio: "5 / 4" }}
            >
              <span className="ph-corner">— PROJ / 01</span>
              <span className="ph-corner br">5:4 · DUSK</span>
              <span className="ph-x" />
              IMG · 2400×1920
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 py-6">
            <h2
              className="m-0 font-serif font-light leading-[0.95] tracking-[-0.03em]"
              style={{ fontSize: "clamp(40px, 5.5vw, 84px)" }}
            >
              <em className="font-light italic text-foreground">Hafnarhús</em>
              <br />
              Pavilion
              <small className="mt-6 block font-mono text-[11px] font-normal not-italic uppercase tracking-[0.28em] text-muted-foreground">
                Reykjavík · Iceland · 2025
              </small>
            </h2>

            <p className="m-0 max-w-[420px] font-sans text-[15px] font-light leading-[1.75] text-neutral-300">
              A timber lantern at the harbour&apos;s edge — a single room held
              by twelve oak posts, lit by the long arctic dusk. Built as a
              winter reading room for the city library, the pavilion&apos;s open
              eastern wall reframes the bay as a single contemplative window.
            </p>

            <div className="grid grid-cols-2 gap-x-7 gap-y-4 border-t border-border pt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              <span>
                <b className="mb-1 block text-[11px] font-medium tracking-[0.22em] text-foreground">
                  Discipline
                </b>
                Architecture · Civic
              </span>
              <span>
                <b className="mb-1 block text-[11px] font-medium tracking-[0.22em] text-foreground">
                  Status
                </b>
                Completed · 2025
              </span>
              <span>
                <b className="mb-1 block text-[11px] font-medium tracking-[0.22em] text-foreground">
                  Area
                </b>
                240 m²
              </span>
              <span>
                <b className="mb-1 block text-[11px] font-medium tracking-[0.22em] text-foreground">
                  Client
                </b>
                City of Reykjavík
              </span>
            </div>

            <a
              href="#"
              className="featured-cta inline-flex items-center gap-3.5 self-start border-b border-foreground pb-2 font-mono text-[11px] uppercase tracking-[0.28em] text-foreground"
            >
              Open Case Study ↗ <span>01 / 41</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
