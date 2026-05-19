import Link from "next/link";

export function DetailMasthead() {
  return (
    <section className="relative px-6 lg:px-10">
      <div className="relative mx-auto max-w-[1440px] pt-[130px]">
        {/* Breadcrumbs */}
        <div className="mb-12 flex items-center gap-3.5 font-mono text-[10.5px] uppercase tracking-[0.28em] text-muted-foreground">
          <Link href="/" className="hover:text-foreground">
            Practice
          </Link>
          <span className="opacity-50">/</span>
          <Link href="/projects" className="hover:text-foreground">
            Projects
          </Link>
          <span className="opacity-50">/</span>
          <span className="text-foreground">№ 01 · Hafnarhús Pavilion</span>
        </div>

        {/* Title row */}
        <div className="mb-12 grid grid-cols-1 items-end gap-8 border-b border-border pb-9 lg:grid-cols-[1fr_auto]">
          <div>
            <div className="mb-8 flex items-center gap-3.5 font-mono text-[11px] uppercase tracking-[0.32em] text-muted-foreground before:h-px before:w-8 before:bg-muted-foreground before:content-['']">
              <b className="font-medium text-foreground">№ 01 / 41</b>
              <span>· Civic / Pavilion · 2025</span>
            </div>
            <h1
              className="m-0 font-serif font-light leading-[0.88] tracking-[-0.04em]"
              style={{ fontSize: "clamp(76px, 11vw, 196px)" }}
            >
              <em className="font-light italic">Hafnarhús</em>
              <br />
              Pavilion.
            </h1>
          </div>
          <div className="flex flex-col gap-2 pb-5 text-left font-mono text-[10.5px] uppercase tracking-[0.24em] text-muted-foreground lg:text-right">
            <span>
              <b className="font-medium text-foreground">Reykjavík</b> · Iceland · 64°9′N
            </span>
            <span>
              <b className="font-medium text-foreground">240 m²</b> · Floor area
            </span>
            <span>
              <b className="font-medium text-foreground">RIBA Award</b> · Shortlisted 2025
            </span>
          </div>
        </div>

        {/* Cover image */}
        <div
          className="relative overflow-hidden border border-border"
          style={{
            height: "80vh",
            minHeight: 560,
            maxHeight: 920,
            background:
              "repeating-linear-gradient(135deg, rgba(255,255,255,0.03) 0 1px, transparent 1px 12px), #0a0a0a",
          }}
          aria-hidden="true"
        >
          <span className="ph-x" />
          <span className="absolute left-5 top-[18px] font-mono text-[10px] uppercase tracking-[0.22em] text-white/65">
            — COVER / 01 · DUSK · NORTH ELEVATION
          </span>
          <span className="absolute right-5 top-[18px] font-mono text-[10px] uppercase tracking-[0.22em] text-white/65">
            IMG · 3840 × 2160
          </span>
          <span className="absolute bottom-[18px] left-5 font-mono text-[10px] uppercase tracking-[0.22em] text-white/65">
            © PRACTICE · 2025
          </span>
          <span className="absolute bottom-[18px] right-5 font-mono text-[10px] uppercase tracking-[0.22em] text-white/65">
            CAM · ARRI · 50MM
          </span>
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center font-mono text-[11px] uppercase tracking-[0.32em] text-white/65">
            — FULL BLEED HERO IMAGE —
            <small className="mt-2 block text-white/40">4:3 / 5:4 / 16:9 · cinematic</small>
          </span>
        </div>
      </div>
    </section>
  );
}
