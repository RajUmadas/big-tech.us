const { chromium } = require('playwright')
const fs = require('node:fs')
const pages = require('./pages.json')
async function cards() {
  const browser = await chromium.launch({ channel: 'chrome' })
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
    fs.mkdirSync('public/cards', { recursive: true })
    for (const [id, [title, headline, , art, section]] of Object.entries(pages)) {
      const svg = fs.readFileSync('public/' + art + '.svg', 'utf8')
      await page.setContent(`<!doctype html><style>
   *{box-sizing:border-box}body{margin:0;background:#0a1935;color:white;font-family:Arial,sans-serif}
   header,footer,main{display:flex;align-items:center;justify-content:space-between}
   header{height:126px;padding:0 49px;font-weight:900;font-size:26px;letter-spacing:2px}
   header b{font-size:62px;letter-spacing:-4px;transform:skew(-9deg);font-weight:1000}
   em,small{background:#d71938;color:white;padding:3px 9px;font-style:normal}
   main{background:#faf8ef;color:#0a1935;height:408px;padding:36px 48px;gap:36px}
   svg{width:501px;height:314px;flex:none}section{flex:1}
   small{font:bold 22px Arial;text-transform:uppercase;letter-spacing:1px}
   h1{font-size:55px;letter-spacing:-2.5px;line-height:1;margin:24px 0 0}
   footer{font:bold 26px Arial;padding:0 48px;height:96px;border-top:8px solid #d71938}i{color:#ffc141}
   </style><header><b>BIG-TECH<em>.US</em></b> BIG TECH NEWS NETWORK</header>
   <main>${svg}<section><small>● ${section}</small><h1>${headline}</h1></section></main>
   <footer>▶　${title}<i>★　 SATIRE　 /　 PLAY FREE</i></footer>`)
      if (
        await page.evaluate(
          () => document.body.scrollHeight > 630 || document.querySelector('section').offsetHeight > 400,
        )
      )
        throw Error(id + ' card overflows')
      await page.screenshot({ path: 'public/cards/' + id + '.png' })
    }
  } finally {
    await browser.close()
  }
}
cards().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
