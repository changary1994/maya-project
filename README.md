# Le'Ona's Portfolio

A personal portfolio website with a misty pine-forest background, a sidebar for navigation, and a light "breeze" animation that blows each page's text boxes into place.

Built with [React Router](https://reactrouter.com/) (framework mode, server-side rendered), React 19, TypeScript, Tailwind CSS v4 and Vite.

## Pages

| Page | Path | What's on it |
| --- | --- | --- |
| Home | `/` | Welcome message with your name and title, plus featured work |
| About Me | `/about` | Your bio and a list of skills |
| Projects | `/projects` | A card for each project, with the tools used and an optional link |
| Contact | `/contact` | Email, location, and buttons for email and LinkedIn |

The sidebar appears on every page. It has black buttons with white text for Home, About Me, Projects, Contact and LinkedIn, and the current page's button gets a white outline. On phones the sidebar moves to the top of the page.

## Getting started

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Your site will be at `http://localhost:5173`.

Other commands:

| Command | What it does |
| --- | --- |
| `npm run build` | Creates a production build in `build/` |
| `npm start` | Serves the production build (run `npm run build` first) |
| `npm run typecheck` | Generates route types and runs the TypeScript check |

## Editing your content

All the text on the site lives in one file: **`app/content.ts`**.

- `profile` has your name, title, intro line, location, email, phone, LinkedIn and GitHub.
- `about` has your bio paragraphs and skills.
- `projects` is the list of projects shown on the Home and Projects pages. Each has a title, description, tools used and an optional link.

Items marked `TODO` in that file are placeholders to replace with your own details. In particular, the LinkedIn URL, location, bio, skills and the last two projects still need your real information. Add a `link` to a project and a "View project" button appears on its card. Fill in `phone` or `github` and they appear on the Contact page.

## Project structure

```
app/
├── content.ts              # All the text on the site (edit this)
├── root.tsx                # Page layout: background, sidebar and content area
├── routes.ts               # List of pages
├── app.css                 # Global styles and the wind animation
├── components/
│   ├── Sidebar.tsx         # Navigation buttons and LinkedIn link
│   ├── Panel.tsx           # The dark text box used on every page
│   ├── TreeBackground.tsx  # Full-screen forest background
│   └── WindGust.tsx        # Faint wisps of air that drift across on page load
└── routes/
    ├── home.tsx
    ├── about.tsx
    ├── projects.tsx
    └── contact.tsx
public/
├── forest.svg              # The forest artwork used as the background
└── favicon.ico
```

## Design notes

- **Colors:** a dark green forest background, black sidebar buttons with white text, and semi-transparent dark green text boxes so the trees show through.
- **Background:** a layered pine forest in `public/forest.svg`. Trees farther back are lighter and mistier. To change the look, replace that file or edit the colors in it.
- **Wind transition:** whenever you open or switch pages, the text boxes drift in from the left with a gentle sway and the text follows softly behind. A few faint streaks of air cross the screen. Everything is in the "Wind transition" section at the bottom of `app/app.css`. To make it even subtler, reduce the `-60px` value in the `wind-in` animation. The animation is turned off for visitors whose device is set to reduce motion.

## Deployment

The project includes a `Dockerfile`:

```bash
docker build -t portfolio .
docker run -p 3000:3000 portfolio
```

The container can run on any platform that supports Docker, such as Fly.io, Railway, Google Cloud Run or AWS ECS. You can also deploy the output of `npm run build` (the `build/` folder, `package.json` and `package-lock.json`) to any host that runs Node.

## Leftover files

These files are from the original starter template and an earlier version of the site. The portfolio no longer uses them, so they can be deleted:

- `app/routes/gary.tsx`
- `app/welcome/` (the starter welcome component and logos)
