# Project guide

Le'Ona's personal portfolio. React Router v8 (framework mode, SSR), React 19, TypeScript (strict), Tailwind CSS v4, Vite. Four pages: Home, About Me, Projects, Contact.

## Commands

- `npm run dev` starts the dev server at http://localhost:5173
- `npm run typecheck` runs `react-router typegen` and then `tsc`. Run it after adding or renaming a route.
- `npm run build` and `npm start` build and serve production (Dockerfile uses these, port 3000)

There is no test suite or linter. Verify changes with `typecheck` and `build`.

## Structure

- `app/content.ts`: all user-facing text (profile, about, projects). Edit text here, not in components. `TODO` comments mark placeholders still to fill in.
- `app/routes.ts`: route list. Every page is registered here.
- `app/routes/*.tsx`: one file per page (`home`, `about`, `projects`, `contact`).
- `app/root.tsx`: shared layout (`Shell`): forest background, wind streaks, sidebar and content area. The error boundary reuses `Shell`.
- `app/components/`: `Sidebar`, `Panel`, `TreeBackground`, `WindGust`.
- `app/app.css`: Tailwind import, theme font, base colors and the wind animation.
- `public/forest.svg`: background artwork.
- `.react-router/`: generated types. Never edit, and it is gitignored.

## Conventions

**Adding a page:** create `app/routes/<name>.tsx`, add `route("<name>", "routes/<name>.tsx")` to `app/routes.ts`, add a link in the `pages` array in `Sidebar.tsx`, then run `npm run typecheck`.

**Page files:**
- Default-export the page component and export a `meta` function typed `Route.MetaArgs` imported from `./+types/<name>`.
- Page titles follow `<Page> | ${profile.name}`. The home title is `${profile.name} | Portfolio`.
- Read text from `app/content.ts`.

**Text boxes:** wrap each block of page content in `<Panel>`. Give later panels on the same page an increasing `order` prop (1, 2, 3...) so the wind animation staggers them. The first panel needs no `order`.

**Buttons:** black background, white text, `border-2 border-black`, `rounded-xl`. Use the `blackButton` class string exported from `Sidebar.tsx`. Don't make new button styles.

**Colors:** dark green forest theme. Page background `#123222`, text boxes `bg-black/45` with a black border, body text `green-50`, headings `text-white`, accents `green-200`. Keep it dark green with black and white. No light theme.

**Styling:** Tailwind utility classes inline. Custom CSS goes in `app/app.css` only for things Tailwind can't express (keyframes). Layout is mobile-first: the sidebar sits on top on phones and becomes a fixed 16rem column at `md`.

**Wind animation:** "light breeze", intentionally subtle.
- It lives in the "Wind transition" section of `app.css` and is applied by the `wind-panel` class (set in `Panel`) and the `wind-streak` class (set in `WindGust`).
- `Shell` keys its content and `WindGust` on `pathname` so the animation replays on every navigation.
- The `prefers-reduced-motion` block disables it. Keep that block when changing the animation.
- Keep the sidebar at `relative z-10` so the sliding panels pass behind it.

**Comments:** brief, plain-language, explaining intent (see existing files).

## Decisions (made by the owner)

These are the owner's calls, in the order they were made. Don't undo them without asking. "Why" is given only where the owner said so; otherwise it says "not stated", so don't invent a reason.

1. **Turn the starter into a professional portfolio** with an About Me page and a Projects page. Why: a professional portfolio was the goal. (A Home page and a Contact page were added to support it.)
2. **Sidebar with buttons** to the other pages, contact info and LinkedIn. The owner asked for it on the front page. It was put on every page so navigation is consistent. Why: not stated for the every-page choice, so confirm before limiting it to Home.
3. **Dark green background for all pages, with black buttons and white button text.** Why: not stated. This is the site's visual identity.
4. **Trees changed from black-outlined to realistic.** The first version had black-outlined cartoon trees as requested. The owner then asked for realistic trees, so the black outlines are gone and the forest is a misty, layered pine silhouette. Why: not stated.
5. **Name is Le'Ona.** The welcome message said "Maya" (the folder name) and was changed to "Le'Ona". Why: Le'Ona is the owner's name. Maya is only the project folder and the original template text.
6. **Contact email is leonaguadalupe3@gmail.com**, shown next to "Email" on the Contact page and used by the "Email me" button. Why: not stated.
7. **Wind transition on page load** that blows the text boxes and then their text into place. Why: not stated.
8. **The wind is a light breeze, not a strong gust.** The first version was too strong, so the boxes now drift a short distance with a slight sway, and the streaks are faint. Why: the owner said it was "going so hard" and wanted "a light gust of wind". Keep it subtle.
9. **Home page welcome box has no "View my projects" or "More about me" buttons.** They were removed. Why: not stated. Visitors reach those pages from the sidebar.
10. **Docs for the repo:** a README and this file. Why: not stated.

Still open (owner hasn't given details yet): LinkedIn URL, location, bio, skills, real project list, last name.

## Notes

- `app/routes/gary.tsx` and `app/welcome/` are leftovers from the starter template, unused by any route. Don't build on them.
- The user's `node_modules` were installed on Windows. In a Linux shell, `react-router typegen` fails with "Cannot find native binding". Copy the project to a scratch directory and run `npm ci` there to typecheck and build, instead of touching the user's `node_modules`.
- Package name is `maya-portfolio`. The user-facing name is Le'Ona.
