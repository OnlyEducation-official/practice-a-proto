import { SectionRibbon } from "@/components/shared/section-ribbon";

const items = [
  { ttl: "National Design Award", yr: "2024" },
  { ttl: "AR House of the Year", yr: "2023" },
  { ttl: "Wallpaper* Studio of the Year", yr: "2023" },
  { ttl: "RIBA Stirling Shortlist", yr: "2022" },
  { ttl: "Dezeen Architecture Awards", yr: "2022" },
  { ttl: "AIA International Honor", yr: "2021" },
  { ttl: "Mies van der Rohe Nominee", yr: "2020" },
  { ttl: "World Architecture Festival", yr: "2019" },
];

function AchCard({ ttl, yr, i }: { ttl: string; yr: string; i: number }) {
  return (
    <article className="ach-card flex w-[280px] flex-none flex-col border border-border">
      <div className="ph relative" style={{ aspectRatio: "4 / 3" }}>
        <span className="ph-corner">— A / {String(i + 1).padStart(2, "0")}</span>
        <span className="ph-corner br">4:3</span>
        <span className="ph-x" />
        IMG · AWARD
      </div>
      <div className="flex flex-col gap-1.5 border-t border-border px-4 py-4 pb-5">
        <span className="font-serif text-[20px] font-normal leading-[1.15] tracking-[-0.01em]">
          {ttl}
        </span>
        <span className="mt-1.5 flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground before:h-px before:w-4 before:bg-muted-foreground before:content-['']">
          {yr}
        </span>
      </div>
    </article>
  );
}

export function AchievementsSection() {
  // Double the list for seamless loop
  const doubled = [...items, ...items];
  return (
    <section className="relative border-t border-border">
      <div className="px-6 lg:px-10">
        <div className="mx-auto max-w-[1440px] pb-12 pt-28 lg:pt-32">
          <div className="mb-12 flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
            <div className="flex max-w-[760px] flex-col gap-5">
              <SectionRibbon num="03" label="ACHIEVEMENTS / RECOGNITION" />
              <h2 className="m-0 font-serif font-light leading-[0.95] tracking-[-0.04em] text-[clamp(48px,7vw,108px)]">
                <em className="italic font-normal text-muted-foreground">Achievements.</em>
              </h2>
            </div>
            <p className="max-w-[340px] text-left font-sans text-[13px] font-light leading-[1.65] text-neutral-400 lg:text-right">
              A selection of awards and recognitions across two decades of quiet,
              deliberate practice — pause the marquee to read.
            </p>
          </div>
        </div>
      </div>

      <div
        className="marquee-mask relative overflow-hidden border-t border-b border-border py-9"
        aria-label="Achievements carousel"
      >
        <div className="marquee-track flex w-max gap-6">
          {doubled.map((it, idx) => (
            <AchCard key={idx} ttl={it.ttl} yr={it.yr} i={idx % items.length} />
          ))}
        </div>
      </div>

      <div className="px-6 pb-28 lg:px-10 lg:pb-32" />
    </section>
  );
}
