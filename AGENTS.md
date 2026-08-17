<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Commands

- Dev: `npm run dev`
- Typecheck: `npx tsc --noEmit`
- Lint: `npm run lint`
- Production build (Turbopack): `npm run build`
- Serve prod build: `npm run start`

# Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (CSS-first `@theme` in `src/app/globals.css`, PostCSS plugin, no `tailwind.config`)
- Framer Motion for animations (client components only)
- next/font/google: Chakra Petch (display), Rajdhani (condensed/sans), JetBrains Mono (mono)
- MDX via `next-mdx-remote/rsc` with `gray-matter` + `reading-time` + remark/rehype plugins
- Posts live in `src/content/posts/*.mdx`, loaded by `src/lib/posts.ts` (server-only; pulls `node:fs`)

# Conventions

- Pure date formatters live in `src/lib/format.ts` (client-safe). `src/lib/posts.ts` re-exports them but must NEVER be imported from a `"use client"` component — it pulls `node:fs` and breaks the Turbopack client chunk.
- Semantic color tokens are defined in `@theme` in globals.css; components reference them via `var(--color-*)`, never hardcoded hex.
- Dark-mode only. `prefers-reduced-motion` is respected globally in globals.css.
