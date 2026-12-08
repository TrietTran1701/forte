#!/usr/bin/env node
/**
 * Compares two screenshot folders made by check-page.mjs (--out) and reports pages that differ.
 *   node scripts/compare-shots.mjs <before-dir> <after-dir> [--tolerance 0.0005]
 * Used to prove a refactor changed nothing visible. Exit 1 if any image differs more than the tolerance.
 */
import fs from 'node:fs'
import path from 'node:path'

import sharp from 'sharp'

const [beforeDir, afterDir, ...rest] = process.argv.slice(2)
if (!beforeDir || !afterDir) {
  console.error('Usage: node scripts/compare-shots.mjs <before-dir> <after-dir> [--tolerance 0.0005]')
  process.exit(2)
}
const toleranceIndex = rest.indexOf('--tolerance')
const tolerance = toleranceIndex >= 0 ? Number(rest[toleranceIndex + 1]) : 0.0005 // share of pixels allowed to differ

const listShots = (dir) =>
  fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .flatMap((d) =>
      fs
        .readdirSync(path.join(dir, d.name))
        .filter((f) => f.endsWith('.png'))
        .map((f) => `${d.name}/${f}`),
    )

const before = new Set(listShots(beforeDir))
const after = new Set(listShots(afterDir))
let bad = 0
let same = 0

for (const name of [...before, ...[...after].filter((x) => !before.has(x))].sort()) {
  if (!before.has(name) || !after.has(name)) {
    console.log(`MISSING  ${name} (${before.has(name) ? 'not in after' : 'not in before'})`)
    bad++
    continue
  }
  const a = await sharp(path.join(beforeDir, name)).raw().toBuffer({ resolveWithObject: true })
  const b = await sharp(path.join(afterDir, name)).raw().toBuffer({ resolveWithObject: true })
  if (a.info.width !== b.info.width || a.info.height !== b.info.height) {
    console.log(`SIZE     ${name}: ${a.info.width}x${a.info.height} -> ${b.info.width}x${b.info.height}`)
    bad++
    continue
  }
  const channels = a.info.channels
  let diff = 0
  for (let i = 0; i < a.data.length; i += channels) {
    let d = 0
    for (let c = 0; c < channels; c++) d = Math.max(d, Math.abs(a.data[i + c] - b.data[i + c]))
    if (d > 8) diff++
  }
  const share = diff / (a.info.width * a.info.height)
  if (share > tolerance) {
    console.log(`DIFF     ${name}: ${(share * 100).toFixed(3)}% of pixels differ`)
    bad++
  } else same++
}

console.log(`\n${same} image(s) identical, ${bad} different or missing.`)
process.exit(bad ? 1 : 0)
