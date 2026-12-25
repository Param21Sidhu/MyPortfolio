# Paramveer Sidhu portfolio plan

Build a single-page portfolio with the existing React, JavaScript and Vite setup. Use the supplied portfolio-v3.html as a visual reference. Keep the spacious typography, purple accents, light and dark surfaces, angled code window and featured Cloots card. Rebuild the styles from one set of CSS variables to avoid the overlapping themes in the original file.

## Page flow

Header → Hero → Highlights → About → Skills → Education → Experience → Projects → Repositories → Achievements → optional Writing → Contact → Footer

Keep the six navigation links from the reference. Make **Explore my work** jump directly to Projects. Use native section links so visitors can bookmark a section and use browser history.

## Proposed structure

```text
public/
  resume.pdf                 # Add when supplied
src/
  main.jsx                   # Mount React
  App.jsx                    # Compose sections in reading order
  assets/projects/           # Screenshots and project artwork
  components/
    layout/
      Header.jsx
      ThemeToggle.jsx
      Footer.jsx
    ui/
      SectionHeading.jsx
      ActionLink.jsx
      TagList.jsx
  sections/
    hero/
      Hero.jsx
      CodeWindow.jsx
      Highlights.jsx
      Hero.module.css
    About.jsx
    Skills.jsx
    Education.jsx
    Experience.jsx
    projects/
      Projects.jsx
      ProjectCard.jsx
      Repositories.jsx
      Projects.module.css
    Achievements.jsx
    Contact.jsx
  data/
    profile.js               # Name, bio, social links, availability, résumé
    background.js            # Skills, education, experience, achievements
    projects.js              # Selected work and smaller repositories
  hooks/
    useTheme.js
  styles/
    tokens.css               # Colors, type scale, spacing, radii, shadows
    global.css               # Base styles, container, focus and motion rules
```

Create files as each feature needs them. Keep section-specific components and CSS Modules beside their parent. Move a component to ui/ when multiple sections use it. Small sections can stay in a single file. Add Writing.jsx with the first published article.

## Build sequence

### 1. Establish the visual foundation

- [ ] Replace the starter styling with shared variables and a centered 1200px container with fluid gutters. Start with the reference's light background `#f8f9fc`, purple `#6246c8`, dark background `#141625` and lavender `#b6a4ff`.
- [ ] Define responsive headings, system body type, monospace labels, visible focus styles and reduced-motion behavior.
- [ ] Create the profile data and semantic page shell. Keep local data imports and native anchors. Routing and a backend can wait until a feature needs them.

### 2. Build the first screen

- [ ] Header includes the code-style name, navigation and a labeled theme toggle. Keep desktop navigation sticky and let links wrap on mobile. Ensure linked headings clear the header.
- [ ] Start with the system color preference, honor a saved choice on reload and keep the toggle usable if storage is blocked.
- [ ] Hero includes one main heading, a short introduction, location, availability, project link and social links. Use the same profile data in Contact.
- [ ] Build CodeWindow with HTML and CSS. Stack it below the copy near 800px, hide purely decorative content from assistive technology and disable floating animations for reduced motion.
- [ ] Show graduation, Dean's List and Cloots in Highlights. Reuse background data for dates and roles.

**First review** — Check the name, call to action, illustration and highlights at 375px and 1440px in both themes before styling the rest.

### 3. Build selected work

- [ ] Start with Cloots and Tic-Tac-Toe AI to test the featured and standard versions of ProjectCard. Use a stable id, title, category, summary, personal contribution, tags, optional image, optional demo and source links, and a featured flag.
- [ ] Add SpinSense, Blood Donation, Hotel Booking, UTrack and Embedded Rover. Use real screenshots when available. Use illustrative covers when needed and identify them as illustrations.
- [ ] Render smaller repository links for GodotGame, TextUtils and WordCounter. Include one link to the complete GitHub profile at the end.

**Check** — A new project can be added by editing data alone. Missing links leave no empty buttons. The grid fits a phone without horizontal scrolling.

### 4. Fill in the background sections

- [ ] About covers engineering interests and entrepreneurship. Skills groups languages, frontend, backend and databases, and engineering tools.
- [ ] Education shows UNB, degree, graduation date and relevant coursework. Experience separates Cloots responsibilities from academic teamwork.
- [ ] Show confirmed recognition in Achievements. Omit empty job, certification and article cards. Derive section numbers from visible sections if retaining the numbered labels.

### 5. Finish contact and content

- [ ] Add LinkedIn, GitHub and a back-to-top link. Show a résumé link only when the PDF exists.
- [ ] Verify names, dates, roles, availability, project contributions and external URLs before publication. Use only confirmed outcomes.
- [ ] Set the document title, description, favicon and social preview.


### 6. Verify and prepare for release
- [ ] Test at 320px, 375px, 768px, 1024px and 1440px. Check both themes, keyboard navigation, zoom, contrast, reduced motion, reload behavior and every anchor and external link.
- [ ] Size and compress artwork, reserve image space and lazy-load below-the-fold screenshots.
- [ ] Run `npm run build` and inspect `npm run preview`. Check for console errors, missing assets and broken links. Choose a host and confirm its base path before deployment.
