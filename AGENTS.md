# Pavonine frontend

- Keep `Figma Homepage 2168-1249/` intact. Read local exports first. Preserve image hashes and document each asset used in the site.
- The current homepage extends through the footer. Use the section captures and open differences in docs/homepage.md when reviewing changes.
- Follow [the implementation notes](docs/homepage.md). Keep the 1920 × 8602 desktop coordinate system as the reference for all sections. Do not render reference captures as page content.
- Use App Router server components for static content. Keep GSAP and ScrollTrigger in scoped client motion modules separate from markup. Require a documented interaction before adding motion.
- Run `npm ci`, then `npm run dev`. Check `npm run typecheck` and `npm run build`. Compare Chrome at 1920 px with the local export and check narrower widths for overflow and readability. Record open differences.
