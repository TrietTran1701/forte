#!/usr/bin/env node
/**
 * Copies every CSS rule for one section's class prefix to a new prefix, in place, in the same
 * @media blocks. Used to start a new page's section from an existing one without retyping CSS.
 *
 *   node scripts/clone-css.mjs --from about-hero --to careers-hero
 *   node scripts/clone-css.mjs --from about-hero --to careers-hero --dry-run
 *
 * "--from about-hero" matches `.about-hero`, `.about-hero__media`, `.about-hero--wide`, but not
 * `.about-hero-extra`. Rules are copied right after the original so the cascade stays the same.
 * Only the matching selectors of a rule are copied. Safe to run twice: rules that already exist
 * for the new prefix are skipped. File: src/app/(frontend)/styles.css (override with --file).
 */
import fs from 'node:fs'
import path from 'node:path'
import postcss from 'postcss'

const args = process.argv.slice(2)
const get = (flag) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : '')
const from = get('--from')
const to = get('--to')
const file = path.resolve(get('--file') || 'src/app/(frontend)/styles.css')
const dry = args.includes('--dry-run')

const valid = /^[a-z][a-z0-9-]*$/
if (!valid.test(from) || !valid.test(to) || from === to) {
  console.error('Usage: node scripts/clone-css.mjs --from <old-prefix> --to <new-prefix> [--dry-run]')
  console.error('Prefixes are lowercase class names without the dot, for example about-hero.')
  process.exit(2)
}

const escape = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
// `.about-hero` followed by something that is not a class-name character, or by __ / --.
const match = new RegExp(`\\.${escape(from)}(?![A-Za-z0-9_-])|\\.${escape(from)}(?=__|--)`)
const replace = new RegExp(`\\.${escape(from)}(?![A-Za-z0-9_-])|\\.${escape(from)}(?=__|--)`, 'g')

const css = fs.readFileSync(file, 'utf8')
const root = postcss.parse(css, { from: file })

// Selectors that exist before this run. Compared against, never updated, so that a source file that
// repeats a selector on purpose (a later rule overriding an earlier one) is cloned in full.
const existingSelectors = new Set()
root.walkRules((rule) => {
  const parent = rule.parent?.type === 'atrule' ? `@${rule.parent.name} ${rule.parent.params}` : 'root'
  for (const selector of rule.selectors) existingSelectors.add(`${parent}|${selector.trim()}`)
})

let copied = 0
let skipped = 0
const additions = []

root.walkRules((rule) => {
  // Do not clone inside keyframes; this stylesheet has none, but stay safe.
  if (rule.parent?.type === 'atrule' && /keyframes$/.test(rule.parent.name)) return
  const hit = rule.selectors.filter((selector) => match.test(selector))
  if (hit.length === 0) return
  const parent = rule.parent?.type === 'atrule' ? `@${rule.parent.name} ${rule.parent.params}` : 'root'
  const renamed = hit.map((selector) => selector.trim().replace(replace, `.${to}`))
  const fresh = renamed.filter((selector) => !existingSelectors.has(`${parent}|${selector}`))
  if (fresh.length === 0) {
    skipped++
    return
  }
  const clone = rule.clone({ selectors: fresh })
  clone.raws.before = rule.raws.before
  additions.push({ after: rule, clone })
  copied++
})

if (copied === 0 && skipped === 0) {
  console.error(`No rules found for ".${from}" in ${path.relative(process.cwd(), file)}.`)
  process.exit(1)
}

for (const { after, clone } of additions) after.parent.insertAfter(after, clone)

console.log(`${dry ? '[dry run] ' : ''}${copied} rule(s) copied from .${from} to .${to}; ${skipped} already existed.`)
if (!dry && copied) fs.writeFileSync(file, root.toString())
