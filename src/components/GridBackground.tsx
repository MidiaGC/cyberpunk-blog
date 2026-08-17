export function GridBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* animated grid */}
      <div className="cyber-grid absolute inset-0" />
      {/* noise texture */}
      <div className="cyber-noise absolute inset-0" />
      {/* subtle vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, color-mix(in srgb, var(--color-bg) 92%, transparent) 100%)",
        }}
      />
    </div>
  );
}
