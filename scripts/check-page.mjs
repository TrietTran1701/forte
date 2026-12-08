#!/usr/bin/env node
/**
 * Responsive + accessibility check for the Forte site.
 *
 * Run it against a PRODUCTION build (`npm run build && npx next start -p 3100`),
 * because dev mode hides production-only failures.
 *
 *   node scripts/check-page.mjs --base http://localhost:3100 --paths /,/products
 *   node scripts/check-page.mjs --base http://localhost:3100 --all
 *   node scripts/check-page.mjs --all --update-baseline     (record today's known issues)
 *
 * Exit code 0 = no NEW problems (anything listed in scripts/check-page.baseline.json is ignored).
 * Exit code 1 = new problems found. Screenshots and report.json go to --out.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import AxeBuilder from '@axe-core/playwright'
import { chromium } from 'playwright'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')

const args = parseArgs(process.argv.slice(2))
const base = (args.base || 'http://localhost:3100').replace(/\/$/, '')
const outDir = path.resolve(args.out || path.join(root, '.check-page'))
const baselineFile = path.resolve(args.baseline || path.join(here, 'check-page.baseline.json'))
const widths = (args.widths || '320,375,427,768,1024,1440,1920').split(',').map(Number)
const axeWidths = (args['axe-widths'] || '375,1440').split(',').map(Number)
const mobileMax = 767

const paths = args.all ? readSitePaths() : (args.paths || '/').split(',')

function parseArgs(list) {
  const out = {}
  for (let i = 0; i < list.length; i++) {
    const item = list[i]
    if (!item.startsWith('--')) continue
    const key = item.slice(2)
    const next = list[i + 1]
    if (next === undefined || next.startsWith('--')) out[key] = true
    else {
      out[key] = next
      i++
    }
  }
  return out
}

/** Pages come from the sitemap-free source of truth: the page list in site-nav + the home page. */
function readSitePaths() {
  const nav = fs.readFileSync(path.join(root, 'src/app/(frontend)/site-nav.ts'), 'utf8')
  const slugs = [...nav.matchAll(/slug:\s*'([^']+)'/g)].map((m) => `/${m[1]}`)
  return ['/', ...slugs]
}

function slugOf(p) {
  return p === '/' ? 'home' : p.replace(/^\//, '').replace(/\//g, '-')
}

const baseline = fs.existsSync(baselineFile)
  ? new Set(JSON.parse(fs.readFileSync(baselineFile, 'utf8')).known || [])
  : new Set()

const problems = [] // { key, path, width, kind, detail }
const notes = [] // non-failing information

/**
 * `shared: true` makes the baseline key independent of the page. Use it for problems in the shared
 * header, footer and form components: they are inherited by every page, including new ones, and
 * must not fail a new page for something it did not cause.
 */
function fail(p, width, kind, detail, keyExtra = '', shared = false) {
  const tail = `${kind}${keyExtra ? `|${keyExtra}` : ''}`
  problems.push({ key: shared ? `*|${tail}` : `${p}|${tail}`, path: p, width, kind, detail })
}

async function settle(page) {
  // Trigger lazy images, then return to the top.
  await page.evaluate(async () => {
    const step = Math.max(300, window.innerHeight - 100)
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 60))
    }
    window.scrollTo(0, 0)
  })
  await page.waitForLoadState('networkidle').catch(() => {})
  await page.evaluate(() =>
    Promise.all(
      Array.from(document.images).map((img) =>
        img.complete ? null : new Promise((r) => { img.onload = img.onerror = r }),
      ),
    ),
  )
  // The fixed header swaps its buttons over 1.25s when it crosses the hero. Wait it out so
  // screenshots do not catch it half way.
  await page.waitForFunction(() => window.scrollY === 0)
  await page.waitForTimeout(1500)
}

