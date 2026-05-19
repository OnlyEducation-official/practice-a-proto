type Sheet = {
  code: string;
  title: string;
  scale: string;
  corner: string;
  cornerBr: string;
  size: "wide" | "half" | "third";
  svg: React.ReactNode;
};

const sheets: Sheet[] = [
  {
    code: "A-02",
    title: "Site Plan — Quayside & Approach",
    scale: "1 : 500",
    corner: "A-02 / SITE PLAN",
    cornerBr: "1 : 500",
    size: "wide",
    svg: (
      <svg
        viewBox="0 0 1200 480"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-60"
        aria-hidden="true"
      >
        <path
          d="M0 280 C 200 260, 400 320, 700 290 S 1100 270, 1200 300 L 1200 480 L 0 480 Z"
          fill="rgba(255,255,255,.04)"
          stroke="rgba(255,255,255,.35)"
        />
        <rect x="430" y="160" width="220" height="160" stroke="#fff" fill="rgba(255,255,255,.05)" strokeWidth="1.2" />
        <line x1="430" y1="200" x2="650" y2="200" stroke="rgba(255,255,255,.35)" strokeDasharray="3 4" />
        <line x1="430" y1="240" x2="650" y2="240" stroke="rgba(255,255,255,.35)" strokeDasharray="3 4" />
        <line x1="430" y1="280" x2="650" y2="280" stroke="rgba(255,255,255,.35)" strokeDasharray="3 4" />
        <line x1="490" y1="160" x2="490" y2="320" stroke="rgba(255,255,255,.35)" strokeDasharray="3 4" />
        <line x1="550" y1="160" x2="550" y2="320" stroke="rgba(255,255,255,.35)" strokeDasharray="3 4" />
        <line x1="610" y1="160" x2="610" y2="320" stroke="rgba(255,255,255,.35)" strokeDasharray="3 4" />
        <circle cx="100" cy="80" r="24" stroke="rgba(255,255,255,.5)" fill="none" />
        <line x1="100" y1="56" x2="100" y2="40" stroke="rgba(255,255,255,.5)" />
        <text x="100" y="36" fill="rgba(255,255,255,.6)" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" letterSpacing="2">
          N
        </text>
        <line x1="900" y1="420" x2="1080" y2="420" stroke="rgba(255,255,255,.6)" strokeWidth="1.2" />
        <line x1="900" y1="414" x2="900" y2="426" stroke="rgba(255,255,255,.6)" />
        <line x1="990" y1="414" x2="990" y2="426" stroke="rgba(255,255,255,.6)" />
        <line x1="1080" y1="414" x2="1080" y2="426" stroke="rgba(255,255,255,.6)" />
        <text x="990" y="444" fill="rgba(255,255,255,.55)" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" letterSpacing="2">
          0    25    50 M
        </text>
      </svg>
    ),
  },
  {
    code: "A-04",
    title: "Ground Floor Plan",
    scale: "1 : 100",
    corner: "A-04 / GROUND FLOOR",
    cornerBr: "1 : 100",
    size: "half",
    svg: (
      <svg
        viewBox="0 0 600 400"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-70"
        aria-hidden="true"
      >
        <rect x="80" y="80" width="440" height="240" stroke="#fff" fill="rgba(255,255,255,.04)" strokeWidth="1.5" />
        <line x1="520" y1="80" x2="520" y2="320" stroke="rgba(255,255,255,.45)" strokeWidth="3" />
        <g stroke="rgba(255,255,255,.55)" strokeWidth="1">
          {[140, 220, 300, 380, 460].map((x) => (
            <g key={`r1-${x}`}>
              <circle cx={x} cy="140" r="6" fill="#000" />
              <circle cx={x} cy="200" r="6" fill="#000" />
            </g>
          ))}
          <circle cx="140" cy="260" r="6" fill="#000" />
          <circle cx="460" cy="260" r="6" fill="#000" />
        </g>
        <g stroke="rgba(255,255,255,.3)" strokeDasharray="2 4">
          <line x1="80" y1="140" x2="520" y2="140" />
          <line x1="80" y1="200" x2="520" y2="200" />
          <line x1="80" y1="260" x2="520" y2="260" />
          {[140, 220, 300, 380, 460].map((x) => (
            <line key={`v-${x}`} x1={x} y1="80" x2={x} y2="320" />
          ))}
        </g>
        <line x1="80" y1="350" x2="520" y2="350" stroke="rgba(255,255,255,.55)" />
        <line x1="80" y1="344" x2="80" y2="356" stroke="rgba(255,255,255,.55)" />
        <line x1="520" y1="344" x2="520" y2="356" stroke="rgba(255,255,255,.55)" />
        <text x="300" y="370" fill="rgba(255,255,255,.55)" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" letterSpacing="2">
          18.000 M
        </text>
      </svg>
    ),
  },
  {
    code: "A-07",
    title: "Long Section — Through Hall",
    scale: "1 : 100",
    corner: "A-07 / LONG SECTION",
    cornerBr: "1 : 100",
    size: "half",
    svg: (
      <svg
        viewBox="0 0 600 400"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-70"
        aria-hidden="true"
      >
        <rect x="60" y="280" width="500" height="40" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.4)" strokeWidth="1.2" />
        <polygon points="60,280 60,160 560,160 560,280" fill="none" stroke="#fff" strokeWidth="1.2" />
        <line x1="60" y1="180" x2="560" y2="180" stroke="rgba(255,255,255,.35)" />
        <g stroke="rgba(255,255,255,.55)" strokeWidth="1.5">
          {[120, 180, 240, 300, 360, 420, 480].map((x) => (
            <line key={`p-${x}`} x1={x} y1="180" x2={x} y2="280" />
          ))}
        </g>
        <line x1="60" y1="160" x2="560" y2="160" stroke="rgba(255,255,255,.5)" strokeDasharray="6 4" />
        <line x1="60" y1="170" x2="560" y2="170" stroke="rgba(255,255,255,.5)" strokeDasharray="6 4" />
        <g stroke="rgba(255,255,255,.35)" strokeWidth="1">
          <line x1="80" y1="280" x2="80" y2="160" />
          <text x="84" y="220" fill="rgba(255,255,255,.55)" fontFamily="JetBrains Mono" fontSize="9">
            4.2m
          </text>
        </g>
      </svg>
    ),
  },
  {
    code: "A-12",
    title: "Oak Post Detail",
    scale: "1 : 20",
    corner: "A-12",
    cornerBr: "1 : 20",
    size: "third",
    svg: (
      <svg
        viewBox="0 0 300 300"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-75"
        aria-hidden="true"
      >
        <rect x="120" y="40" width="60" height="200" stroke="#fff" fill="rgba(255,255,255,.05)" strokeWidth="1.2" />
        {[60, 100, 140, 180].map((y) => (
          <line key={`h-${y}`} x1="120" y1={y} x2="180" y2={y} stroke="rgba(255,255,255,.3)" strokeDasharray="2 3" />
        ))}
        <rect x="105" y="240" width="90" height="20" stroke="rgba(255,255,255,.5)" fill="rgba(255,255,255,.06)" />
        <line x1="220" y1="40" x2="220" y2="240" stroke="rgba(255,255,255,.4)" />
        <line x1="216" y1="40" x2="224" y2="40" stroke="rgba(255,255,255,.4)" />
        <line x1="216" y1="240" x2="224" y2="240" stroke="rgba(255,255,255,.4)" />
        <text x="234" y="148" fill="rgba(255,255,255,.55)" fontFamily="JetBrains Mono" fontSize="9">
          3.6 M
        </text>
      </svg>
    ),
  },
  {
    code: "A-14",
    title: "Eave / Glazing Junction",
    scale: "1 : 10",
    corner: "A-14",
    cornerBr: "1 : 10",
    size: "third",
    svg: (
      <svg
        viewBox="0 0 300 300"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-75"
        aria-hidden="true"
      >
        <polyline
          points="40,200 80,200 80,140 140,140 140,160 220,160 220,210 260,210"
          stroke="#fff"
          strokeWidth="1.4"
          fill="none"
        />
        <line x1="40" y1="220" x2="260" y2="220" stroke="rgba(255,255,255,.5)" strokeWidth="1.5" />
        <g stroke="rgba(255,255,255,.3)" strokeDasharray="2 3">
          <line x1="40" y1="180" x2="260" y2="180" />
          <line x1="40" y1="160" x2="260" y2="160" />
        </g>
        <circle cx="80" cy="140" r="3" fill="#fff" />
        <circle cx="140" cy="160" r="3" fill="#fff" />
        <circle cx="220" cy="160" r="3" fill="#fff" />
        <text x="150" y="260" fill="rgba(255,255,255,.55)" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" letterSpacing="2">
          SECTION DETAIL — EAVE
        </text>
      </svg>
    ),
  },
  {
    code: "A-21",
    title: "Floor & Wall Build-up",
    scale: "1 : 5",
    corner: "A-21",
    cornerBr: "1 : 5",
    size: "third",
    svg: (
      <svg
        viewBox="0 0 300 300"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-75"
        aria-hidden="true"
      >
        <rect x="80" y="80" width="140" height="160" stroke="#fff" fill="rgba(255,255,255,.05)" strokeWidth="1.4" />
        <rect x="95" y="90" width="110" height="40" stroke="rgba(255,255,255,.4)" fill="none" />
        <rect x="95" y="140" width="110" height="30" stroke="rgba(255,255,255,.4)" fill="none" />
        <rect x="95" y="180" width="110" height="50" stroke="rgba(255,255,255,.4)" fill="none" />
        <g stroke="rgba(255,255,255,.35)" strokeDasharray="2 2">
          {[100, 125, 175, 200].map((x) => (
            <line key={`b-${x}`} x1={x} y1="80" x2={x} y2="250" />
          ))}
        </g>
        <text x="150" y="270" fill="rgba(255,255,255,.55)" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" letterSpacing="2">
          FLOOR · WALL BUILDUP
        </text>
      </svg>
    ),
  },
];

