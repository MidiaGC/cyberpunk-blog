import { formatDateReadable } from "@/lib/format";

const LINKS: { label: string; href: string; user: string }[] = [
  { label: "github", href: "https://github.com/", user: "@v" },
  { label: "x/twitter", href: "https://x.com/", user: "@v_net" },
  { label: "rss", href: "/rss.xml", user: "feed://" },
  { label: "email", href: "mailto:v@example.com", user: "v@example.com" },
];

export function Footer() {
  return (
    <footer
      id="footer"
      className="relative z-10 mt-24 border-t border-[var(--color-border)] bg-[var(--color-bg-elevated)] clip-corner"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="hud-label mb-6">
          <span className="hud-bracket">[</span> uplink.init{" "}
          <span className="hud-bracket">]</span> — channels online
        </div>
        <ul className="font-mono text-sm">
          {LINKS.map((link, i) => (
            <li
              key={link.href}
              className="flex items-center gap-3 border-b border-[var(--color-border)] py-3"
            >
              <span className="text-[var(--color-fg-dim)] w-8 text-right">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-[var(--color-accent-cyan)] w-24">
                {link.label}
              </span>
              <span className="text-[var(--color-fg-dim)]">→</span>
              <a
                href={link.href}
                className="text-[var(--color-fg)] transition-colors hover:text-[var(--color-accent)] hover:text-glow-yellow"
              >
                {link.user}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="hud-label">
            <span className="hud-bracket">{`>`}</span> last_sync{" "}
            {formatDateReadable(new Date().toISOString())}
          </p>
          <p className="hud-label text-[var(--color-fg-dim)]">
            built in night city · {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}