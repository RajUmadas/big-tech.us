# BIG-TECH.US · Big Tech News Network

*In God We Trust. In Technology We Speculate.*

Five browser games about the people who explain technology on television. All dialogue, events, valuations and credentials are satire.

| Game | Assignment |
| --- | --- |
| /hearing/ | Dodge five questions and survive the headlines. |
| /dinner/ | Seat six CEOs before the soup goes cold. |
| /apology/ | Appear deeply sorry. |
| /blame/ | Find a scapegoat for one of 25 everyday problems. |
| /value/ | Estimate your entirely imaginary advertising value. |

## Local preview

Use Node 24 or newer. Development tools are pinned in the lockfile. The shipped site has no runtime packages, server functions, external fonts or trackers.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm run build
npm test
npm run preview
```

Open [the newsroom](http://127.0.0.1:8788/). In another terminal run `npm run check:browser` with Google Chrome installed. To use Playwright Chromium instead, install it with `./node_modules/.bin/playwright install chromium` and set `BROWSER_CHANNEL=chromium`. Set `PREVIEWS` to a local directory outside public to capture screenshots.

## Editing

- Edit game rules, hearing questions and headline copy in `public/games.mjs`. Game screens and downloadable results are in `public/play.mjs`.
- Edit the shared homepage in `scripts/newsroom.html` and the game preview copy in `scripts/pages.json`. Run `npm run build` after changes. Generated HTML is excluded from Git.
- `npm run cards` uses local Chrome and the original SVGs to regenerate the six 1200 × 630 PNGs. Review and commit these images when art or preview text changes.
- Test the routes, reduced motion, theme selection, keyboard labels, downloads and all games before releasing. The browser check goes offline after loading the assets. Reloading needs the static host.

## Privacy and publishing

Answers stay in memory. The host sees normal requests for static files. Downloads and credential images are generated locally. Game links carry no answers or scores.

See [release notes](RELEASE.md) for the deployment procedure. Public CI checks the code without production access. The site uses [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/) with no Worker script, R2, D1 or paid services.

[MIT license](LICENSE)

## Repository access

This is a public source mirror for readers. You can download, fork and adapt the code under the MIT license. External pull requests and public issue submissions are closed. Production releases are manual. The local development commands above run on your host and should only be used on trusted revisions.
