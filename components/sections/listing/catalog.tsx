import Link from "next/link";

type Status = "Completed" | "In Progress";
type Variant = "std" | "wide" | "tall";

type Project = {
  num: string;
  year: string;
  status: Status;
  variant: Variant;
  titleTop: string;
  titleBottom?: string;
  titleEmTop?: boolean;
  titleEmBottom?: boolean;
  cat: string;
  location: string;
  material: string;
  imgLabel: string;
  small?: string; // for list view subtitle
};

const projectHref = "/projects/hafnarhus-pavilion";

const projects: Project[] = [
  {
    num: "№ 02",
    year: "2025",
    status: "Completed",
    variant: "wide",
    titleTop: "North Bank",
    titleBottom: "Riverwalk Bridge",
    titleEmBottom: true,
    cat: "Civic · Bridge",
    location: "London · UK",
    material: "Steel · Concrete",
    imgLabel: "IMG · 16:9 · WIDE",
    small: "Steel · Concrete · 220 m span",
  },
  {
    num: "№ 03",
    year: "2024",
    status: "In Progress",
    variant: "std",
    titleTop: "Kasai Hall",
    cat: "Cultural",
    location: "Tokyo · JP",
    material: "Stone",
    imgLabel: "IMG · 4:5",
    small: "Stone · Bronze · 1,400 m²",
    titleEmTop: false,
  },
  {
    num: "№ 04",
    year: "2024",
    status: "Completed",
    variant: "std",
    titleTop: "Sound",
    titleEmTop: true,
    titleBottom: "Quarry",
    cat: "Concert",
    location: "Carrara · IT",
    material: "Marble",
    imgLabel: "IMG · 4:5",
    small: "Marble · Steel · 800-seat",
  },
  {
    num: "№ 05",
    year: "2023",
    status: "Completed",
    variant: "std",
    titleTop: "House on the",
    titleBottom: "Headland",
    titleEmBottom: true,
    cat: "Residential",
    location: "Connemara · IE",
    material: "Stone · Glass",
    imgLabel: "IMG · 4:5",
    small: "Stone · Glass · 320 m²",
  },
  {
    num: "№ 06",
    year: "2023",
    status: "Completed",
    variant: "tall",
    titleTop: "Glasshouse",
    titleBottom: "Refectory",
    titleEmBottom: true,
    cat: "Interior",
    location: "Cambridge · UK",
    material: "Oak · Brass",
    imgLabel: "IMG · 3:5 · TALL",
    small: "Oak · Brass · 480 m²",
  },
  {
    num: "№ 07",
    year: "2022",
    status: "Completed",
    variant: "std",
    titleTop: "Five Yard",
    titleBottom: "Studios",
    cat: "Studio",
    location: "Margate · UK",
    material: "Brick",
    imgLabel: "IMG · 4:5",
    small: "Brick · Steel · Five units",
  },
  {
    num: "№ 08",
    year: "2022",
    status: "Completed",
    variant: "std",
    titleTop: "Atelier",
    titleEmTop: true,
    titleBottom: "Bermondsey",
    cat: "Interior · Office",
    location: "London · UK",
    material: "Plaster",
    imgLabel: "IMG · 4:5",
  },
  {
    num: "№ 09",
    year: "2021",
    status: "Completed",
    variant: "wide",
    titleTop: "Aril Vineyard",
    titleBottom: "Estate",
    titleEmBottom: true,
    cat: "Landscape · Residence",
    location: "Mendoza · AR",
    material: "Rammed Earth · Slate",
    imgLabel: "IMG · 16:9 · WIDE",
  },
  {
    num: "№ 10",
    year: "2021",
    status: "Completed",
    variant: "std",
    titleTop: "Kettle",
    titleBottom: "Mews",
    cat: "Residential",
    location: "Norfolk · UK",
    material: "Brick",
    imgLabel: "IMG · 4:5",
  },
  {
    num: "№ 11",
    year: "2020",
    status: "Completed",
    variant: "std",
    titleTop: "Maison",
    titleBottom: "Étroite",
    titleEmBottom: true,
    cat: "Residential",
    location: "Paris · FR",
    material: "Concrete",
    imgLabel: "IMG · 4:5",
  },
];

