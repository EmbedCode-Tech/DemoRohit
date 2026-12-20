# Her Name — Creative Developer

React + Vite, Three.js, GSAP ScrollTrigger, and Lenis portfolio demo.

## Local development
Requires Node.js 22 (or a compatible Vite-supported Node.js version).

    npm install
    npm run dev

Open the local URL Vite prints.

## Production
    npm run build
    npm run preview

Vite creates dist/index.html and hashed JavaScript/CSS assets. Do not publish the source index.html or src folder on GitHub Pages as a static website.

## GitHub Pages — recommended, already compiled

This archive includes the complete editable React source AND the ready-to-publish docs folder.

1. Extract this ZIP. Replace your old docs folder and update the remaining source files in the root of your DemoRohit repository, preserving all folders. Remove old unused LaptopCharacter.jsx, Walker.jsx, and laptop-portrait.webp/laptop-poses.webp if present. Back up any custom edits first. Keep the docs folder intact; do not upload the ZIP itself.
2. Go to Settings → Pages → Build and deployment.
3. Select Deploy from a branch, main, /docs, and Save.
4. Wait for Pages to publish. Open https://embedcode-tech.github.io/DemoRohit/ and hard refresh.

No npm or custom build workflow is required for this method. The source index.html is not the published page — GitHub Pages uses docs/index.html. After changing source code, rebuild and replace the contents of docs with the new dist output (retain docs/.nojekyll).

## Alternative: GitHub Actions

The optional workflow in .github/workflows/deploy.yml is manually triggered to avoid conflicting with the recommended /docs deployment. To use it, switch Settings → Pages Source to GitHub Actions, then run Deploy portfolio to GitHub Pages from the Actions tab. The workflow builds and deploys dist. Do not use both publishing methods at once. If you want automatic deployments, add a push trigger for your main branch.

Keep vite.config.js base set to /DemoRohit/ and commit package-lock.json alongside package.json.

## V4 — 360° character rotation

The hero now uses real frames extracted from the supplied fictional-character video. The clip rotates from front to side, back, opposite side, and front again.

- Desktop: scroll while Home stays sticky to rotate forward; scroll upward to reverse. A Play/Pause button and drag slider also work without scrolling.
- Mobile or short screens: normal page layout with manual playback and a drag slider, without a long pinned hero.
- Lower-power, reduced-motion and data-saving environments: the static portrait is shown instead.
- 271 compressed WebP frames at 18 fps, fetched as needed in small groups and rendered to a Canvas. No external video hosting or Spline is needed.
- The original source clip is 368×400, and the usable frame is 368×376 after removing the bottom band. A subtle background blend replaces the top-left badge. The character itself is not a 3D model.

## Personalize

- Edit src/data.js for the name, skills, bio, projects, and social links.
- Replace the character sequence in src/assets/character/rotation/ and update its manifest. See src/assets/README.md.
- Edit src/components/CharacterTurntable.jsx for controls and scroll mapping. The optional Three.js background is in Scene3D.jsx.
- Update the page title and favicon in index.html.
- Contact validation runs locally only and does not deliver messages; connect an email service before accepting real submissions.
- Remote project images and Google Fonts are optional network assets; a built-in image fallback and system font fallback are available.

The cleaned MP4 is also included in media/character-rotation.mp4 for future edits; the website uses its extracted WebP frames rather than loading the MP4.
