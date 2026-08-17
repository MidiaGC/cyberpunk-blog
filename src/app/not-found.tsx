import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[80svh] flex-col items-center justify-center px-4 text-center">
      <p className="hud-label text-[var(--color-accent-hot)] mb-4">
        <span className="hud-bracket">[</span> signal_lost{" "}
        <span className="hud-bracket">]</span>
      </p>
      <h1 className="glitch font-display text-7xl font-bold text-[var(--color-accent)] text-glow-yellow" data-text="404">
        404
      </h1>
      <p className="font-condensed mt-4 text-lg text-[var(--color-fg-muted)]">
        That dispatch isn&apos;t on the Net. Maybe it was never written.
      </p>
      <Link
        href="/"
        className="mt-8 font-mono text-xs tracking-widest text-[var(--color-accent-cyan)] border border-[var(--color-border)] px-4 py-2 hover:border-[var(--color-accent-cyan)] transition-colors"
      >
        ← RETURN_HOME
      </Link>
    </main>
  );
}