async function structuralChecks(page, p, width) {
  const info = await page.evaluate(
    ({ mobileMax }) => {
      const doc = document.documentElement
      const visible = (el) => {
        const r = el.getBoundingClientRect()
        const s = getComputedStyle(el)
        return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'
      }
      const h1s = Array.from(document.querySelectorAll('h1')).filter(visible)
      const imgs = Array.from(document.querySelectorAll('img')).filter(visible)
      const noAlt = imgs
        .filter((img) => !img.hasAttribute('alt'))
        .map((img) => img.getAttribute('src'))
      const emptyAlt = imgs
        .filter((img) => img.getAttribute('alt') === '' && img.getAttribute('aria-hidden') !== 'true')
        .map((img) => img.getAttribute('src'))
      const broken = Array.from(document.images)
        .filter((img) => img.complete && img.naturalWidth === 0 && visible(img))
        .map((img) => img.currentSrc || img.getAttribute('src'))
      const small =
        window.innerWidth <= mobileMax
          ? Array.from(document.querySelectorAll('a[href], button, [role="button"], input, select, textarea'))
              .filter(visible)
              .map((el) => {
                const r = el.getBoundingClientRect()
                // Structure, not text: tag plus the first class of up to three enclosing elements.
                const chain = []
                for (let n = el, depth = 0; n && depth < 4; n = n.parentElement, depth++) {
                  const first = (typeof n.className === 'string' ? n.className : '').split(' ')[0]
                  chain.push(n.tagName.toLowerCase() + (first ? `.${first}` : ''))
                }
                return { text: (el.textContent || el.getAttribute('aria-label') || el.tagName).trim().slice(0, 40), w: Math.round(r.width), h: Math.round(r.height), tag: el.tagName.toLowerCase(), sig: chain.join('<') }
              })
              // Inline text links inside paragraphs are exempt from the 44px rule (WCAG 2.5.8).
              .filter((x) => x.w < 44 || x.h < 44)
          : []
      return {
        scrollWidth: doc.scrollWidth,
        innerWidth: window.innerWidth,
        h1: h1s.length,
        lang: doc.getAttribute('lang') || '',
        noAlt,
        emptyAlt,
        broken: [...new Set(broken)],
        small,
      }
    },
    { mobileMax },
  )

  if (info.scrollWidth > info.innerWidth) {
    fail(p, width, 'page-wider-than-viewport', `scrollWidth ${info.scrollWidth} > ${info.innerWidth}`, String(width))
  }
  if (info.h1 !== 1) fail(p, width, 'h1-count', `${info.h1} visible <h1> (expected exactly 1)`)
  if (!info.lang) fail(p, width, 'html-lang', '<html lang> is missing')
  for (const src of info.noAlt) fail(p, width, 'img-alt-missing', src, src)
  for (const src of info.emptyAlt) notes.push({ path: p, width, kind: 'img-alt-empty', detail: src })
  for (const src of info.broken) fail(p, width, 'img-broken', src, src)
  // Tap targets: under 24px fails (WCAG 2.2 AA, 2.5.8). Under 44px is advice only.
  for (const x of info.small) {
    if (x.w < 24 || x.h < 24) {
      fail(p, width, 'tap-target-under-24px', `${x.tag} "${x.text}" is ${x.w}x${x.h}`, x.sig, true)
    } else {
      notes.push({ path: p, width, kind: 'tap-target-under-44px', detail: `${x.tag} "${x.text}" ${x.w}x${x.h}` })
    }
  }
}

