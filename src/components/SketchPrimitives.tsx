import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  number,
  eyebrow,
  title,
  description,
  className,
}: {
  number: string;
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <header className={cn("sketch-section-heading", className)}>
      <div className="sketch-section-heading__meta" data-sketch-reveal>
        <span>{number}</span>
        <span>{eyebrow}</span>
      </div>
      <h2 className="sketch-display" data-sketch-reveal>
        {title}
      </h2>
      {description ? (
        <p className="sketch-section-heading__description" data-sketch-reveal>
          {description}
        </p>
      ) : null}
      <svg
        viewBox="0 0 920 36"
        className="sketch-divider"
        aria-hidden="true"
      >
        <path
          data-sketch-draw
          d="M2 19C164 10 319 26 472 17C625 8 772 24 918 13"
        />
        <path
          data-sketch-draw
          d="M4 24C170 18 314 31 477 22C630 14 777 29 916 19"
          opacity=".32"
        />
      </svg>
    </header>
  );
}

export function PaperLabel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <span className={cn("paper-label", className)}>{children}</span>;
}

export function ScribbleArrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 122 56"
      className={cn("scribble-arrow", className)}
      aria-hidden="true"
    >
      <path
        data-sketch-draw
        d="M4 12C35 13 63 12 96 36M96 36L84 20M96 36L74 42"
      />
    </svg>
  );
}

export function CornerMarks() {
  return (
    <svg
      viewBox="0 0 100 100"
      className="corner-marks"
      aria-hidden="true"
    >
      <path d="M6 32V6H32M68 6H94V32M94 68V94H68M32 94H6V68" />
    </svg>
  );
}
