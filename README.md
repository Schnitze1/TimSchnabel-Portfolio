# Timothy Schnabel — Portfolio

The source for [TimSchnabel.tech](https://timschnabel.tech), a static Next.js portfolio covering Timothy Schnabel's engineering projects, publications, technical writing, and production-style demonstrations.

## What is included

- Project cards sourced from the repositories they describe, with direct source, competition, and live-demo links where available.
- Accessible previous/next and direct-index gallery controls, keyboard-operable archive disclosure, and reduced-motion support.
- Real application walkthroughs, including a four-image Tax Reconciliation Program gallery. The full screenshot set remains in `public/assets/taxcut/`; selected TaxCut and Zephyrus screenshots are documented below.
- Publication and technical-blog indexes backed by local content.
- Responsive layouts and static generation suitable for GitHub Pages or another static host.

The website's display names are presentation labels. Repository links use each project's actual GitHub repository name.

## Technology

- Next.js 16 and React 19
- TypeScript
- CSS Modules and global custom properties
- MDX-backed blog content
- Static export through `output: "export"`

## Run locally

Requirements: a current Node.js LTS release and npm.

```bash
npm ci
npm run dev
```

Next.js prints the local URL, normally `http://localhost:3000`. Use the same `localhost` origin when testing development-only features; Next.js can block cross-origin development resources when the page is opened through a different hostname.

## Verify and build

```bash
npm run lint
npm run build
```

The production build writes the static site to `out/`. Do not run `next start` against the exported site; deploy `out/` to a static host instead. To inspect it locally, serve that directory with any static HTTP server.

## Project structure

```text
src/
  app/                 App Router pages, metadata, and blog routes
  components/          Project cards, galleries, archive, header, and blog UI
  lib/                 Content and rendering helpers
public/
  assets/              Real project screenshots and organisation marks
  blog-assets/         Publication images
  writing/             Long-form technical writing
```

## Editing a project gallery

Project entries live in `src/app/page.tsx`. `mediaSrc` is the fallback image and `gallerySrc` is the ordered screenshot sequence. Keep frames in a project-specific folder under `public/assets/` and use descriptive filenames that identify the visible feature.

Use `mediaFit: "contain"` for dense application screens that must not be cropped and `"cover"` for presentation artwork. Capture real running features rather than duplicating a dashboard or substituting conceptual artwork. Check both the image files and the gallery controls before publishing.

## Featured screenshots

The TaxCut project card uses four screenshots. All TaxCut screenshots remain in the repository; these selected views and four Zephyrus views are also shown here.

### Zephyrus

![Zephyrus new session](public/assets/zephyrus/01-new-session-desktop.png)
![Zephyrus harness chat graph](public/assets/zephyrus/07-harness-chat-graph-desktop.png)
![Zephyrus tool activity](public/assets/zephyrus/16-tool-activity-desktop.png)
![Zephyrus knowledge graph](public/assets/zephyrus/36-knowledge-graph-related-sources.png)

### TaxCut

![TaxCut taxable income bridge](public/assets/taxcut/26-taxable-income-bridge.png)
![TaxCut adjustment evidence](public/assets/taxcut/20-adjustments-evidence.png)
![TaxCut trial balance mapping](public/assets/taxcut/14-trial-balance-mapping.png)
![TaxCut overview dashboard](public/assets/taxcut/10-overview-dashboard.png)
![TaxCut engagement scope](public/assets/taxcut/08-engagement-scope.png)

## GitHub Pages and custom domain

`.github/workflows/deploy-pages.yml` builds the static export on every push to `main` and deploys `out/` with GitHub's official Pages actions. `public/CNAME` sets the custom domain to `timschnabel.tech`, and `public/.nojekyll` keeps the exported `_next` assets accessible on static hosting.

The Get.Tech DNS zone needs these records:

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |
| CNAME | `www` | `Schnitze1.github.io` |

After DNS propagates, verify `https://timschnabel.tech` and enable **Enforce HTTPS** in the repository's Pages settings.

## Content and media notes

Synthetic demonstration records are identified in the source applications. Organisation names and logos provide project context and do not imply endorsement. Third-party libraries, fonts, logos, competition assets, and externally owned archive projects retain their original licences and terms.

## Licence

The portfolio's original source and original demonstration media are licensed under [Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International](LICENSE) (CC BY-NC-ND 4.0). This is a source-available licence, not an OSI-approved open-source licence. It permits non-commercial sharing with attribution but does not permit sharing adaptations.

© 2026 Timothy Schnabel. Third-party material is not relicensed by this repository.