async function keyboardChecks(page, p, width) {
  const seen = []
  let stuck = 0
  for (let i = 0; i < 80; i++) {
    await page.keyboard.press('Tab')
    const el = await page.evaluate(() => {
      const a = document.activeElement
      if (!a || a === document.body) return null
      const s = getComputedStyle(a)
      const r = a.getBoundingClientRect()
      const outline = s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0
      const shadow = s.boxShadow && s.boxShadow !== 'none'
      return {
        id: `${a.tagName.toLowerCase()}|${(a.textContent || a.getAttribute('aria-label') || '').trim().slice(0, 30)}|${a.getAttribute('href') || ''}`,
        visibleFocus: outline || shadow,
        hasSize: r.width > 0 && r.height > 0,
      }
    })
    if (!el) break
    if (seen.length && seen[seen.length - 1].id === el.id) {
      stuck++
      if (stuck >= 3) {
        fail(p, width, 'keyboard-trap', `focus stuck on ${el.id}`, el.id)
        break
      }
    } else stuck = 0
    seen.push(el)
    if (seen.length > 1 && seen[0].id === el.id) break // looped around
  }
  const noRing = [...new Set(seen.filter((e) => e.hasSize && !e.visibleFocus).map((e) => e.id))]
  for (const id of noRing) fail(p, width, 'focus-ring-missing', id, id, true)
  if (seen.length === 0) fail(p, width, 'no-focusable-elements', 'Tab reached nothing')
}

async function menuChecks(page, p, width) {
  // Mobile menu: opens with a visible trigger and closes with Escape.
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(1500) // the bar swaps its buttons over 1.25s when it crosses the hero
  const triggers = page.locator('button[aria-controls="mobile-menu"]')
  let button = null
  for (let i = 0; i < (await triggers.count()); i++) {
    if (await triggers.nth(i).isVisible()) {
      button = triggers.nth(i)
      break
    }
  }
  if (!button) return notes.push({ path: p, width, kind: 'menu-not-tested', detail: 'no visible menu trigger' })
  try {
    await button.click({ timeout: 3000 })
  } catch {
    return notes.push({ path: p, width, kind: 'menu-not-tested', detail: 'trigger not clickable' })
  }
  await page.waitForTimeout(600)
  const open = (await page.locator('button[aria-controls="mobile-menu"][aria-expanded="true"]').count()) > 0
  if (!open) return fail(p, width, 'menu-did-not-open', 'aria-expanded stayed false after click')
  await page.keyboard.press('Escape')
  await page.waitForTimeout(600)
  const stillOpen = (await page.locator('button[aria-controls="mobile-menu"][aria-expanded="true"]').count()) > 0
  if (stillOpen) fail(p, width, 'menu-escape-does-not-close', 'Escape did not close the mobile menu')
}

async function navChecks(page, p, width) {
  if (width <= mobileMax || p === '/') return
  const current = await page.locator(`nav[aria-label="Primary"] a[href="${p}"]`).first()
  if ((await current.count()) && (await current.getAttribute('aria-current')) !== 'page') {
    fail(p, width, 'nav-aria-current-missing', `link to ${p} lacks aria-current="page"`)
  }
}

async function axeChecks(page, p, width) {
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  for (const v of result.violations) {
    if (v.impact === 'serious' || v.impact === 'critical') {
      for (const node of v.nodes) {
        const target = node.target.join(' ')
        fail(p, width, `axe:${v.id}`, `${v.impact}: ${v.help}: ${target}`, target, true)
      }
    } else {
      notes.push({ path: p, width, kind: `axe:${v.id}`, detail: `${v.impact}: ${v.help} (${v.nodes.length})` })
    }
  }
}

