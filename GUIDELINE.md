# Portfolio design

## Layout

Keep Home, Work and Resume in the bottom navigation. A copper dot slides above the active link. Allow clearance for the navigation after each page’s last item.

- Home (`/`) places contact links beside the introduction on desktop and below it on smaller screens. Use a shorter introduction on phones. Leave space above the landscape. Preserve `#contact`.
- Work (`/work`) starts with Experience and Community. Follow with Projects. Use two columns for the four featured projects, collapsing to one column on phones. List smaller projects directly below the grid. Preserve `#projects` and `#experience` for old links.
- Case studies (`/collection/[slug]`) link back to Work and forward to the next project. Keep the opening short. Use one visual per featured project. Label sample data, simulations and benchmarks.
- Resume (`/resume`) uses the site’s HTML typography and a PDF link beside the title. Keep the entries, line breaks and section order in sync with the public PDF.

## Color and type

Use the paper, ink and ocean teal tokens in `app/globals.css`. Set the interface and prose in Hanken Grotesk. Use sentence case for headings and tabular figures for dates.

## Covers and motion

Keep the 8:5 covers in `components/ProjectArt.tsx` as original line illustrations with a copper focal point. Make the whole card clickable. Keep titles, descriptions and evidence readable without hover. Import product captures from `public/projects/`.

Keep hover and keyboard focus cues consistent. Honor reduced motion and suspend animation while the page or canvas is out of view.

## Content

Edit links, the introduction, roles and projects in `lib/content.ts`. Keep the introduction personal and the case studies direct. Explain what changed for the people using the software.

Update `RESUME` and `LINKS.resume` in `lib/content.ts` together. Preserve the PDF’s explicit line breaks in the bullet and skill strings.

Run `npm run lint` and `npm run build`. Check the navigation, project links and résumé on phone and desktop widths.
