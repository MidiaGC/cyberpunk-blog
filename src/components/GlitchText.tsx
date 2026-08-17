type GlitchTextProps = {
  text: string;
  as?: "h1" | "h2" | "h3" | "span";
  className?: string;
  reveal?: boolean; // play the glitch-in animation on mount
};

/**
 * Renders text with a `data-text` attribute so the CSS ::before/::after
 * glitch pseudo-elements can clone it. The `reveal` variant triggers
 * a one-shot glitch-in animation on mount (CSS handles reduced-motion).
 */
export function GlitchText({
  text,
  as: Tag = "span",
  className = "",
  reveal = false,
}: GlitchTextProps) {
  return (
    <Tag
      data-text={text}
      className={`glitch ${reveal ? "glitch-in" : ""} ${className}`.trim()}
    >
      {text}
    </Tag>
  );
}