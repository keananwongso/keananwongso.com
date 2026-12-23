<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# keananwongso.com

Personal design portfolio. Minimal, neutral, editorial — see `GUIDELINE.md` for the
full design spec (palette, typography, layout, routes). Read it before making design
or content changes.

## Design rules (don't re-litigate)

- Use the neutral paper and ink palette with ocean teal (`--accent #00758A`).
  Project covers may use their own colors. Use the light paper background.
- Use Hanken Grotesk throughout the site.
  Use sentence case for headings.
- Tokens are CSS variables in `app/globals.css`, mirrored via `@theme inline`. **No
  hardcoded hex in components — reference tokens only.**
- Keep the responsive project grid, floating navigation and single-column articles.

## Content

All editable content is in `lib/content.ts` (LINKS, CONTACT, INTRO, EXPERIENCE,
LEADERSHIP, FEATURED_PROJECTS, SIDE_PROJECTS, RESUME). Edit data there. Product screenshots
live under `public/projects/`.

## Commits

One concise sentence, no body, no "Co-Authored-By: Claude" trailer.
