<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Conventions

## Interactive text uses `.text-wipe`

Every hover/focus state on text — nav links, tabs, inline links, text buttons —
uses the shared `.text-wipe` class in `src/app/globals.css`. Do not add
`hover:text-primary` or other one-off colour swaps.

It clips a gradient to the glyphs and slides it, so the accent wipes across the
text left to right. Notes when applying it:

- The element must shrink to its text. In a flex column a `<button>` stretches
  and the wipe then crosses the whole container, so add `w-fit`.
- Do not put it on a filled button — `background-clip: text` would clip away
  the button's own background.
- Selected states are read from the DOM: `aria-pressed="true"`,
  `aria-current`, or `data-active="true"` stay filled. Prefer these over a
  conditional class.
- Recolour per use with the custom properties, e.g.
  `className="text-wipe [--wipe-base:var(--muted)]"`.
