// Headless driver for the Academia Prime Fitness landing page.
// Uses playwright-core against the system-installed Chrome/Edge (no browser
// download). Drives the running app, scrolls to trigger the reveal-on-scroll
// animations, takes screenshots, and reports console errors.
//
// Usage:
//   npm run preview -- --port 4178 --strictPort &   # serve dist/
//   node .claude/skills/run-academia-prime-fitness/driver.mjs
//
// Env:
//   APP_URL     default http://localhost:4178
//   SHOT_DIR    default <skill dir>/screenshots
//   VIEWPORT_W  default 1280   VIEWPORT_H default 800

import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const APP_URL = process.env.APP_URL || 'http://localhost:4178'
const SHOT_DIR = process.env.SHOT_DIR || resolve(here, 'screenshots')
const W = Number(process.env.VIEWPORT_W || 1280)
const H = Number(process.env.VIEWPORT_H || 800)

mkdirSync(SHOT_DIR, { recursive: true })

// Try, in order: channel chrome, channel msedge, common explicit paths.
async function launch() {
  const tries = [
    () => chromium.launch({ channel: 'chrome', headless: true }),
    () => chromium.launch({ channel: 'msedge', headless: true }),
    () =>
      chromium.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-gpu'],
        executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
      }),
    () =>
      chromium.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-gpu'],
        executablePath: '/usr/bin/google-chrome',
      }),
  ]
  let lastErr
  for (const t of tries) {
    try {
      return await t()
    } catch (e) {
      lastErr = e
    }
  }
  throw lastErr
}

const consoleErrors = []
const pageErrors = []
const browser = await launch()
try {
  const ctx = await browser.newContext({ viewport: { width: W, height: H } })
  const page = await ctx.newPage()
  page.on('console', (m) => {
    if (m.type() === 'error') consoleErrors.push(m.text())
  })
  page.on('pageerror', (e) => pageErrors.push(String(e)))

  await page.goto(APP_URL, { waitUntil: 'domcontentloaded', timeout: 30000 })
  // Hero: wait for the headline to paint (Vite compiles on demand the first hit).
  await page.waitForSelector('text=Disciplina', { timeout: 20000 })
  await page.waitForTimeout(600) // let fonts/layout settle

  // Above-the-fold hero shot.
  await page.screenshot({ path: resolve(SHOT_DIR, '01-hero.png') })

  // Scroll through every section to fire the IntersectionObserver reveals,
  // then capture a full-page render and per-section crops.
  const sections = ['#sobre', '#beneficios', '#planos', '#depoimentos', '#galeria', '#cta']
  for (const sel of sections) {
    const el = await page.$(sel)
    if (el) {
      await el.scrollIntoViewIfNeeded()
      await page.waitForTimeout(500) // let reveal transition start
    }
  }
  await page.waitForTimeout(900)
  await page.screenshot({ path: resolve(SHOT_DIR, '02-fullpage.png'), fullPage: true })

  // Section-level crops prove each block rendered.
  const crops = {
    '03-planos.png': '#planos',
    '04-galeria.png': '#galeria',
    '05-cta.png': '#cta',
  }
  for (const [file, sel] of Object.entries(crops)) {
    const el = await page.$(sel)
    if (el) await el.screenshot({ path: resolve(SHOT_DIR, file) })
  }

  const title = await page.title()
  // Confirm Source Sans 3 is the active computed family on the body.
  const bodyFont = await page.evaluate(() => getComputedStyle(document.body).fontFamily)

  console.log(
    JSON.stringify(
      {
        ok: true,
        url: APP_URL,
        title,
        bodyFont,
        consoleErrors,
        pageErrors,
        screenshots: [
          '01-hero.png',
          '02-fullpage.png',
          '03-planos.png',
          '04-galeria.png',
          '05-cta.png',
        ].map((f) => resolve(SHOT_DIR, f)),
      },
      null,
      2,
    ),
  )
} finally {
  await browser.close()
}