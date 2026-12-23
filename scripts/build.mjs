import { readFileSync, mkdirSync, writeFileSync, copyFileSync } from 'node:fs'
const origin = 'https://big-tech.us'
const template = readFileSync('scripts/newsroom.html', 'utf8')
const pages = JSON.parse(readFileSync('scripts/pages.json', 'utf8'))
const repo = process.env.GITHUB_REPOSITORY
if (repo && !/^[\w.-]+\/[\w.-]+$/.test(repo)) throw Error('Unexpected repository name')
const paths = []
function write(path, contents) {
  const dir = 'public/' + path
  mkdirSync(dir, { recursive: true })
  writeFileSync(dir + 'index.html', contents)
  paths.push(origin + '/' + path)
}
for (const [id, [name, headline, description]] of Object.entries(pages)) {
  const path = id === 'home' ? '' : id + '/'
  const url = origin + '/' + path
  const image = origin + '/cards/' + id + '.png'
  const meta = `<title>${name} • BIG-TECH.US</title>
<link rel="canonical" href="${url}">
<meta name="description" content="${description}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Big Tech News Network">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${headline}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${image}">
<meta property="og:image:alt" content="BIG-TECH.US satire • ${headline}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${headline}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${image}">`
  write(path, template.replace('<!-- META -->', meta))
}
const info = {
  about: [
    'About the network',
    'America’s technology experts',
    `<p>We set up our own Wi-Fi. That was apparently enough to get a cable news show.</p>
 <p>We like technology and the people building it. We also like watching someone who just learned the word “algorithm” explain it to Congress.</p>
 <p>BIG-TECH.US is independent satire. All scenarios, dialogue, headlines and valuations are fictional. Real names appear in parody. Nobody here speaks for a company or government agency.</p>`,
  ],
  privacy: [
    'Privacy',
    'Your answers stay here.',
    `<p>These games run in your browser. We don’t submit your answers, track your score, set analytics cookies or use advertising scripts. The theme override lasts until you reload.</p>
 <p>Cloudflare delivers the public files and processes ordinary request information such as IP addresses and page paths. See <a href="https://www.cloudflare.com/privacypolicy/" rel="noreferrer">Cloudflare’s privacy policy</a>.</p>
 <p>Images are drawn on your device. Downloading saves a copy. If you share an image, your chosen app and recipients can see what’s on it.</p>`,
  ],
  source: [
    'Source code',
    'Our algorithm, exposed.',
    `<p>Most of it is just if statements. Our lawyers are devastated.</p>
 ${repo ? '<p><a href="https://github.com/' + repo + '">Browse the full project on GitHub ↗</a></p>' : ''}
 <p>Read the <a href="/games.mjs">questions and rules</a>, <a href="/play.mjs">game screens and scoring displays</a>, or <a href="/press.mjs">press credentials generator</a> directly from this site.</p>
 <p>Released under the <a href="/license.txt">MIT license</a>.</p>`,
  ],
  missing: [
    '404 · Story missing',
    'Our sources can’t confirm this page exists.',
    `<p>The panel will keep talking about it for another forty minutes.</p>`,
  ],
}
for (const [id, [name, title, copy]] of Object.entries(info)) {
  const missing = id === 'missing'
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>${name} • BIG-TECH.US</title><link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/info.css">
 ${missing ? '<meta name="robots" content="noindex">' : '<link rel="canonical" href="' + origin + '/' + id + '/">'}</head>
 <body><header><a href="/">BIG-TECH<b>.US</b></a> BIG TECH NEWS NETWORK</header>
 <main><strong>●　${name.toUpperCase()}</strong><h1>${title}</h1>${copy}<a class="home" href="/">← Back to the newsroom</a></main></body></html>`
  if (missing) writeFileSync('public/404.html', html)
  else write(id + '/', html)
}
copyFileSync('LICENSE', 'public/license.txt')
writeFileSync('public/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n')
writeFileSync(
  'public/sitemap.xml',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    paths.map((p) => '<url><loc>' + p + '</loc></url>').join('') +
    '</urlset>',
)
writeFileSync(
  'public/version.json',
  JSON.stringify({
    version: JSON.parse(readFileSync('package.json')).version,
    revision: process.env.GITHUB_SHA || 'local',
  }),
)
