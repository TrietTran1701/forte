#!/usr/bin/env node
/**
 * Creates a Postgres migration for the current Payload schema, without needing a database.
 *
 *   npm run migration:create -- add-careers-page
 *
 * Why this exists: local development uses SQLite, the server uses Postgres. A migration made
 * with the SQLite adapter would be the wrong dialect. Payload only needs a `postgres://` URL
 * to pick the Postgres adapter; it does not connect to build the migration. This script supplies
 * a placeholder URL when your .env points at SQLite.
 *
 * Run it whenever you change anything under src/globals, src/collections or src/fields.ts, then
 * commit the new files in src/migrations/. The server applies them with `npx payload migrate`.
 */
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { config as loadEnv } from 'dotenv'

loadEnv()

const name = (process.argv[2] || '').trim()
if (!/^[a-z0-9][a-z0-9-]{1,60}$/.test(name)) {
  console.error('Give the migration a short name: lowercase letters, numbers and dashes.')
  console.error('Example: npm run migration:create -- add-careers-page')
  process.exit(2)
}

const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL || ''
const env = { ...process.env, NODE_OPTIONS: '--no-deprecation' }
if (!url.startsWith('postgres')) {
  env.DATABASE_URL_UNPOOLED = 'postgres://migration:none@127.0.0.1:1/none'
  console.log('Your .env uses SQLite, so a placeholder Postgres address is used to write the migration.')
}

const migrationsDir = path.resolve('src/migrations')
const before = new Set(fs.readdirSync(migrationsDir))

const payload = path.resolve('node_modules/.bin/payload')
for (const args of [['migrate:create', name], ['generate:types']]) {
  const result = spawnSync(payload, args, { stdio: ['ignore', 'inherit', 'inherit'], env })
  if (result.status !== 0) process.exit(result.status ?? 1)
}

const created = fs.readdirSync(migrationsDir).filter((file) => !before.has(file))
if (created.length === 0) {
  console.log('\nNo database changes were found, so no migration was needed. Nothing to commit here.')
} else {
  console.log(`\nDone. New files in src/migrations/: ${created.join(', ')}`)
  console.log('Commit them together with your change.')
}