async function run() {
  try {
    await fetch(base, { signal: AbortSignal.timeout(8000) })
  } catch {
    console.error(`\nCannot reach ${base}.`)
    console.error('Start the site first:  npm run build  and then  npx next start -p 3100')
    process.exit(3)
  }
  fs.mkdirSync(outDir, { recursive: true })
  const browser = await chromium.launch()

  for (const p of paths) {
    const slug = slugOf(p)
    fs.mkdirSync(path.join(outDir, slug), { recursive: true })

    for (const width of widths) {
      const height = width <= mobileMax ? 812 : 900
      const context = await browser.newContext({
        viewport: { width, height },
        reducedMotion: 'reduce',
        deviceScaleFactor: 1,
      })
      const page = await context.newPage()
      const consoleErrors = []
      const badResponses = []
      page.on('console', (m) => m.type() === 'error' && consoleErrors.push(m.text()))
      page.on('pageerror', (e) => consoleErrors.push(String(e)))
      page.on('response', (r) => r.status() >= 400 && badResponses.push(`${r.status()} ${r.url()}`))
      page.on('requestfailed', (r) => badResponses.push(`failed ${r.url()}`))

      // One retry: a cold server can refuse the very first connection.
      let response = await page.goto(base + p, { waitUntil: 'load' }).catch(() => null)
      if (!response) response = await page.goto(base + p, { waitUntil: 'load' }).catch(() => null)
      if (!response || response.status() !== 200) {
        fail(p, width, 'http-status', `status ${response?.status()}`)
        await context.close()
        continue
      }
      await settle(page)

      await structuralChecks(page, p, width)
      await navChecks(page, p, width)
      if (axeWidths.includes(width)) await axeChecks(page, p, width)
      if (width === 375 || width === 1440) await keyboardChecks(page, p, width)
      if (width === 375) await menuChecks(page, p, width)

      for (const e of consoleErrors) fail(p, width, 'console-error', e.slice(0, 200), e.slice(0, 80))
      for (const r of badResponses) fail(p, width, 'bad-request', r, r)

      await page.screenshot({ path: path.join(outDir, slug, `${width}.png`), fullPage: true })
      await context.close()
    }

    // Motion pass: real entrance animations, scrolled through, at one phone and one desktop width.
    for (const width of [375, 1440]) {
      const context = await browser.newContext({
        viewport: { width, height: width <= mobileMax ? 812 : 900 },
        reducedMotion: 'no-preference',
      })
      const page = await context.newPage()
      const errors = []
      page.on('pageerror', (e) => errors.push(String(e)))
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
      await page.goto(base + p, { waitUntil: 'load' })
      await page.evaluate(async () => {
        for (let y = 0; y < document.documentElement.scrollHeight; y += 250) {
          window.scrollTo(0, y)
          await new Promise((r) => setTimeout(r, 120))
        }
      })
      await page.waitForTimeout(500)
      const wide = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      if (wide > 0) fail(p, width, 'page-wider-than-viewport-while-animating', `+${wide}px`, String(width))
      for (const e of errors) fail(p, width, 'console-error-motion', e.slice(0, 200), e.slice(0, 80))
      await context.close()
    }
  }
  await browser.close()
}

await run()

// ---- report ----
const known = problems.filter((x) => baseline.has(x.key))
const fresh = problems.filter((x) => !baseline.has(x.key))
const unique = (list) => {
  const seen = new Map()
  for (const x of list) {
    const k = `${x.key}`
    if (!seen.has(k)) seen.set(k, { ...x, widths: [x.width] })
    else seen.get(k).widths.push(x.width)
  }
  return [...seen.values()]
}

fs.writeFileSync(
  path.join(outDir, 'report.json'),
  JSON.stringify({ base, paths, widths, problems, notes }, null, 2),
)

if (args['update-baseline']) {
  const keys = [...new Set(problems.map((x) => x.key))].sort()
  fs.writeFileSync(
    baselineFile,
    JSON.stringify(
      {
        _about:
          'Problems that already existed when the check was introduced. check-page.mjs ignores these and fails only on new ones. Remove a line when you fix the problem.',
        known: keys,
      },
      null,
      2,
    ) + '\n',
  )
  console.log(`Baseline written: ${keys.length} known problems -> ${path.relative(root, baselineFile)}`)
  process.exit(0)
}

console.log(`\nChecked ${paths.length} page(s) at ${widths.join(', ')} px against ${base}`)
console.log(`Screenshots and report: ${path.relative(root, outDir)}/`)
if (known.length) console.log(`Ignored ${unique(known).length} known problem(s) from the baseline.`)

if (fresh.length === 0) {
  console.log('\nRESULT: PASS. No new problems.')
  process.exit(0)
}
console.log(`\nRESULT: FAIL. ${unique(fresh).length} new problem(s):\n`)
for (const x of unique(fresh)) {
  console.log(`- [${x.path}] ${x.kind} (at ${[...new Set(x.widths)].join(', ')} px)\n    ${x.detail}`)
}
process.exit(1)
