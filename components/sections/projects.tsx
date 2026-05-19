import { SectionRibbon } from "@/components/shared/section-ribbon";
import Image from "next/image";

type Category = {
  ttl: string;
  italic?: boolean;
  sub: string;
  corner: string;
  imgLabel: string;
  imgSrc?: string;
};

const categories: Category[] = [
  { ttl: "Residential", sub: "012 · WORKS", corner: "— CAT / 01", imgLabel: "IMG · RESIDENTIAL", imgSrc: "/Residential.png" },
  { ttl: "Commercial", sub: "008 · WORKS", corner: "— CAT / 02", imgLabel: "IMG · COMMERCIAL", imgSrc: "/Commercial.png" },
  { ttl: "Interior", italic: true, sub: "015 · WORKS", corner: "— CAT / 03", imgLabel: "IMG · INTERIOR", imgSrc: "/INTERIOR.png" },
  { ttl: "Landscape", sub: "006 · WORKS", corner: "— CAT / 04", imgLabel: "IMG · LANDSCAPE", imgSrc: "/Landscape.png" },
];

export function ProjectsSection() {
  return (
    <section className="relative border-t border-border px-6 lg:px-10">
      <div className="mx-auto max-w-[1440px] py-28 lg:py-32">
        <div className="mb-12 grid grid-cols-1 items-end gap-10 lg:mb-20 lg:grid-cols-[1fr_1.3fr_1fr]">
          {/* <SectionRibbon num="02" label="PROJECTS / INDEX" className="self-start" /> */}
          <h2 className="m-0 font-serif text-[40px] font-light leading-[1.02] tracking-[-0.03em] sm:text-[clamp(40px,5vw,68px)]">
            Spaces designed
            <br />
            with <em className="font-normal italic text-muted-foreground">precision.</em>
          </h2>
          <p className="max-w-[300px] font-sans text-sm font-light leading-[1.7] text-neutral-400">
            A human-centred practice across four disciplines — each project a careful
            negotiation between material, light and inhabitation.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {categories.map((cat) => (
            <a
              key={cat.ttl}
              href="#"
              className="cat-card flex flex-col border border-border"
            >
              <div
                className="ph relative w-full"
                style={{ aspectRatio: "3 / 4" }}
              >
                <span className="ph-corner">{cat.corner}</span>
                <span className="ph-corner br">3:4</span>
                <span className="ph-x" />
                <Image src={cat.imgSrc || "/placeholder.png"} alt={cat.imgLabel} fill className="object-cover" />
                {cat.imgLabel}
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-border px-4 py-4 pt-4">
                <span className="font-serif text-[22px] font-normal leading-none tracking-[-0.01em]">
                  {cat.italic ? <em className="italic font-normal">{cat.ttl}</em> : cat.ttl}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  {cat.sub}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
