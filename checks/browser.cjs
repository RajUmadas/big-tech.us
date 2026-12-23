// Run against the local static server. No data leaves loopback.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const origin = 'http://127.0.0.1:8788'
async function play(browser, width, theme) {
  const page = await browser.newPage({
    colorScheme: theme,
    viewport: { width, height: 900 },
    hasTouch: width < 600,
  })
  const errors = []
  page.setDefaultTimeout(3000)
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('request', (r) => {
    if (!r.url().startsWith(origin + '/') || r.url().includes('?') || r.method() !== 'GET')
      errors.push(r.url())
  })
  await page.goto(origin)
  const click = (sel) => page.locator(sel).first().click()
  const shot = async (name) => {
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, name)
    if (process.env.PREVIEWS)
      await page.screenshot({ path: process.env.PREVIEWS + '/' + name + width + '.png', fullPage: true })
  }
  assert.equal(await page.locator('#home a[href^="/"]').count(), 5)
  assert.equal(await page.locator('article.dark').count(), Number(theme === 'dark'))
  await shot('home')
  await click('.mode')
  assert.equal(await page.locator('article.dark').count(), Number(theme !== 'dark'))
  await click('.mode')
  await click('.pause')
  await click('.cert')
  await click('.shuffle')
  assert.match(await page.locator('dialog').ariaSnapshot(), /Senior Tech Correspondent/)
  await click('.close')
  await page.context().setOffline(true)
  await click('#home a[href="/hearing/"]')
  await page.locator('#games').selectOption('dinner')
  await page.locator('#seat0').waitFor()
  await click('#back')
  for (const name of ['hearing', 'apology', 'blame', 'value', 'dinner']) {
    await click('a[href="/' + name + '/"]')
    await page.locator('#game h1').waitFor()
    assert.equal(new URL(page.url()).pathname, '/' + name + '/')
    await shot(name)
    if (name === 'hearing') {
      const questions = new Set(),
        headlines = new Set()
      const { hearingBank } = await import('../public/games.mjs')
      for (let i = 0; i < 5; i++) {
        questions.add(await page.locator('blockquote').innerText())
        const answer = page.locator('.answer').nth(i % 4)
        const line = await answer.innerText()
        const expected = hearingBank.flatMap((r) => r.answers).find((a) => line.includes(a.line))
        await answer.click()
        const headline = await page.locator('#bulletin').innerText()
        assert.equal(headline, expected.headline)
        headlines.add(headline)
        if (!i) await shot('hearing-news')
        await click('#next')
      }
      assert.equal(questions.size, 5)
      assert.equal(headlines.size, 5)
    } else if (name === 'apology') {
      await page.locator('#issue').selectOption('1')
      assert.match(
        await page
          .locator('#game p')
          .allTextContents()
          .then((lines) => lines.join(' ')),
        /replacing customer support/,
      )
      await page.locator('#voice').selectOption('2')
      await click('#generate')
      const statement = await page.locator('#output').innerText()
      assert.match(statement, /Chairwoman/)
      await click('#again')
      assert.notEqual(await page.locator('#output').innerText(), statement)
    } else if (name === 'blame') {
      assert.equal(await page.locator('#game textarea,#game input').count(), 0)
      const choices = page.locator('#game .complaints button')
      const labels = await choices.allTextContents()
      assert.ok(labels.length >= 7)
      for (const [i, label] of labels.entries()) {
        if (!(await choices.nth(i).isVisible())) await click('summary')
        await choices.nth(i).click()
        const result = await page.locator('#output').innerText()
        assert.ok(result.includes(label.trim()))
        await click('#again')
        assert.notEqual(await page.locator('#output').innerText(), result)
        if (i < labels.length - 1) await click('#retry')
      }
    } else if (name === 'value') {
      await page.getByRole('slider', { name: 'Daily screen hours' }).press('End')
      await click('#generate')
    } else {
      const latest = page.locator('#bulletin')
      const original = await latest.innerText()
      await click('#seat0')
      assert.equal(await latest.innerText(), original)
      await click('#seat1')
      const first = await latest.innerText()
      assert.notEqual(first, original)
      if (width > 600) await page.dragAndDrop('#seat1', '#seat0')
      else {
        await click('#seat1')
        await click('#seat0')
      }
      assert.notEqual(await latest.innerText(), first)
      await shot('headlines')
      // Solve via the visible seating hints, never a hidden answer.
      for (let i = 0; i < 6 && (await page.locator('#hint').isVisible()); i++) {
        await click('#hint')
        const targets = page.locator('.seat.hint')
        assert.equal(await targets.count(), 2)
        const ids = await targets.evaluateAll((els) => els.map((el) => el.id))
        for (const id of ids) await click('#' + id)
      }
      assert.match(await page.locator('#count').innerText(), /6 of 6/)
      await click('#serve')
    }
    await page.locator('#output').waitFor()
    assert.ok((await page.locator('#output').boundingBox()).y >= 0, 'result starts in view')
    await shot(name + '-result')
    const download = page.waitForEvent('download')
    await click('#download')
    assert.equal(await (await download).failure(), null)
    await click('#retry')
    await click('#back')
  }
  assert.deepEqual(errors, [])
  assert.equal(
    await page.evaluate(() => localStorage.length + sessionStorage.length + document.cookie.length),
    0,
  )
  await page.close()
  console.log(width, theme, 'passed all five games')
}
;(async () => {
  const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' })
  try {
    const probe = await browser.newPage({
      viewport: { width: 768, height: 900 },
      reducedMotion: 'reduce',
    })
    for (const game of ['hearing', 'dinner', 'apology', 'blame', 'value']) {
      await probe.goto(origin + '/' + game + '/')
      await probe.locator('#game h1').waitFor()
      assert.equal(
        await probe.locator('link[rel=canonical]').getAttribute('href'),
        'https://big-tech.us/' + game + '/',
      )
    }
    await probe.goto(origin + '/#dinner')
    await probe.locator('#seat0').waitFor()
    await probe.goto(origin + '/')
    await probe.reload()
    await probe.locator('#home').waitFor()
    assert.ok(
      await probe
        .locator('.cap span')
        .first()
        .evaluate((el) => parseFloat(getComputedStyle(el).fontSize) >= 13),
      'tablet captions',
    )
    assert.ok(await probe.locator('.mode').evaluate((el) => el.offsetHeight >= 40), 'tablet controls')
    if (process.env.PREVIEWS)
      await probe.screenshot({ path: process.env.PREVIEWS + '/tablet.png', fullPage: true })
    const missing = await probe.goto(origin + '/lost-transmission/')
    assert.equal(missing.status(), 404)
    assert.equal(missing.headers()['x-frame-options'], 'DENY')
    await probe.close()
    await play(browser, 1280, 'light')
    await play(browser, 390, 'dark')
  } finally {
    await browser.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
