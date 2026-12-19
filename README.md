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

1. Extract this ZIP. Replace your old docs folder and update the remaining source files in the root of your DemoRohit repository, preserving all folders. Remove old unused CharacterTurntable.jsx, Walker.jsx, and portrait-turntable.webp if present. Back up any custom edits first. Keep the docs folder intact; do not upload the ZIP itself.
2. Go to Settings → Pages → Build and deployment.
3. Select Deploy from a branch, main, /docs, and Save.
4. Wait for Pages to publish. Open https://embedcode-tech.github.io/DemoRohit/ and hard refresh.

No npm or custom build workflow is required for this method. The source index.html is not the published page — GitHub Pages uses docs/index.html. After changing source code, rebuild and replace the contents of docs with the new dist output (retain docs/.nojekyll).

## Alternative: GitHub Actions

The optional workflow in .github/workflows/deploy.yml is manually triggered to avoid conflicting with the recommended /docs deployment. To use it, switch Settings → Pages Source to GitHub Actions, then run Deploy portfolio to GitHub Pages from the Actions tab. The workflow builds and deploys dist. Do not use both publishing methods at once. If you want automatic deployments, add a push trigger for your main branch.

Keep vite.config.js base set to /DemoRohit/ and commit package-lock.json alongside package.json.

## V3 laptop character animation

The hero uses an original, fictional photorealistic woman seated at a laptop. No walking animation is included.

- Desktop: automatic idle pose changes at the top of Home; scroll to scrub through the four gaze/working poses. The hero remains sticky for the scroll range.
- Pointer: subtle 3D-like tilt of the photograph.
- Pause/Resume: freezes or resumes the character animation.
- Mobile, short screens, reduced-motion preferences, data-saving connections and low-capability devices: a lightweight static portrait in normal page flow.
- This is a photographic pose animation, not a recorded video, a true 360° rotation, or a rigged 3D human. The four poses are blended to simulate motion.

The /docs folder contains the finished compiled website; it has no dependency on external character files, video hosting, or Spline.

## Personalize

- Edit src/data.js for the name, skills, bio, projects, and social links.
- Character files: src/assets/character/laptop-portrait.webp and laptop-poses.webp (a 2×2 sprite with four evenly-sized aligned poses, 4:5 aspect ratio).
- The animation component is src/components/LaptopCharacter.jsx; its scroll timings are in the follow() function and its idle poses in the GSAP timeline. The optional Three.js background is in Scene3D.jsx.
- Update the page title and favicon in index.html.
- Contact validation runs locally only and does not deliver messages; connect an email service before accepting real submissions.
- Remote project images and Google Fonts are optional network assets; a built-in image fallback and system font fallback are available.
