# Giusippi Apa - Portfolio

Personal portfolio for **Giusippi Apa**, a full-stack engineer.

> You want X. You get X.

## Stack

- **Next.js** (App Router) + **React** + **TypeScript**
- Plain CSS in `app/globals.css`, no animation library
- **Mona Sans** (SIL Open Font License) and **Tabler** outline icons (MIT)
- Deployed on **Netlify**
- Contact form via **Netlify Forms** (no backend)

## Develop

```bash
bun install
bun run dev      # http://localhost:3000
```

## Build

```bash
bun run build
bun run start
```

## Structure

- `app/page.tsx` - the home page: the opening, six project scenes, experience, skills
- `app/work/[slug]/page.tsx` - one page per project
- `lib/content.ts` - all site copy, project data and picture names in one place
- `lib/stage.ts` - the moving pieces on the home page
- `public/shots/` - project screenshots
- `public/link/` - the 1200 x 630 pictures shown when a page is shared
- `cv/cv.html` - the source of the CV

## How the home page moves

The page is complete without its script: an opening and one section per project.
`lib/stage.ts` lays twelve moving pieces over those sections and reads every
place from them, so layout changes belong in `app/globals.css` only. Scrolling
picks a project and time plays the move, so the pieces always finish joining.
The still page is what visitors see with motion turned off, without scripts, in
print, and on screens too short to hold a scene.

## CV

`public/Apa_Giusippi_Resume.pdf` is printed from `cv/cv.html`. Edit the HTML,
open it in Chrome, and print to PDF: Letter, no margins, background graphics on.
It must stay one page. Keep the file name, because applications link to it.

`public/shots/uprank-builder.jpeg` and `public/shots/uprank-portal.png` must keep
their addresses for the same reason.

## Contact form

The form posts to Netlify Forms (`public/__forms.html` is the static form Netlify
detects at build). Submissions appear in the Netlify dashboard and are emailed to
the address configured under **Site config → Forms → notifications**.
