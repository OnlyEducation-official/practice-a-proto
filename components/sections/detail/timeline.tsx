type Step = {
  date: string;
  phase: string;
  title: React.ReactNode;
  desc: React.ReactNode;
};

const steps: Step[] = [
  {
    date: "03 / 2022",
    phase: "Commission",
    title: "First conversation",
    desc: "The city's chief librarian visits the studio. A single-page brief: \"A small reading room. Quiet.\"",
  },
  {
    date: "09 / 2022",
    phase: "Concept",
    title: (
      <>
        Twelve posts, <em className="italic">one room</em>
      </>
    ),
    desc: "Three concept schemes presented. The simplest — a single open hall on a 4.5m structural grid — is chosen unanimously.",
  },
  {
    date: "04 / 2023",
    phase: "Planning",
    title: "Consent granted",
    desc: "Approved without modification by the harbour planning board, after consultation with the Coastal Heritage Trust.",
  },
  {
    date: "09 / 2023",
    phase: "Tender",
    title: "Three-stage tender",
    desc: "Local main contractor appointed after a two-round process. Oak procurement begins in Finland.",
  },
  {
    date: "02 / 2024",
    phase: "Construction",
    title: (
      <>
        Groundworks &amp; <em className="italic">slab</em>
      </>
    ),
    desc: "First pour of the heated concrete slab. Twelve post locations cast in. The first frost arrives mid-pour.",
  },
  {
    date: "10 / 2024",
    phase: "Topping out",
    title: "Twelve posts raised",
    desc: "Posts erected over five days. The slatted ceiling installed by hand in the following month. Glazing follows.",
  },
  {
    date: "10 / 2025",
    phase: "Opening",
    title: "First reading",
    desc: (
      <>
        Halldór Laxness&apos;s <em className="italic">The Atom Station</em> read aloud in full by the city librarian, beginning at 14:00 on October 14, 2025.
      </>
    ),
  },
];

export function DetailTimeline() {
  return (
    <section className="relative border-b border-border px-6 py-[140px] lg:px-10">
      <div className="relative mx-auto max-w-[1440px]">
        <div className="mb-12 grid grid-cols-1 items-baseline gap-6 border-b border-border pb-3.5 lg:grid-cols-[1fr_auto] lg:gap-10">
          <h2
            className="m-0 font-serif font-light italic leading-none tracking-[-0.025em]"
            style={{ fontSize: "clamp(36px, 4vw, 64px)" }}
          >
            <span className="mb-4 block font-mono text-[11px] font-normal not-italic uppercase tracking-[0.32em] text-muted-foreground">
              — 07 / Chronology
            </span>
            <em className="italic">Three years,</em> twelve posts.
          </h2>
          <div className="text-right font-mono text-[10px] uppercase leading-[1.6] tracking-[0.22em] text-muted-foreground">
            <b className="block font-serif text-[36px] font-light italic leading-none tracking-[-0.02em] text-foreground">
              34
            </b>
            Months
          </div>
        </div>

        <div className="relative pl-8 before:absolute before:bottom-0 before:left-[7px] before:top-0 before:w-px before:bg-border before:content-['']">
          {steps.map((s, i) => (
            <div
              key={i}
              className="relative grid grid-cols-1 gap-4 border-b border-border py-5 lg:grid-cols-[160px_1fr_1fr] lg:gap-8"
            >
              <span className="absolute -left-8 top-7 h-[15px] w-[15px] rounded-full border border-foreground bg-foreground" />
              <div className="pt-1.5 font-mono text-[10.5px] uppercase tracking-[0.24em] text-muted-foreground">
                <b className="mb-1 block text-[13px] font-medium text-foreground">{s.date}</b>
                {s.phase}
              </div>
              <div className="font-serif text-[28px] font-light leading-[1.05] tracking-[-0.02em] text-foreground">
                {s.title}
              </div>
              <div className="pt-1.5 font-sans text-[13.5px] font-light leading-[1.75] text-neutral-300">
                {s.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
