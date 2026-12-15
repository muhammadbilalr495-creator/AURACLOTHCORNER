import { cn } from "@/lib/utils";

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 bg-primary px-8 py-4 eyebrow text-primary-foreground transition-colors hover:bg-bronze-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-50";
export const btnOutline =
  "inline-flex items-center justify-center gap-2 border border-foreground px-8 py-4 eyebrow text-foreground transition-colors hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function ButterflyMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("text-current", className)}
    >
      <path d="M24 12c-3-7-11-11-18-9-3 6 0 14 7 17 4 1.6 8 1 11-2" />
      <path d="M24 12c3-7 11-11 18-9 3 6 0 14-7 17-4 1.6-8 1-11-2" />
      <path d="M24 19c-3 1-8 3-9 8-.8 4 2 8 5 8 3-1 4-6 4-11" />
      <path d="M24 19c3 1 8 3 9 8 .8 4-2 8-5 8-3-1-4-6-4-11" />
      <path d="M24 9v24" />
      <path d="M24 9c-1-3-3-5-5-6M24 9c1-3 3-5 5-6" />
      <path d="M10 8c3 1 6 4 8 8M38 8c-3 1-6 4-8 8M18 27c1-2 3-4 5-5M30 27c-1-2-3-4-5-5" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("flex flex-col items-center leading-none", className)}>
      <ButterflyMark className="mb-1 h-5 w-6" />
      <span className="font-serif text-xl tracking-[0.32em] sm:text-2xl">AURA</span>
      <span className="mt-1 text-[0.5625rem] font-medium uppercase tracking-[0.42em] opacity-75">
        Cloth Corner
      </span>
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  className,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto max-w-2xl text-center", className)}>
      <p className="eyebrow text-bronze-deep">{eyebrow}</p>
      <h2 className="mt-4 font-serif text-4xl leading-tight text-balance sm:text-5xl">{title}</h2>
      {children ? <p className="mt-5 text-sm leading-7 text-muted-foreground">{children}</p> : null}
    </div>
  );
}
