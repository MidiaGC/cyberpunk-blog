type Props = {
  variant?: "down" | "up";
  className?: string;
  /** fill color token; defaults to elevated surface */
  fill?: string;
};

/**
 * Angular diagonal-cut section divider using clip-path.
 * Used between sections to keep the cyberpunk angular feel.
 */
export function SectionDivider({ variant = "down", className = "", fill }: Props) {
  const style = fill ? { backgroundColor: fill } : undefined;
  return (
    <div
      aria-hidden="true"
      className={`relative h-9 w-full ${variant === "down" ? "divider-diagonal" : "divider-diagonal-up"} bg-[var(--color-bg-elevated)] ${className}`}
      style={style}
    />
  );
}