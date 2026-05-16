type RibbonProps = {
  num: string;
  label: string;
  className?: string;
};

export function SectionRibbon({ num, label, className = "" }: RibbonProps) {
  return (
    <div
      className={`flex items-center gap-3.5 font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground ${className}`}
    >
      <span className="h-px w-7 flex-none bg-muted-foreground/60" />
      <span className="font-medium text-foreground">{num}</span>
      <span>·&nbsp;{label}</span>
    </div>
  );
}
