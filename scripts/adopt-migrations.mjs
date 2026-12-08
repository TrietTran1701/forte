#!/usr/bin/env node
/**
 * ONE-TIME step for a server whose Postgres database was created by `npm run seed`.
 *
 * `seed` builds the tables directly ("dev mode") and leaves a marker row, `dev` with batch -1,
 * in the `payload_migrations` table. While that marker exists, `npx payload migrate` asks a
 * yes/no question and, unanswered, exits without applying anything. New pages and fields then
 * never get their tables.
 *
 * This script tells Payload "the tables from the first migration (the baseline) already exist":
 *   1. checks every baseline table and column really exists in the database,
 *   2. removes the dev marker,
 *   3. records the baseline migration as already applied.
 * It changes no data and no tables, only the `payload_migrations` bookkeeping table.
 *
 *   node scripts/adopt-migrations.mjs            show what would happen, change nothing
 *   node scripts/adopt-migrations.mjs --yes      do it
 *
 * Back up the database first (pg_dump). The baseline is the oldest file in src/migrations/
 * unless you pass --baseline <name>.
 */
import fs from 'node:fs'
import path from 'node:path'
import { config as loadEnv } from 'dotenv'
// `pg` is installed as a dependency of @payloadcms/db-postgres.
import pg from 'pg'

loadEnv()

const args = process.argv.slice(2)
const yes = args.includes('--yes')
const baselineArg = args.includes('--baseline') ? args[args.indexOf('--baseline') + 1] : ''

const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL || ''
if (!url.startsWith('postgres')) {
  console.error('DATABASE_URL in .env is not a Postgres address. Run this on the server, where it is.')
  process.exit(2)
}

const dir = path.resolve('src/migrations')
const names = fs
  .readdirSync(dir)
  .filter((f) => f.endsWith('.json'))
  .map((f) => f.replace(/\.json$/, ''))
  .sort()
const baseline = baselineArg || names[0]
if (!baseline || !fs.existsSync(path.join(dir, `${baseline}.json`))) {
  console.error('No baseline migration found in src/migrations/. Nothing to adopt.')
  process.exit(2)
}

const snapshot = JSON.parse(fs.readFileSync(path.join(dir, `${baseline}.json`), 'utf8'))
const client = new pg.Client({ connectionString: url })
await client.connect()

try {
  const has = await client.query("select to_regclass('public.payload_migrations') as t")
  const rows = has.rows[0].t
    ? (await client.query('select id, name, batch from payload_migrations order by id')).rows
    : []

  console.log(`Baseline migration: ${baseline}`)
  console.log(`Rows in payload_migrations: ${rows.length ? rows.map((r) => `${r.name} (batch ${r.batch})`).join(', ') : 'none'}`)

  if (rows.some((r) => r.name === baseline)) {
    console.log('\nAlready adopted. Nothing to do.')
    process.exit(0)
  }

  // 1. Every table and column in the baseline must exist.
  const { rows: cols } = await client.query(
    "select table_name, column_name from information_schema.columns where table_schema = 'public'",
  )
  const existing = new Map()
  for (const c of cols) {
    if (!existing.has(c.table_name)) existing.set(c.table_name, new Set())
    existing.get(c.table_name).add(c.column_name)
  }
  const missing = []
  for (const table of Object.values(snapshot.tables)) {
    const found = existing.get(table.name)
    if (!found) {
      missing.push(`table ${table.name}`)
      continue
    }
    for (const column of Object.values(table.columns)) {
      if (!found.has(column.name)) missing.push(`column ${table.name}.${column.name}`)
    }
  }
  if (missing.length) {
    console.error(`\nSTOP. The database does not match the baseline. Missing ${missing.length} item(s):`)
    for (const m of missing.slice(0, 20)) console.error(`  - ${m}`)
    console.error('\nDo not continue. Ask your developer: the database was created from a different version.')
    process.exit(1)
  }
  console.log(`Check passed: all ${Object.keys(snapshot.tables).length} baseline tables and their columns exist.`)

  const dev = rows.filter((r) => Number(r.batch) === -1)
  console.log(`Will remove ${dev.length} dev marker row(s) and record "${baseline}" as applied (batch 1).`)

  if (!yes) {
    console.log('\nDry run only. Nothing changed. Run again with --yes to apply.')
    process.exit(0)
  }

  await client.query('begin')
  await client.query('delete from payload_migrations where batch = -1')
  await client.query('insert into payload_migrations (name, batch) values ($1, 1)', [baseline])
  await client.query('commit')
  console.log('\nDone. `npx payload migrate` will now apply only migrations newer than the baseline.')
} catch (error) {
  await client.query('rollback').catch(() => {})
  console.error(error)
  process.exitCode = 1
} finally {
  await client.end()
}
