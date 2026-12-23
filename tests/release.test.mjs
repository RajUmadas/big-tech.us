import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync as read } from 'node:fs'
const file = (path) => read('public/' + path, 'utf8')
test('each public game link has its own canonical URL and large preview image', () => {
  const images = new Set()
  for (const route of ['', 'hearing/', 'apology/', 'blame/', 'value/', 'dinner/']) {
    const html = file(route + 'index.html')
    assert.ok(html.includes('rel="canonical" href="https://big-tech.us/' + route + '"'))
    const image = html.match(/property="og:image" content="https:\/\/big-tech\.us\/(.*?)"/)?.[1]
    assert.ok(image)
    images.add(image)
    const png = read('public/' + image)
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630])
    assert.match(html, /summary_large_image/)
  }
  assert.equal(images.size, 6)
})
test('site information and custom missing-page fallback link home', () => {
  for (const path of ['privacy/index.html', 'source/index.html', 'about/index.html', '404.html']) {
    assert.match(file(path), /href="\/"/)
  }
})
test('only approved content is served, including hidden files', async () => {
  const { readdirSync, lstatSync } = await import('node:fs')
  const routes = ['hearing', 'blame', 'value', 'apology', 'dinner']
  const allow = [
    'index.html',
    '_headers',
    'robots.txt',
    'sitemap.xml',
    'version.json',
    '404.html',
    'license.txt',
    'seal.svg',
    'favicon.svg',
    'news.css',
    'play.css',
    'info.css',
    'play.mjs',
    'games.mjs',
    'press.mjs',
    ...routes.map((id) => id + '.svg'),
    ...[...routes, 'home'].map((id) => 'cards/' + id + '.png'),
    ...[...routes, 'source', 'privacy', 'about'].map((id) => id + '/index.html'),
  ]
  const actual = readdirSync('public', { recursive: true }).filter(
    (path) => !lstatSync('public/' + path).isDirectory(),
  )
  assert.deepEqual(actual.sort(), allow.sort())
  for (const path of actual) assert.ok(lstatSync('public/' + path).isFile())
})

test('www serves only the redirect and a safe fallback', async () => {
  const { readdirSync, lstatSync } = await import('node:fs')
  assert.deepEqual(readdirSync('www').sort(), ['_redirects', 'index.html'])
  for (const name of readdirSync('www')) assert.ok(lstatSync('www/' + name).isFile())
  assert.equal(read('www/_redirects', 'utf8').trim(), '/* https://big-tech.us/:splat 301')
})
