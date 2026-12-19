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

1. Extract this ZIP. Upload its contents to the root of your DemoRohit repository, preserving all folders. Keep the docs folder intact; do not upload the ZIP itself.
2. Go to Settings → Pages → Build and deployment.
3. Select Deploy from a branch, main, /docs, and Save.
4. Wait for Pages to publish. Open https://embedcode-tech.github.io/DemoRohit/ and hard refresh.

No npm or custom build workflow is required for this method. The source index.html is not the published page — GitHub Pages uses docs/index.html. After changing source code, rebuild and replace the contents of docs with the new dist output (retain docs/.nojekyll).

## Alternative: GitHub Actions

The optional workflow in .github/workflows/deploy.yml is manually triggered to avoid conflicting with the recommended /docs deployment. To use it, switch Settings → Pages Source to GitHub Actions, then run Deploy portfolio to GitHub Pages from the Actions tab. The workflow builds and deploys dist. Do not use both publishing methods at once. If you want automatic deployments, add a push trigger for your main branch.

Keep vite.config.js base set to /DemoRohit/ and commit package-lock.json alongside package.json.

## V2 character animation

The hero now uses an original fictional photorealistic woman in a white shirt, with front, side and back views in one optimized local WebP sprite:
src/assets/character/portrait-turntable.webp.

Scroll to change views (on desktop the hero stays in place until you reach the end of its scroll range), or use the Front / Side / Back buttons. Compact layouts use ordinary document flow. Reduced-motion users can manually choose a view without scrolling effects.

The turntable is a photographic simulation, not an actual rotatable mesh, and does not include walking. Walker.jsx is kept for future upgrades.

## Personalize
- Edit src/data.js for the name, skills, bio, projects and social links. Replace the turntable WebP with a three-column image of matching views to change the character.
- Update the page title and favicon in index.html.
- The portrait component is in src/components/CharacterTurntable.jsx; the optional Three.js background is in Scene3D.jsx.
- Contact validation runs locally only and does not deliver messages; connect an email service before accepting real submissions.
- Remote images and Google Fonts are optional network assets. A built-in image fallback and system font fallback are available.
