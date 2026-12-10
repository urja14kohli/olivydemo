/**
 * Captures the full demo flow into docs/screenshots (dev server on :5180).
 * node scripts/flow-shots.mjs
 */
import { mkdirSync } from 'node:fs'
import puppeteer from 'puppeteer-core'

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const OUT = 'docs/screenshots'
mkdirSync(OUT, { recursive: true })
const wait = (s) => new Promise((r) => setTimeout(r, s * 1000))

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--hide-scrollbars', '--font-render-hinting=none'],
  defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 2 },
})
const page = await browser.newPage()
const shot = async (name) => { await page.screenshot({ path: `${OUT}/${name}.png` }); console.log(name) }
const go = async (hash, s = 2) => { await page.evaluate((h) => { window.location.hash = h }, hash); await wait(s) }

await page.goto('http://localhost:5180/#welcome', { waitUntil: 'networkidle0' })
await wait(2.5); await shot('01-welcome')
await go('url'); await shot('02-url')
await go('generating', 3); await shot('03-generating')
await go('match', 2)
for (let i = 1; i <= 5; i++) {
  if (i === 1 || i === 3) await shot(`04-match-round-${i}`)
  try { await page.click('button.shadow-lift') } catch (e) { console.error('pick failed', i, e.message) }
  await wait(1.6)
}
await wait(1.5)
await shot('05-first-post')
await go('connect'); await shot('06-connect')
await go('hub', 3); await shot('07-hub')
await go('calendar', 2.5); await shot('08-calendar')
await go('notifs'); await shot('09-notifications')
await go('settings'); await shot('10-settings')
await browser.close()
