#!/usr/bin/env node
/**
 * Converts a client photo to WebP so pages stay fast. Keeps the pixel size unless --width is given.
 *
 *   node scripts/optimize-image.mjs incoming/careers/hero.png public/images/careers/hero-desktop.webp
 *   node scripts/optimize-image.mjs in.png out.webp --width 1440
 *
 * Quality 82. Never enlarges an image. Prints the before/after size.
 */
import fs from 'node:fs'
import path from 'node:path'

import sharp from 'sharp'

const [input, output, ...rest] = process.argv.slice(2)
if (!input || !output) {
  console.error('Usage: node scripts/optimize-image.mjs <input> <output.webp> [--width <pixels>]')
  process.exit(2)
}
const widthIndex = rest.indexOf('--width')
const width = widthIndex >= 0 ? Number(rest[widthIndex + 1]) : 0

fs.mkdirSync(path.dirname(output), { recursive: true })
let image = sharp(input)
if (width) image = image.resize({ width, withoutEnlargement: true })
const info = await image.webp({ quality: 82 }).toFile(output)
const kb = (bytes) => `${Math.round(bytes / 1024)} KB`
console.log(`${path.basename(input)} ${kb(fs.statSync(input).size)} -> ${path.basename(output)} ${kb(info.size)} (${info.width}x${info.height})`)
