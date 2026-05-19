import { SectionRibbon } from "@/components/shared/section-ribbon";
import Image from "next/image";

export function HeroSection() {
  return (
    <section className="relative px-6 lg:px-10">
      <div className="relative mx-auto grid min-h-screen max-w-[1440px] grid-cols-1 items-stretch gap-10 pt-[90px] lg:grid-cols-[1.05fr_1fr]">
        {/* LEFT — brand block + intro */}
        <div className="relative flex flex-col justify-center gap-12 pb-20 pt-12">
          {/* <SectionRibbon num="01" label="HERO / SPLIT" /> */}

          <div
            className="brand-hatch relative flex items-center justify-center border border-border"
            style={{ aspectRatio: "16 / 5" }}
            aria-hidden="true"
          >
            {/* <span className="ph-corner"> — LOGO / LANDSCAPE</span> */}
            {/* <span className="ph-corner br">16 : 5</span> */}
            <span
              className="text-center font-serif font-light leading-[0.95] tracking-[-0.04em] text-foreground"
              style={{ fontSize: "min(7vw, 84px)" }}
            >
              <Image
                src="/logo.webp"
                alt="Logo"
                fill
                className="mb-1 inline-block"
              />
              {/* Practice
              <br />
              <em className="font-normal italic text-muted-foreground">
                Architecture
              </em> */}
            </span>
          </div>

          <div className="flex max-w-[540px] flex-col gap-6">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
              <span className="h-px w-8 bg-muted-foreground" />
              EST. 2014 · LONDON / SE1
            </div>
            <h1 className="m-0 font-serif text-[40px] font-light leading-[1.05] tracking-[-0.025em] sm:text-[54px]">
              Shaping the quiet
              <br />
              between{" "}
              <em className="font-normal text-muted-foreground">structure</em>
              <br />
              and the everyday.
            </h1>
            <p className="m-0 max-w-[440px] font-sans text-[15px] font-light leading-[1.7] tracking-[0.005em] text-neutral-300">
              An independent studio for architecture, interior and landscape. We
              work patiently — through drawing, model and conversation — to make
              places that feel inevitable.
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-6 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              <span>
                <span className="text-foreground">68+</span> · projects
              </span>
              <span>
                <span className="text-foreground">12</span> · countries
              </span>
              <span>
                <span className="text-foreground">04</span> · disciplines
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT — portrait placeholder */}
        <div className="relative pb-20 lg:pt-12">
          <div className="h-full w-full">
            <div
              className="ph relative h-full w-full min-h-[420px] lg:min-h-[520px]"
              style={{ aspectRatio: "3 / 4" }}
            >
              <Image
                src="/founder.png"
                alt="Portrait of Maren Holt"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              {/* <span className="ph-corner">— FOUNDER / PORTRAIT</span> */}
              {/* <span className="ph-corner br">3 : 4 · B&amp;W</span> */}
              {/* <span className="ph-x" />
              IMG · 1200×1600 */}
            </div>
          </div>
          <div className="absolute bottom-24 -left-7 flex flex-col gap-1 border border-border bg-background px-3.5 py-2.5 font-mono text-[10px] uppercase leading-[1.2] tracking-[0.22em] text-muted-foreground">
            <b className="font-medium text-foreground">Maren Holt</b>
            <span>Founding Principal</span>
            <span>RIBA · ARB</span>
          </div>
        </div>

        {/* Scroll cue — bottom-left of container */}
        {/* <div className="absolute bottom-8 left-0 hidden items-center gap-3.5 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground md:flex">
          <span>SCROLL</span>
          <span className="scroll-cue-line h-px w-12 bg-muted-foreground" />
          <span>01 / 05</span>
        </div> */}
      </div>
    </section>
  );
}
