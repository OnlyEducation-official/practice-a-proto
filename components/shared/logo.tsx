import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  className?: string;
  markSize?: "sm" | "md";
};

export function Logo({ className = "", markSize = "sm" }: LogoProps) {
  const dims = markSize === "md" ? "h-5 w-[34px]" : "h-[18px] w-[30px]";

  return (
    <Link
      href="/"
      aria-label="Practice Architecture"
      className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-foreground ${className}`}
    >
      <Image
        src="/logo.webp"
        alt="Logo"
        width={120}
        height={80}
        priority
        className="h-auto w-auto object-contain"
      />

      {/* <span
        aria-hidden="true"
        className={`relative inline-flex items-center justify-center border border-foreground ${dims}`}
      >
        <span className="pointer-events-none absolute inset-[3px] border border-foreground/50" />
        <span className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-px bg-foreground/40" />
      </span>

      <span className="flex flex-col leading-[1.1]">
        <b className="font-medium tracking-[0.32em]">PRACTICE</b>
        <small className="text-[8.5px] font-light tracking-[0.32em] text-muted-foreground">
          ARCHITECTURE / STUDIO
        </small>
      </span> */}
    </Link>
  );
}
