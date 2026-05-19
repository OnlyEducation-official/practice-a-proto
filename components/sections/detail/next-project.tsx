import Link from "next/link";

export function DetailNextProject() {
  return (
    <section className="relative border-b border-border px-6 pb-[140px] pt-[120px] lg:px-10">
      <div className="relative mx-auto max-w-[1440px]">
        <div className="mb-12 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.28em] text-muted-foreground">
          <Link
            href="#"
            aria-label="Previous"
            className="inline-flex items-center gap-3.5 border-b border-foreground pb-1.5 text-foreground"
          >
            <span>← Previous</span> <span>№ 00 · Aril Vineyard Estate</span>
          </Link>
          <span>№ 01 / 41</span>
          <span className="text-foreground">Next →</span>
        </div>

        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
          <div>
            <div
              className="ph relative w-full"
              style={{ aspectRatio: "5 / 4", minHeight: 360 }}
            >
              <span className="ph-corner">— NEXT / 02</span>
              <span className="ph-corner br">5:4</span>
              <span className="ph-x" />
              IMG · NEXT PROJECT
            </div>
          </div>
          <div className="flex flex-col gap-5 pb-6">
            <span className="flex items-center gap-3.5 font-mono text-[11px] uppercase tracking-[0.32em] text-muted-foreground before:h-px before:w-8 before:bg-muted-foreground before:content-['']">
              <b className="font-medium text-foreground">№ 02 / 41</b>
              <span>· 2025</span>
            </span>
            <h2
              className="m-0 font-serif font-light leading-[0.95] tracking-[-0.03em]"
              style={{ fontSize: "clamp(48px, 6vw, 96px)" }}
            >
              North Bank
              <br />
              <em className="font-light italic text-muted-foreground">Riverwalk</em> Bridge
            </h2>
            <div className="grid grid-cols-1 gap-3.5 border-t border-border pt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground sm:grid-cols-2 sm:gap-x-6">
              <span>
                <b className="mb-1 block text-[11px] font-medium text-foreground">Discipline</b>
                Civic · Bridge
              </span>
              <span>
                <b className="mb-1 block text-[11px] font-medium text-foreground">Status</b>
                Completed · 2025
              </span>
              <span>
                <b className="mb-1 block text-[11px] font-medium text-foreground">Location</b>
                London · UK
              </span>
              <span>
                <b className="mb-1 block text-[11px] font-medium text-foreground">Materials</b>
                Steel · Concrete
              </span>
            </div>
            <Link
              href="#"
              className="next-cta mt-2 inline-flex items-center gap-3.5 self-start border border-foreground px-6 py-4 font-mono text-[11px] uppercase tracking-[0.24em] text-foreground"
            >
              Open Project ↗ <span>02 / 41</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
