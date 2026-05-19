export function DetailNarrative() {
  return (
    <section className="relative border-b border-border px-6 py-[140px] lg:px-10">
      <div className="relative mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[auto_1fr] lg:gap-20">
          <div className="flex min-w-[160px] flex-col gap-4 border-b border-border pb-6 font-mono text-[11px] uppercase tracking-[0.28em] text-muted-foreground lg:border-b-0 lg:border-r lg:pb-0 lg:pr-12">
            <span>
              <b className="font-medium text-foreground">—</b> 03 / Essay
            </span>
            <span>
              Lat <b className="font-medium text-foreground">64.146° N</b>
            </span>
            <span>
              Lon <b className="font-medium text-foreground">21.940° W</b>
            </span>
            <span>
              Elev <b className="font-medium text-foreground">06 m</b>
            </span>
            <span>
              Reading <b className="font-medium text-foreground">4 min</b>
            </span>
          </div>
          <div className="flex max-w-[780px] flex-col gap-6">
            <p
              className="m-0 font-serif font-light italic leading-[1.25] tracking-[-0.015em] text-foreground"
              style={{
                fontSize: "clamp(28px, 3vw, 40px)",
              }}
            >
              <span className="float-left mr-3.5 mt-1.5 font-serif text-[1.6em] font-light not-italic leading-[0.85] text-foreground">
                A
              </span>
              timber lantern at the harbour&apos;s edge — a single room held by twelve oak posts, lit by the long arctic dusk. The pavilion was conceived as a winter reading room for the city library, a quiet civic threshold between the working harbour and the old quarter behind it.
            </p>
            <p className="m-0 font-sans text-[15.5px] font-light leading-[1.85] tracking-[0.005em] text-neutral-300">
              <span className="mr-1.5 font-mono text-[9.5px] uppercase tracking-[0.24em] text-muted-foreground">
                — I —
              </span>
              The brief asked for something modest. A room of perhaps three hundred square metres, open to the harbour, that could shelter readers, lectures and the occasional small recital. We responded with a single volume: 18 metres by 13 metres, held by twelve oak posts arranged on a 4.5-metre grid, with no internal walls.
            </p>
            <p className="m-0 font-sans text-[15.5px] font-light leading-[1.85] tracking-[0.005em] text-neutral-300">
              The eastern wall is open. A full-height glazing line — twelve panes corresponding to twelve bays — frames the harbour as a single, slowly-moving picture. In winter the room receives less than five hours of direct light; the orientation is calibrated so that the December sun grazes the western wall at its lowest, briefly turning the entire interior a tobacco-warm gold.
            </p>
            <p className="m-0 font-sans text-[15.5px] font-light leading-[1.85] tracking-[0.005em] text-neutral-300">
              <span className="mr-1.5 font-mono text-[9.5px] uppercase tracking-[0.24em] text-muted-foreground">
                — II —
              </span>
              Structure is the architecture. The twelve oak posts, milled from a single grove in Finland, carry a slatted spruce ceiling of seventy-two beams. There is no ornament. The floor is poured concrete, scored on the same 4.5-metre module. The walls — those that exist — are limewashed plaster on cross-laminated timber.
            </p>
            <p className="m-0 font-sans text-[15.5px] font-light leading-[1.85] tracking-[0.005em] text-neutral-300">
              What we did not do is more important than what we did. We did not orient the building to the iconic mountain to the north. We did not raise it on a plinth, although the harbour wall offered a tempting one. We did not articulate the entrance. The pavilion is entered through a low cut in the western wall; you stoop slightly and then you are inside, with the bay laid out before you. A small civic gesture, made carefully.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