const spans: Record<Sheet["size"], string> = {
  wide: "lg:col-span-12 col-span-12",
  half: "lg:col-span-6 col-span-12",
  third: "lg:col-span-4 sm:col-span-6 col-span-12",
};

export function DetailDrawings() {
  return (
    <section className="relative overflow-hidden border-b border-border px-6 py-[140px] lg:px-10">
      <div className="drafting-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-[1440px]">
        <div className="mb-12 grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <h2
            className="m-0 font-serif font-light italic leading-[0.9] tracking-[-0.04em]"
            style={{ fontSize: "clamp(56px, 9vw, 140px)" }}
          >
            <span className="mb-7 block font-mono text-[11px] font-normal not-italic uppercase tracking-[0.32em] text-muted-foreground">
              — 05 / Drawings &amp; Documentation
            </span>
            Plans <em className="italic">&amp; Sections.</em>
          </h2>
          <div className="flex max-w-[380px] flex-col gap-3.5 pb-3.5 lg:justify-self-end">
            <span className="h-px w-12 bg-white/60" />
            <p className="m-0 font-sans text-[14px] font-light leading-[1.75] text-neutral-300">
              Selected technical sheets from the construction issue, January 2024. Reproduced at reduced scale; original drawings held in the studio archive.
            </p>
          </div>
        </div>

        <div className="mb-12 flex flex-wrap items-center justify-between gap-6 border-y border-border py-3.5 font-mono text-[10.5px] uppercase tracking-[0.24em] text-muted-foreground">
          <span className="inline-flex items-center gap-2.5 whitespace-nowrap before:h-1.5 before:w-1.5 before:rotate-45 before:border before:border-muted-foreground before:content-['']">
            Sheet Set · 04 / 26
          </span>
          <span className="inline-flex items-center gap-2.5 whitespace-nowrap before:h-1.5 before:w-1.5 before:border before:border-muted-foreground before:content-['']">
            Issue · Construction
          </span>
          <span className="inline-flex items-center gap-2.5 whitespace-nowrap before:h-1.5 before:w-1.5 before:rotate-45 before:border before:border-muted-foreground before:content-['']">
            Jan 2024
          </span>
          <span className="inline-flex items-center gap-2.5 whitespace-nowrap before:h-1.5 before:w-1.5 before:border before:border-muted-foreground before:content-['']">
            Scale 1:100 · 1:50
          </span>
          <span className="inline-flex items-center gap-2.5 whitespace-nowrap before:h-1.5 before:w-1.5 before:rotate-45 before:border before:border-muted-foreground before:content-['']">
            Drawn · M.H. / J.K.
          </span>
        </div>

        <div className="relative grid grid-cols-12 gap-6">
          {sheets.map((s) => (
            <div key={s.code} className={`flex flex-col ${spans[s.size]}`}>
              <div className="relative border border-[#404040] bg-black p-3.5">
                <span className="pointer-events-none absolute inset-1.5 border border-dashed border-white/15" />
                <div
                  className="ph relative"
                  style={{
                    aspectRatio:
                      s.size === "wide" ? "21 / 9" : s.size === "third" ? "1 / 1" : "3 / 2",
                    background:
                      "linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px) 0 0/40px 40px, linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px) 0 0/40px 40px, #050505",
                    border: "none",
                  }}
                >
                  <span className="ph-corner">{s.corner}</span>
                  <span className="ph-corner br">{s.cornerBr}</span>
                  {s.svg}
                </div>
              </div>
              <div className="grid grid-cols-[auto_1fr_auto] items-baseline gap-3.5 pt-3.5 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                <b className="font-medium text-foreground">{s.code}</b>
                <span className="font-serif text-[15px] font-normal italic normal-case tracking-[-0.005em] text-foreground">
                  {s.title}
                </span>
                <span className="text-[#737373]">SCALE · {s.scale}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
