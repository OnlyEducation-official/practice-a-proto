export function CtaInvite() {
  return (
    <section className="relative border-t border-border px-6 lg:px-10">
      <div className="relative mx-auto max-w-[1440px] pb-32 pt-36">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-6">
            <span className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
              <span className="h-px w-8 bg-muted-foreground" />— 05 / Invitation
            </span>
            <h2
              className="m-0 font-serif font-light leading-[0.95] tracking-[-0.03em]"
              style={{ fontSize: "clamp(40px, 6vw, 88px)" }}
            >
              Have a site,
              <br />a brief, or
              <br />a <em className="italic font-light text-muted-foreground">slow idea?</em>
            </h2>
            <p className="m-0 max-w-[440px] font-sans text-[15px] font-light leading-[1.75] text-neutral-300">
              We accept a small number of new commissions each year. Send a few
              lines about the place, the people and what you&apos;d like to make
              — we&apos;ll write back.
            </p>
            <div className="mt-2 flex flex-wrap gap-5">
              <a
                href="#"
                className="cta-solid inline-flex items-center gap-3.5 border border-foreground px-6 py-4 font-mono text-[11px] uppercase tracking-[0.24em] text-foreground transition-colors duration-300 hover:bg-foreground hover:text-background"
              >
                Begin a Project ↗
              </a>
              <a
                href="#"
                className="cta-ghost inline-flex items-center gap-3.5 border border-[#404040] px-6 py-4 font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground transition-colors duration-300 hover:border-foreground hover:text-foreground"
              >
                Download Studio Profile — PDF
              </a>
            </div>
          </div>

          <div className="relative">
            <div
              className="ph relative h-auto w-full"
              style={{ aspectRatio: "1 / 1" }}
            >
              <span className="ph-corner">— STUDIO / MODEL</span>
              <span className="ph-corner br">1:1 · B&amp;W</span>
              <span className="ph-x" />
              IMG · MODEL PLATE
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
