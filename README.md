# Playify by Core2Web — Static Showcase Website

Static showcase website for **Playify** (Player App) and **Playify Partner** (Venue Owner App), exported as a pure static site (`output: 'export'`) for **GitHub Pages** (`https://playify.in`).

## Highlights

- **Edge-to-Edge Top Bar**: Non-sticky header with compact **playify by Core2Web** lockup on the left and borderless grey-to-color **Instagram** / **YouTube** icons on the right.
- **Interactive Mode Toggle**: Switches cleanly between **I play** (**Game on hai!**) and **I own a venue** (**Venue set hai!**), updating the tilted sports ticker, showcase cards, charts, and app store QR selector.
- **Playify Partner Showcase**: Interactive 6-slot booking strip (`X/6 booked`), monthly revenue & peak-hours chart, walk-in QR gate flow, interactive **Manage helpers** shift tracker synced with **Team sync** donut, and 5-axis **Venue health radar**.
- **Real White Scannable QR Codes & Store Links**: Bottom **Aaja khelne.** download section dynamically generates ISO-18004 white QR codes and live Google Play links for `com.incubators.playifyapp` and `com.incubators.playifyowner`.
- **Static `privacypolicy.html` & Custom Domain `CNAME`**: Preserves `https://playify.in/privacypolicy.html` (via `public/privacypolicy.html`) and custom domain routing via `public/CNAME` and `public/.nojekyll`.

## Local Development

```bash
npm install
npm run dev
```

## Typecheck, Lint & Production Static Build

```bash
npm run typecheck
npm run lint
npm run build
```

Static files are exported to `./out` (including `out/index.html`, `out/privacypolicy.html`, `out/CNAME`, `out/.nojekyll`, and `out/404.html`).

## Deploying to `playify.in` on GitHub Pages

1. Commit and push this repository to `main` (or `master`).
2. In your GitHub repository, open **Settings → Pages**:
   - **Build and deployment → Source**: Select **GitHub Actions**.
   - **Custom domain**: Confirm `playify.in` is set (and **Enforce HTTPS** is enabled).
3. `.github/workflows/deploy.yml` runs `npm ci`, automatically sets `NEXT_PUBLIC_BASE_PATH` from `actions/configure-pages@v5` (`""` when custom domain `playify.in` is active), builds `./out`, and publishes it with `actions/deploy-pages@v4`.
