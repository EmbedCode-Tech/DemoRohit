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

## GitHub Pages
1. Keep vite.config.js base set to /DemoRohit/.
2. Commit the complete project including .github/workflows/deploy.yml.
3. In the GitHub repository, go to Settings → Pages → Build and deployment and select GitHub Actions.
4. Run the workflow manually from Actions if necessary, and wait for the deployment to complete.
5. Visit https://embedcode-tech.github.io/DemoRohit/ and hard refresh.

Commit the supplied package-lock.json alongside package.json. The workflow uses npm ci to install the verified dependency versions.

## Personalize
- Edit src/data.js for the name, portrait, skills, bio, projects and social links.
- Update the page title and favicon in index.html.
- The illustration is in src/components/Walker.jsx; the optional Three.js background is in Scene3D.jsx.
- Contact validation runs locally only and does not deliver messages; connect an email service before accepting real submissions.
- Remote images and Google Fonts are optional network assets. A built-in image fallback and system font fallback are available.