// List-view rows (first 6 per wireframe)
const listRows = [
  {
    num: "№ 02",
    title: "North Bank Riverwalk Bridge",
    titleEm: false,
    small: "Steel · Concrete · 220 m span",
    col1Top: "Civic · Bridge",
    col1Bottom: "2025",
    col2Top: "London · UK",
    col2Bottom: "City of London",
    status: "Completed" as Status,
  },
  {
    num: "№ 03",
    titlePre: "",
    titleEmText: "Kasai",
    titlePost: " Hall",
    small: "Stone · Bronze · 1,400 m²",
    col1Top: "Cultural",
    col1Bottom: "2024",
    col2Top: "Tokyo · JP",
    col2Bottom: "Kasai District",
    status: "In Progress" as Status,
  },
  {
    num: "№ 04",
    title: "Sound Quarry Concert House",
    titleEm: false,
    small: "Marble · Steel · 800-seat",
    col1Top: "Concert",
    col1Bottom: "2024",
    col2Top: "Carrara · IT",
    col2Bottom: "Fondazione Henraux",
    status: "Completed" as Status,
  },
  {
    num: "№ 05",
    titlePre: "House on the ",
    titleEmText: "Headland",
    titlePost: "",
    small: "Stone · Glass · 320 m²",
    col1Top: "Residential",
    col1Bottom: "2023",
    col2Top: "Connemara · IE",
    col2Bottom: "Private",
    status: "Completed" as Status,
  },
  {
    num: "№ 06",
    titlePre: "Glasshouse ",
    titleEmText: "Refectory",
    titlePost: "",
    small: "Oak · Brass · 480 m²",
    col1Top: "Interior",
    col1Bottom: "2023",
    col2Top: "Cambridge · UK",
    col2Bottom: "Trinity College",
    status: "Completed" as Status,
  },
  {
    num: "№ 07",
    title: "Five Yard Studios",
    titleEm: false,
    small: "Brick · Steel · Five units",
    col1Top: "Studio",
    col1Bottom: "2022",
    col2Top: "Margate · UK",
    col2Bottom: "Turner Estate",
    status: "Completed" as Status,
  },
];

function Title({ p }: { p: Project }) {
  return (
    <span className="font-serif text-[28px] font-light leading-[1.05] tracking-[-0.02em] sm:text-[32px]">
      {p.titleEmTop ? <em className="italic font-light">{p.titleTop}</em> : p.titleTop}
      {p.titleBottom && (
        <>
          <br />
          {p.titleEmBottom ? <em className="italic font-light">{p.titleBottom}</em> : p.titleBottom}
        </>
      )}
    </span>
  );
}

function ProjectCard({ p }: { p: Project }) {
  const wide = p.variant === "wide";
  const tall = p.variant === "tall";
  const ratio = wide ? "16 / 9" : tall ? "3 / 5" : "4 / 5";

  return (
    <Link
      href={projectHref}
      className={`project-card relative flex flex-col ${wide ? "lg:col-span-2 sm:col-span-2" : ""}`}
    >
      <div
        className="ph relative w-full transition-colors duration-300"
        style={{ aspectRatio: ratio }}
      >
        <span className="absolute left-3.5 top-3.5 z-[2] font-mono text-[10px] uppercase tracking-[0.22em] text-white/55">
          {p.num}
        </span>
        <span className="absolute right-3.5 top-3.5 z-[2] font-mono text-[10px] tracking-[0.22em] text-white/55">
          {p.year}
        </span>
        <span
          className={`absolute bottom-3.5 left-3.5 z-[2] border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.22em] ${
            p.status === "Completed"
              ? "border-white text-white"
              : "border-white/35 text-white/60"
          }`}
          style={{ background: "rgba(0,0,0,.35)" }}
        >
          {p.status}
        </span>
        <span className="ph-x" />
        {p.imgLabel}
      </div>

      <div className="flex items-baseline justify-between gap-4 pb-1.5 pt-5">
        <Title p={p} />
        <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
          {p.cat}
        </span>
      </div>

      <div className="flex justify-between gap-4 border-t border-border pt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
        <span>{p.location}</span>
        <span>{p.material}</span>
        <span className="project-card-arr text-foreground/60 transition-[transform,opacity] duration-300">
          ↗
        </span>
      </div>
    </Link>
  );
}

