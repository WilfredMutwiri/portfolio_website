import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({ label, title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 max-w-2xl", className)}>
      <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
      <h2 className="mt-3 text-3xl md:text-4xl font-semibold">{title}</h2>
      {description && <p className="mt-3 text-muted-foreground leading-relaxed">{description}</p>}
    </div>
  );
}
