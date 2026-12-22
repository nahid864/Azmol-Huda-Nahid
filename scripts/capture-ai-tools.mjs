/**
 * Captures Nui Studio, Nui Dev and Azlin Power Solution for the case studies.
 *
 * Run each app from a scratch copy, never the working one: no .env, auto mode
 * off, and a copy of its database.
 *   Nui Studio :8791   Nui Dev :8792   Azlin :8011
 *
 *   node scripts/capture-ai-tools.mjs
 *
 * Then: node scripts/optimise-shots.mjs --clean
 */
import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'assets', 'images', 'projects')
const STUDIO = 'http://127.0.0.1:8791'
const DEV = 'http://127.0.0.1:8792'
const AZLIN = 'http://127.0.0.1:8011'

const SHOTS = [
  ['nui-studio/videos', `${STUDIO}/studio`, { click: '[data-view="videos"]', wait: 5000 }],
  ['nui-dev/team', `${DEV}/team`],
  ['nui-dev/bug-fix', `${DEV}/runs/522`],
  ['nui-dev/security', `${DEV}/runs/544`],
  ['azlin/calculator', `${AZLIN}/calculator`],
  ['azlin/packages', `${AZLIN}/packages`],
  ['azlin/calculator-bn', `${AZLIN}/bn/calculator`],
  ['azlin/track', `${AZLIN}/track`],
]

/** Local folder paths and the client's phone number do not belong in a portfolio. */
const scrub = () => {
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  while (walk.nextNode()) {
    const n = walk.currentNode
    n.nodeValue = n.nodeValue
      .replace(/[A-Z]:\\[^\s"]*\\/g, '')
      .replace(/\b01\d{9}\b/g, '01XXXXXXXXX')
      .replace(/০১[০-৯]{9}/g, '০১XXXXXXXXX')
  }
}

const browser = await chromium.launch()
const page = await (await browser.newContext({ viewport: { width: 1600, height: 1000 } })).newPage()
for (const [name, url, { click, wait = 2000 } = {}] of SHOTS) {
  await page.goto(url, { waitUntil: 'load' })
  await page.waitForTimeout(wait)
  if (click) {
    await page.click(click)
    await page.waitForTimeout(wait)
  }
  await page.evaluate(scrub)
  const file = join(OUT, `${name}.jpg`)
  await mkdir(dirname(file), { recursive: true })
  await page.screenshot({ path: file, type: 'jpeg', quality: 92 })
  console.log(name)
}
await browser.close()