export function ProjectCatalog({ view }: { view: "grid" | "list" }) {
  return (
    <section className="relative border-t border-border px-6 lg:px-10">
      <div className="relative mx-auto max-w-[1440px] pb-20 pt-6">
        <div className="mb-16 grid grid-cols-1 items-end gap-8 lg:grid-cols-[auto_1fr_auto]">
          <div className="flex items-center gap-3.5 pb-5 font-mono text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
            <span className="h-px w-8 bg-muted-foreground" />
            <b className="font-medium text-foreground">02</b>
            <span>· INDEX / CATALOGUE</span>
          </div>
          <h3
            className="m-0 font-serif font-light italic leading-[0.95] tracking-[-0.03em]"
            style={{ fontSize: "clamp(36px, 6vw, 84px)" }}
          >
            The <em className="italic">Catalogue.</em>
          </h3>
          <div className="pb-4 text-right font-mono text-[10px] uppercase leading-[1.6] tracking-[0.22em] text-muted-foreground">
            <b className="block font-serif text-[42px] font-light italic leading-none tracking-[-0.02em] text-foreground">
              41
            </b>
            Works total
          </div>
        </div>

        {view === "grid" ? (
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <ProjectCard key={p.num} p={p} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col border-t border-border">
            {listRows.map((row, i) => (
              <Link
                key={row.num}
                href={projectHref}
                className={`list-row grid items-center gap-4 border-b border-border py-7 lg:grid-cols-[80px_1.4fr_1fr_1fr_140px_40px] lg:gap-6 ${
                  i === 0 ? "" : ""
                }`}
              >
                <span className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground">
                  {row.num}
                </span>
                <div className="font-serif text-[28px] font-light leading-none tracking-[-0.02em] lg:text-[32px]">
                  {"title" in row && row.title ? (
                    row.title
                  ) : (
                    <>
                      {row.titlePre}
                      <em className="italic">{row.titleEmText}</em>
                      {row.titlePost}
                    </>
                  )}
                  <small className="mt-2 block font-mono text-[10px] font-normal uppercase tracking-[0.22em] text-muted-foreground">
                    {row.small}
                  </small>
                </div>
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                  <b className="mb-1 block font-medium text-foreground">
                    {row.col1Top}
                  </b>
                  {row.col1Bottom}
                </div>
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                  <b className="mb-1 block font-medium text-foreground">
                    {row.col2Top}
                  </b>
                  {row.col2Bottom}
                </div>
                <span
                  className={`justify-self-start border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] ${
                    row.status === "Completed"
                      ? "border-foreground text-foreground"
                      : "border-border text-[#737373]"
                  }`}
                >
                  {row.status}
                </span>
                <span className="text-right font-mono text-[14px] text-foreground/60">
                  ↗
                </span>
              </Link>
            ))}
          </div>
        )}

        {/* Pagination */}
        <div className="mt-20 grid grid-cols-1 items-center gap-8 border-t border-border pt-8 font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground lg:grid-cols-[1fr_auto_1fr]">
          <span className="justify-self-start">← Previous · 01</span>
          <div className="flex items-center gap-3.5 justify-self-center">
            <a
              href="#"
              className="inline-flex h-7 w-7 items-center justify-center border border-foreground bg-foreground text-[10px] text-background"
            >
              01
            </a>
            <a
              href="#"
              className="inline-flex h-7 w-7 items-center justify-center border border-border text-[10px] text-muted-foreground"
            >
              02
            </a>
            <a
              href="#"
              className="inline-flex h-7 w-7 items-center justify-center border border-border text-[10px] text-muted-foreground"
            >
              03
            </a>
            <a
              href="#"
              className="inline-flex h-7 w-7 items-center justify-center border border-border text-[10px] text-muted-foreground"
            >
              04
            </a>
            <span className="text-[10px] text-[#737373]">/ 05</span>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-3.5 justify-self-end border-b border-foreground pb-1.5 text-foreground"
          >
            Next · 03 →
          </a>
        </div>
      </div>
    </section>
  );
}
