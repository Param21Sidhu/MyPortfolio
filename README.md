# Paramveer Singh Sidhu — portfolio

A single-page React portfolio built with Vite and CSS Modules. Fonts, icons and project illustrations ship with the site.

## Local development

Use Node 22.20 or newer in the Node 22 series, the environment used for this build.

```sh
npm ci
npm run dev
```

## Content and layout

- Edit personal details and links in `src/data/profile.js`.
- Edit coursework, awards, skills and team experience in `src/data/background.js`.
- Add projects and repositories in `src/data/projects.js`. Keep each project ID unique. Experience links use these IDs. `source`, `demo` and `featured` are optional.
- To customize a cover, register its colors and illustration in `src/sections/projects/ProjectArt.jsx`. Unlisted projects get a default illustration.
- The page order is in `src/App.jsx`. Keep the labels in `src/data/navigation.js` aligned with section IDs.
- Theme colors and spacing live in `src/styles/tokens.css`. The browser stores a visitor's theme choice locally.

## Production

Run `npm run build`, then `npm run preview` to inspect the production output. Test both themes, the mobile menu, anchor links and project dialogs at desktop and phone widths. The static build is in `dist/` and assumes the site is served at the domain root. Set Vite’s base path before hosting in a subdirectory.
