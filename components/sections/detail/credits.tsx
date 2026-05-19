type Entry = { name: React.ReactNode; role: string };
type Column = { heading: string; entries: Entry[] };

const columns: Column[] = [
  {
    heading: "— Studio",
    entries: [
      { name: "Maren Holt", role: "PRINCIPAL" },
      { name: "Jonas Keller", role: "PROJECT LEAD" },
      { name: <em className="italic text-muted-foreground">Ines Vargas</em>, role: "ARCHITECT" },
      { name: "Soo-Jin Park", role: "ARCHITECT" },
      { name: "Tom Hadley", role: "JUNIOR" },
      { name: "Ari Sigurðsson", role: "ARCHITECT · IS" },
      { name: "Lena Brandt", role: "VISUALISATION" },
    ],
  },
  {
    heading: "— Consultants",
    entries: [
      { name: <em className="italic text-muted-foreground">Verkís</em>, role: "STRUCTURAL" },
      { name: "Mannvit", role: "MEP" },
      { name: "Hjarðar & Co.", role: "ACOUSTICS" },
      { name: "Stúdíó Ljós", role: "LIGHTING" },
      { name: "NÁ Studio", role: "LANDSCAPE" },
      { name: "Hornsteinn", role: "QS" },
    ],
  },
  {
    heading: "— Contractors",
    entries: [
      { name: "Ístak", role: "MAIN CONTRACTOR" },
      { name: "Trésmiðjan", role: "JOINERY" },
      { name: "Steypustöðin", role: "CONCRETE" },
      { name: "Glerverk", role: "GLAZING" },
    ],
  },
  {
    heading: "— Photography & Press",
    entries: [
      { name: <em className="italic text-muted-foreground">Lárus Sigurðsson</em>, role: "ALL PLATES" },
      { name: "Studio model", role: "IN-HOUSE" },
      { name: "Drawings", role: "PRACTICE" },
      { name: "Press kit", role: "ON REQUEST" },
    ],
  },
];

export function DetailCredits() {
  return (
    <section className="relative border-b border-border px-6 py-[120px] lg:px-10">
      <div className="relative mx-auto max-w-[1440px]">
        <div className="mb-9 flex items-center gap-3.5 font-mono text-[11px] uppercase tracking-[0.28em] text-muted-foreground before:h-px before:w-8 before:bg-muted-foreground before:content-['']">
          —
          <b className="font-medium text-foreground">08</b>
          <span>/ Credits &amp; Acknowledgements</span>
        </div>
        <div className="grid grid-cols-1 gap-8 border-t border-border pt-5 sm:grid-cols-2 lg:grid-cols-4">
          {columns.map((col) => (
            <div key={col.heading}>
              <h4 className="m-0 mb-3.5 font-mono text-[10px] font-normal uppercase tracking-[0.22em] text-muted-foreground">
                {col.heading}
              </h4>
              <ul className="m-0 flex list-none flex-col gap-2 p-0">
                {col.entries.map((e, i) => (
                  <li
                    key={i}
                    className="flex items-baseline justify-between gap-3.5 border-b border-border pb-1.5 font-serif text-[17px] font-light leading-[1.3] tracking-[-0.01em] text-foreground"
                  >
                    <span>{e.name}</span>
                    <small className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#737373]">
                      {e.role}
                    </small>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
