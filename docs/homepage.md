# Pavonine homepage

The root route implements the full composition through the footer. At a 1920 px viewport Chrome renders a 1920 × 8602 px document. The 915 × 4096 export is the principal visual reference. The 515 × 2304 screenshot corroborates section order, artwork and overlap. The root and Component 24 XML files supply layer bounds. Section boundaries between ungrouped layers are implementation decisions.

[Desktop comparison, with Figma on the left and Chrome on the right](visual-review/comparison.webp) · [390 px mobile capture](visual-review/mobile.webp)

## Section inventory

| Section capture | Desktop y range | Implementation and open differences |
| --- | --- | --- |
| [Hero and header](visual-review/hero.png) | 0–1242 | The clipped stacked lockup provides the 233 × 48 wordmark area. The navigation uses a translucent pill, fine border and CSS chevron. The staggered headline has live text, a gradient face and an SVG lighting filter. The exported letter contours, bevel and glass settings still differ. |
| [About](visual-review/about.png) | 1242–2909 | Original glow vectors, highlighted body copy and transparent venue artwork. The body font and wrapping of the muted paragraph differ slightly. |
| [Inshō](visual-review/insho.png) | 2909–4272 | Original room image, seven overlapping glass surfaces, masked blue texture, engraved mark and both wordmark vectors. Glass tint, room crop and blending are visual estimates. The small selector uses the extracted Inshō silhouette, blue texture and engraved edge. |
| [Clients](visual-review/clients.png) | 4272–4858 | Six visible starting-state marks in export order. The source images have different transparent margins and colours. Individual crops, grayscale levels and exact image bindings need confirmation. |
| [Lounge](visual-review/lounge.png) | 4858–6398 | Three original cutout vectors, the gold swirl and side tiles form the asymmetric grid. The right lower vector is reflected to match the export. Side-tile fills and borders are sampled approximations. |
| [Showcase](visual-review/showcase.png) | 6398–8012 | Five overlapping portrait cards, captions, original elliptical glow and mirrored arrow artwork. The reference shows plain card faces. Caption weights, tracking and vertical offsets differ. |
| [Footer](visual-review/footer.png) | 8012–8602 | Original stacked brand, divider and two social vectors, with selectable address, telephone and links. Column alignment follows the XML. Small type and separator angle differ. |

## Source assets and typography

The asset inventory records runtime names, extracted filenames and verified SHA-256 values. The extraction manifest contains the frame export, 30 PNG originals and 33 SVG entries. The archive passed its integrity check. The layout uses local Montserrat and Roboto, with system fallbacks. Exact typography, image-fill transforms, effect bindings and the standalone header and selector artwork remain open. Figma supplies glass stroke #ECB45F, brown #AC7F5E and a zero-offset 20 px white shadow at 10% opacity. [Asset inventory](homepage-assets.md) · [Figma extraction](<../Figma Homepage 2168-1249/>)

## Structure and responsive decisions

App Router server components compose the header, hero, About, Inshō, clients, Lounge, Showcase and footer. Shared copy and navigation data live under `src/content`. The Tailwind theme and section custom properties define the palette and layout measurements. Grid handles the layered card arrangements. Next Image serves the responsive raster artwork. All section reference captures live under documentation.

The extraction contains one desktop frame. The following decisions need responsive design review.

- The desktop composition uses proportional artwork and spacing. At 1100 px and below the header gives navigation more width and the footer redistributes its columns.
- At 700 px and below the wordmark sits above a two-row navigation. The hero retains its staggered lettering, About reflows and the venue image uses most of the viewport.
- The Inshō feature retains a readable central card with a cropped room background. Clients wrap into two rows. Lounge keeps its cutout assembly and gives the central tile more space.
- Mobile Showcase presents the central card above four smaller cards with captions in document flow. The footer uses two link columns and a full-width contact block.

## Interaction and motion requirements

Home and the header wordmark lead to the root route. About, Lounge, Showcase, Contact and the Inshō footer link navigate to their local sections. These anchor destinations are implementation decisions based on matching section labels. The telephone link uses the supplied number. Services, the remaining Our World labels, social icons, Inshō selector and Showcase arrows have no supplied destinations or verified actions. Lounge retains its visual chevron. A dropdown requires contents, trigger and dismissal behaviour.

The prototype records an after-delay of roughly 1 ms on Component 24 (2154:1178), followed by a change to 2106:2178 over **9000 ms with linear easing** and resetVideoPosition false. The destination geometry, repeat behaviour and reverse transition are missing. The recursive keyframe export is empty. Both standard and reduced-motion presentations use the static starting state. GSAP is available for a future scoped client module when the missing state is supplied. ScrollTrigger requires a documented scroll interaction. [Prototype interactions](<../Figma Homepage 2168-1249/Prototype interactions.json>) · [Keyframe export](<../Figma Homepage 2168-1249/Keyframe animations.json>)

## Verification

The locked dependencies installed with npm ci. TypeScript, ESLint and the Next.js production build passed. The root route was statically prerendered. Playwright captured all seven desktop regions in Chrome and checked layouts at 1920, 1440, 1024, 768, 390 and 320 px. The checks covered image decoding, page width, header anchor navigation, keyboard activation and browser errors. The final development run recorded zero console and page errors. Mobile fidelity remains subject to review against an approved mobile design.

## Showcase screen fit correction

The desktop Showcase now fits its heading, description, portrait cards, captions and arrows within one viewport. Card dimensions use available screen height while retaining their portrait proportions. This user-requested adjustment supersedes the original Showcase height and the total 8602 px document height. Mobile retains its flowing gallery.

The screen-fit gallery offsets now follow the same height constraint as the card widths, preserving overlap on wide displays. Desktop Showcase uses an explicit viewport height to allocate the remaining space to its gallery.

Lounge also fits one desktop viewport. Its mosaic width is constrained by screen height, retaining the tile proportions and central artwork. This supersedes the original Lounge section height.
